const { chromium } = require('playwright');
const fs = require('node:fs');
const base = process.env.SPATIAL_BENCH_URL || 'http://127.0.0.1:4440';
const source = `
import { makeWorld } from '/world.js';
let world;
onmessage = async ({data}) => {
  if (data.type === 'init') {
    const sky = await createImageBitmap(await (await fetch('/assets/blue-hour-sky.webp')).blob());
    world = makeWorld(data.canvas, data.light, {
      viewport:()=>data.viewport, skyPlate:sky, createCanvas:()=>new OffscreenCanvas(1,1)
    });
    world.resize();
    world.render(4,-1,0);
  } else {
    world.render(data.phase,-1,0);
  }
  postMessage('done');
};`;
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,args:['--no-sandbox','--disable-dev-shm-usage']});
 try{
  const ctx=await browser.newContext({viewport:{width:1440,height:900}});
  const page=await ctx.newPage();
  await page.route('**/bench-world',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><main></main>'}));
  await page.route('**/bench-renderer.js',route=>route.fulfill({contentType:'application/javascript',body:source}));
  const metrics=[];
  for (const width of [1440,390]) for (const variant of ['main-thread','worker']) {
   await page.goto(base+'/bench-world');
   const result=await page.evaluate(async({width,variant})=>{
    const viewport={width,height:width===1440?900:844,ratio:1};
    const canvas=document.createElement('canvas'),light=document.createElement('canvas');
    document.body.append(canvas);
    let worker, draw;
    if(variant==='worker'){
     worker=new Worker('/bench-renderer.js',{type:'module'});
     const send=(data,transfers=[])=>new Promise((resolve,reject)=>{
      worker.onmessage=()=>resolve();
      worker.onerror=e=>reject(new Error(e.message));
      worker.postMessage(data,transfers);
     });
     const off=canvas.transferControlToOffscreen(), glow=light.transferControlToOffscreen();
     await send({type:'init',viewport,canvas:off,light:glow},[off,glow]);
     draw=phase=>send({type:'draw',phase});
    }else{
     const {makeWorld}=await import('/world.js');
     const sky=await createImageBitmap(await (await fetch('/assets/blue-hour-sky.webp')).blob());
     const world=makeWorld(canvas,light,{viewport:()=>viewport,skyPlate:sky,createCanvas:()=>new OffscreenCanvas(1,1)});
     world.resize();world.render(4,-1,0);
     draw=phase=>world.render(phase,-1,0);
    }
    const times=[],long=[];
    const observer=new PerformanceObserver(entries=>long.push(...entries.getEntries().map(e=>e.duration)));
    observer.observe({entryTypes:['longtask']});
    let alive=true,last;
    const watch=time=>{if(last!==undefined) times.push(time-last);last=time;if(alive) requestAnimationFrame(watch);};
    requestAnimationFrame(watch);
    const start=performance.now();
    for(let i=1;i<=32;i++){
     await draw(4+i/32);
     await new Promise(resolve=>setTimeout(resolve,Math.max(0,start+i*33-performance.now())));
    }
    const elapsed=performance.now()-start;
    await new Promise(resolve=>setTimeout(resolve,50));
    alive=false;observer.disconnect();worker?.terminate();
    const sorted=times.sort((a,b)=>a-b);
    return {variant,...viewport,paintedFrames:32, wallTimeMs:Math.round(elapsed),
      mainThreadFrameP95Ms:Math.round(sorted[Math.floor(sorted.length*.95)]*10)/10,mainThreadLongTasks:long.length};
   },{width,variant});
   metrics.push(result);
  }
  await ctx.close();
  fs.writeFileSync(process.env.SPATIAL_BENCH_OUT || '/tmp/spatial-worker-comparison.json',JSON.stringify(metrics,null,2)+'\n');
  console.log(metrics);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
