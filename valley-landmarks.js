// Authored forms share the valley's coordinates, lighting palette and build phases.
export function addValleyLandmarks({ plane, line, ground, height, river, riverWidth, random, mix, colors }) {
  const { navy, paper, cobalt, violet, cyan, lime, sage, mist, apricot } = colors;
  const rock = mix(navy, mist, .46);
  const foliage = mix(sage, lime, .25);
  const shade = mix(navy, sage, .24);

  function stone(x, z, w, h, seed, shore = false) {
    const y = shore ? -.35 : height(x, z) - .6;
    const rim = Array.from({length: 7}, (_, i) => {
      const a = i * Math.PI * 2 / 7;
      const r = w * (.74 + random(seed+i)*.32);
      return [x + Math.cos(a)*r, y + .24, z + Math.sin(a)*r*.69];
    });
    const crown = rim.map(([px,,pz], i) => [
      x + (px-x)*.52 - .18*w, y + h*(.58 + random(seed+30+i)*.43),
      z + (pz-z)*.68 - .10*w
    ]);
    const center = [x-w*.21, y+h*.92, z-w*.18];
    for (let i=0; i<rim.length; i++) {
      const j=(i+1)%rim.length;
      const lit = [.24,.32,.42,.64,.74,.53,.22][i];
      plane([rim[i],rim[j],crown[j],crown[i]], mix(navy,rock,lit+.12), -.71);
      plane([crown[i],crown[j],center], mix(rock,mix(mist,apricot,.22),lit*.75), -.69);
    }
  }

  for (let i=0; i<23; i++) {
    const z=22+random(i+1193)*79;
    const side=i%2 ? -1 : 1;
    const w=.45+random(i+478)*1.5;
    const x=river(z)+side*(riverWidth(z)*(.74 + random(i+120)*.39));
    stone(x,z,w,w*(.43+random(i+160)*.5),i*19,true);
  }
  stone(river(75)+3.2,75,2.3,1.65,712,true);
  stone(river(91)-3.6,91,3.0,1.85,949,true);
  stone(river(55)-12.5,55,2.55,1.56,439);

  // A small palette of irregular boughs gives near vegetation a readable scale.
  function crown(x, y, z, w, seed, time, accent = foliage) {
    const facets = [[-.98,-.25,.12],[-.72,.30,-.51],[-.18,.69,-.25],[.63,.51,-.62],
      [.95,-.19,-.18],[.51,-.64,.59],[-.31,-.72,.54]];
    const core=[x-w*.17,y+w*.22,z+w*.26];
    const points=facets.map(([u,v,t],i)=>[x+u*w,(y+v*w*(.55+random(i+seed)*.5)),z+t*w]);
    for (let i=0; i<points.length; i++) {
      const lit = [.43,.79,.91,.68,.37,.21,.29][i];
      plane([core,points[i],points[(i+1)%points.length]],mix(shade,accent,lit),time);
    }
  }

  function shadow(x,z,w,d,time) {
    const points=Array.from({length:8},(_,i)=>{
      const a=i*Math.PI/4;
      return ground(x+Math.cos(a)*w,z+Math.sin(a)*d,.12);
    });
    plane(points,navy,time,.29);
  }

  // Rounded garden terraces, with glass recessed between pale overhanging bands.
  // Different profiles mark the cultural hall, the riverside market and the conservatory.
  function terraceHouse(x,z,wide,deep,levels,angle,time) {
    const base = height(x,z)+.24;
    const n=12;
    const ellipse=(y, s, offset=0)=>Array.from({length:n},(_,i)=>{
      const a=i*Math.PI*2/n;
      const u=Math.cos(a)*wide*s, v=Math.sin(a)*deep*s;
      return [x+offset+u*Math.cos(angle)-v*Math.sin(angle),y,z+u*Math.sin(angle)+v*Math.cos(angle)];
    });
    const envelope=(rim, roof, material, alpha=1)=>{
      for (let i=0;i<n;i++){
        const k=(i+1)%n;
        plane([rim[i],rim[k],roof[k],roof[i]],mix(material,navy,.08+.21*(1+Math.cos(i*Math.PI/6))/2),time,alpha);
      }
    };
    shadow(x+wide*.35,z+deep*.41,wide*1.1,deep*1.32,time-.1);
    for (let step=0;step<levels;step++){
      const y=base+step*3.6;
      const s=1-step*.18;
      const shift=step*.69;
      envelope(ellipse(y,s,shift),ellipse(y+.62,s,shift),paper);
      const glass=mix(mix(apricot,mist,.41),mix(navy,cyan,.53),step*.2+.17);
      const bottom=ellipse(y+.62,s*.90,shift), top=ellipse(y+3.05,s*.90,shift);
      envelope(bottom,top,glass);
      for(let i=0;i<n;i+=1){
        line([bottom[i],top[i]], mix(navy,violet,.43),.82,time,.85);
        if(i%3===0) {
          const [vx,vy,vz]=top[i];
          line([[vx,vy-.48,vz],[vx+.14,vy-.48,vz+.12]],paper,1,time,.8);
        }
      }
      envelope(ellipse(y+3.04,s*1.035,shift),ellipse(y+3.65,s*1.035,shift),paper);
      plane(ellipse(y+3.65,s*1.035,shift),mix(paper,mist,.45),time);
      plane(ellipse(y+3.72,s*.83,shift),mix(sage,foliage,.3),time+.05);
      for (const p of ellipse(y+3.91,s*.83,shift).filter((_,i)=>i%3===0)) {
        crown(...p, .67+s*.21, step*19+p[0], time+.08, step%2 ? mix(sage,violet,.38) : foliage);
      }
    }
  }

  terraceHouse(river(62)+16,62,7.5,5.1,2,.18,4.14);
  terraceHouse(river(50)-19,50,8.0,5,2,-.18,4.21);
  terraceHouse(river(4)+36,4,8.1,6.0,3,-.31,4.24);
  terraceHouse(river(-43)-18,-43,6,3.9,1,.4,4.05);

  // Thin paired lantern towers use an elliptical structural core and slanted caps.
  function lanternTower(x,z,r,h,time) {
    const base=height(x,z);
    const n=7;
    const ring=(height, scale, lean)=>Array.from({length:n},(_,i)=>{
      const a=(i+.23)*Math.PI*2/n;
      return [x+Math.cos(a)*r*scale+lean,base+height,z+Math.sin(a)*r*scale*.77];
    });
    const rings=[ring(0,1,0),ring(h*.65,.74,-.2),ring(h,.24,-1.8)];
    for (let i=0;i<n;i++){
      const j=(i+1)%n;
      const light=[.78,.68,.52,.46,.62,.81,.89][i];
      for(let k=0;k<2;k++){
        const a=rings[k],b=rings[k+1];
        const material=i===4 ? mix(violet,paper,.35) : paper;
        plane([a[i],a[j],b[j],b[i]],mix(mix(navy,violet,.5),material,light),time);
        line([a[i],b[i]],mist,.86,time,.93);
      }
    }
    for (let level=3;level<h*.66;level+=2.7){
      const strip=ring(level,1.02-(level/h)*.40,-.2);
      line(strip,mix(navy,violet,.4),.8,time,.9);
    }
  }
  lanternTower(31,-28,3.3,41,4.26);
  lanternTower(39,-34,2.5,30,4.35);

  // Bank vegetation and terraces grow around the same river path.
  for(let i=0;i<26;i++){
    const z=-39+random(i+320)*134;
    const x=river(z)+(i%2 ? -1 : 1)*(riverWidth(z)+2.2+random(i+387)*4.8);
    const y=height(x,z);
    const w=.32+random(i+496)*.81;
    const hue=i%9===0 ? mix(sage,violet,.51) : foliage;
    shadow(x+w*.64,z+w*.59,w*1.4,w*1.15,-.6);
    crown(x,y+w*1.47,z,w,i+547,-.5,hue);
  }
  for(const [x,z,w] of [[-58,77,4.8],[-67,69,4.9],[57,91,5.1]]){
    const y=height(x,z);
    const top=[x-w*.21,y+w*2.8,z];
    plane([[x-w*.19,y,z],[x+w*.19,y,z],[top[0]+.3,top[1],z],[top[0]-.25,top[1],z]],mix(navy,apricot,.27),-.61);
    crown(x+w*.29,y+w*2.65,z,w,481,-.58);
    crown(x-w*.67,y+w*2.37,z+w*.56,w*.77,548,-.58);
    crown(x-w*.18,y+w*3.16,z-w*.26,w*.81,573,-.58);
  }

  // The humid bank supports irregular shrubs. Groups follow the channel, while
  // exposed folds on the upper ridges stay bare.
  for (let i=0;i<19;i++){
    const z=11+random(i+1149)*94;
    const side=i%2 ? -1 : 1;
    const x=river(z)+side*(riverWidth(z)+1.3+random(i+252)*3.7);
    for(let j=0;j<3;j++){
      const xx=x+(random(i*5+j+966)-.5)*2;
      const zz=z+(random(i*5+j+1056)-.5)*2.8;
      const w=.48+random(i*3+j+447)*.78;
      const accent=(i+j)%11===0 ? mix(sage,violet,.62) : mix(sage,foliage,.36+random(i+j+317)*.53);
      crown(xx, height(xx,zz)+w*.88, zz, w, i+j+173, -.53, accent);
    }
  }

  // Rows of thin angular glass panels provide a more legible civic roof
  // than a featureless cap. Light façades and shaded glazing retain their materials.
  for (const [z,side,size] of [[45,1,1],[36,-1,.87],[15,1,.78]]) {
    const x=river(z)+side*(riverWidth(z)+3.6);
    const base=height(x,z)+.35;
    shadow(x+.8,z+1.1,3.8*size,2.3*size,4.15);
    const east=x+2.8*size, west=x-2.8*size;
    const near=z+2.2*size, far=z-2.2*size;
    const ridge=base+2.6*size, eave=base+1.8*size;
    const roof = [[west,eave,near],[east,eave,near],[east,ridge,far],[west,ridge,far]];
    plane(roof,mix(paper,mist,.33),4.19);
    plane([[west,base,near],[east,base,near],roof[1],roof[0]],mix(mix(cyan,navy,.46),apricot,.38),4.24);
    for(let k=0;k<=6;k++){
      const px=west+(east-west)*k/6;
      line([[px,base,near+.06],[px,eave,near+.06]],paper,.9,4.26);
    }
    for (let k=1;k<5;k++) {
      const start=west+(east-west)*(k-.42)/5;
      const end=start+size*.74;
      plane([[start,eave+.08,near-.25],[end,eave+.08,near-.25],
        [end,ridge-.03,far+.45],[start,ridge-.03,far+.45]],mix(mix(cobalt,navy,.30),cyan,.27),4.26);
    }
  }

  // Soft broken lines read as spill and reflections along the stepped reach.
  for (let i=0;i<68;i++){
    const z=-48+random(i+762)*151;
    const u=(random(i+913)*2-1)*.85;
    const x=river(z)+riverWidth(z)*u;
    const span=.23+random(i+447)*1.22;
    const y=-.225;
    const curve=[[x-span,y,z+.5],[x-span*.15,y,z+.19],[x+span*.34,y,z+.15],[x+span,y,z-.18]];
    const sheen=mix(cyan,mist,i%6===0 ? .85 : .38);
    line(curve,sheen,.54+random(i+639)*.66,-.62,.16+random(i+155)*.37);
  }
}
