import { addValleyLandmarks } from './valley-landmarks.js';

// The mesh, river and buildings share one coordinate system. Chapter progress
// brings in successive features while the camera stays in the same valley.
export function makeWorld(canvas, lightCanvas, settings) {
  const paint = canvas.getContext('2d', { alpha: false });
  if (!paint) return null;
  const light = lightCanvas.getContext('2d');
  const skyPlate = settings ? settings.skyPlate : document.querySelector('.home-stage .sky');
  const getViewport = settings?.viewport ?? (() => ({
    width: document.documentElement.clientWidth,
    height: canvas.clientHeight || window.innerHeight,
    ratio: devicePixelRatio
  }));
  const makeTexture = settings?.createCanvas ?? (() => document.createElement('canvas'));
  let ambientOn = false;
  let ambientFrame = 0;
  let ambientPhase = 0;
  let waterTraces = [];
  let skyCache;

  let width, heightPx, dpr, compact;
  function resize() {
    const viewport = getViewport();
    width = viewport.width;
    heightPx = viewport.height;
    dpr = Math.min(viewport.ratio, 1);
    compact = width <= 660;
    skyCache = null;
    canvas.width = Math.round(width * dpr);
    lightCanvas.width = Math.round(width * .6);
    canvas.height = Math.round(heightPx * dpr);
    lightCanvas.height = Math.round(heightPx * .6);
  }

  const palette = {
    navy: [15, 23, 40], paper: [247, 244, 239], cobalt: [47, 91, 255],
    violet: [110, 89, 217], cyan: [83, 199, 232], lime: [183, 227, 106],
    sage: [137, 168, 141], mist: [221, 230, 222], apricot: [234, 179, 155]
  };
  const { navy, paper, cobalt, violet, cyan, lime, sage, mist, apricot } = palette;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, x) => a + (b - a) * x;
  const smooth = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  const mix = (a, b, x) => a.map((y, i) => Math.round(lerp(y, b[i], clamp(x))));
  const rgb = color => 'rgb(' + color + ')';
  const rgba = (color, opacity) => 'rgba(' + color + ',' + clamp(opacity) + ')';
  const wave = (x, z) => Math.sin(x * .127 + z * .076) * Math.cos(z * .176 - x * .065);
  const random = i => Math.abs(Math.sin(i * 29.1867 + 12.873) * 43758.5453) % 1;
  const river = z => 5 * Math.sin(z * .073 + .1) + 3 * Math.sin(z * .145);
  const riverWidth = z => 5.45 + 1.19 * Math.sin(z * .074) + 2.05 * smooth((z-37)/62);
  const peaks = [
    [-45, 41, 45, 21, 28], [-79, 20, 47, 29, 34], [-53, -13, 52, 17, 21],
    [-82, -54, 69, 22, 31], [-43, -66, 63, 17, 24], [-18, -83, 49, 12, 26],
    [21, -98, 66, 18, 22], [55, -77, 81, 22, 23], [87, -49, 75, 27, 32],
    [60, -22, 47, 18, 23], [75, 20, 39, 23, 31], [92, 64, 49, 28, 32],
    [-72, 78, 34, 25, 19], [-101, -93, 66, 24, 21]
  ];
  function height(x, z) {
    const r = Math.abs(x - river(z));
    const shore = clamp((r - riverWidth(z)) / 10);
    const upland = smooth((r - 17) / 33);
    let mass = 0;
    for (const [px, pz, h, sx, sz] of peaks) {
      const l = ((x - px) / sx) ** 2 + ((z - pz) / sz) ** 2;
      mass = Math.max(mass, h * Math.exp(-l));
    }
    return -1.15 + shore * 4.1 + upland * (mass * .84 + 2.5 + 7.1 * wave(x, z) + 2.8 * wave(x * 2.4, z * 1.9));
  }
  const ground = (x, z, lift = 0) => [x, height(x, z) + lift, z];

  const terrainMaterial = {
    forestShade: mix(navy, sage, .25),
    forestLit: mix(sage,lime,.34),
    mineral: mix(mix(mist, apricot, .24), sage, .24),
    distance: mix(mix(navy, cobalt, .30), mist, .18)
  };

  const terrain = [];
  const grid = [];
  for (let v = 0; v <= 31; v++) {
    const row = [];
    for (let u = 0; u <= 32; u++) {
      const i = v * 37 + u;
      const band = u - 16;
      const near = Math.abs(band) <= 2;
      const z = (v - 16) * 7.4 + (near ? 0 : (random(i + 1309) - .5) * 2.6);
      const offset = band === 0 ? 0
        : Math.sign(band) * (riverWidth(z) * 1.03 + (Math.abs(band) - 1) * 7.4);
      row.push(ground(river(z) + offset + (near ? 0 : (random(i) - .5) * 2.9), z));
    }
    grid.push(row);
  }
  function terrainFace(a, b, c, i) {
    const points = [a, b, c];
    const center = [0, 1, 2].map(idx => (a[idx] + b[idx] + c[idx]) / 3);
    const U = b.map((n, j) => n - a[j]);
    const V = c.map((n, j) => n - a[j]);
    const normal = [U[1] * V[2] - U[2] * V[1], U[2] * V[0] - U[0] * V[2], U[0] * V[1] - U[1] * V[0]];
    const up = normal[1] < 0 ? -1 : 1;
    const magnitude = Math.hypot(...normal);
    const slope = 1 - Math.abs(normal[1]) / magnitude;
    const sun = clamp(up * (normal[0] * -.48 + normal[1] * .78 + normal[2] * -.39) / magnitude * .62 + .45);
    const [x, y, z] = center;
    const lush = 1 - clamp((Math.abs(x - river(z)) - 6) / 37);
    const zest = random(i);
    const shader = clamp(sun * .95 + (zest - .5) * .15);
    const {forestShade, forestLit, mineral, distance} = terrainMaterial;
    const canopyColor = mix(forestShade, forestLit, .14 + shader * .80);
    const green = canopyColor.map((channel,index) => Math.round(channel*[.71,.91,.74][index]));
    const rock = mix(forestShade, mineral, .32 + shader * .55);
    const exposure = clamp(slope * 1.23 + (y-35) / 86 + (zest-.5)*.22, 0, .84);
    const groundColor = mix(mix(green, rock, exposure), mix(navy,sage,.54), lush*.25);
    const haze = .72 * clamp((-a[2] + 3) / 109);
    terrain.push({ points, land: true, fill: rgb(mix(groundColor,distance,haze)) });
  }
  for (let v = 0; v < grid.length - 1; v++) {
    for (let u = 0; u < grid[v].length - 1; u++) {
      if (u === 15 || u === 16) continue;
      const [a, b, c, d] = [grid[v][u], grid[v][u+1], grid[v+1][u], grid[v+1][u+1]];
      const i = v * 36 + u;
      if (random(i) < .54) {
        terrainFace(a, b, c, i);
        terrainFace(b, d, c, i + 1388);
      } else {
        terrainFace(a, b, d, i);
        terrainFace(c, a, d, i + 1388);
      }
    }
  }

  const mesh = [];
  const strokes = [];
  function plane(points, color, time, alpha = 1) {
    mesh.push({ points, color, fill: rgb(color), time, alpha });
  }
  function line(points, color, width, time, alpha = 1, dash = []) {
    for (let i = 1; i < points.length; i++) {
      strokes.push({ points: [points[i-1],points[i]], color, fill: rgb(color), width, time, alpha, dash });
    }
  }
  function sampledPath(start, end, count, lift, path) {
    return Array.from({ length: count + 1 }, (_, i) => {
      const z = lerp(start, end, i / count);
      return ground(path(z), z, lift);
    });
  }
  function flatRect(x, z, w, d, y) {
    return [[x-w, y, z-d], [x+w, y, z-d], [x+w, y, z+d], [x-w, y, z+d]];
  }
  function station(x, z, y, scale = 1) {
    const rim = flatRect(x, z, 2.4 * scale, 2.4 * scale, y);
    const roof = [x, y + 4.3 * scale, z];
    for (let r = 0; r < 4; r++) {
      plane([rim[r], rim[(r + 1) % 4], roof], [sage, cyan, mist, navy][r], 2.87, .9);
    }
  }
  function plan(z, side) { return river(z) + side * (12.5 + 2 * Math.cos(z * .081)); }

  const water = (x, z) => [x, -.36, z];
  for (let z = -118.4; z < 109; z += 7.4) {
    const next = z + 7.4;
    for (let band = 0; band < 4; band++) {
      const bank = (t, i) => river(t) + riverWidth(t) * (i / 2 - 1) * 1.14;
      const a = water(bank(z, band), z), b = water(bank(z, band + 1), z);
      const c = water(bank(next, band), next), d = water(bank(next, band + 1), next);
      const tint = .32 + Math.sin(z * .095 + band*.7) * .14 + (band === 1 || band === 2 ? .21 : 0);
      const color = mix(mix(navy, cobalt, .34), cyan, .13 + tint);
      plane([a,b,c], color, -.9);
      plane([b,d,c], mix(color, mix(cyan,mist,.41), .14), -.9);
    }
  }

  // Low, irregular clusters make the banks read as planted terrain.
  const forest = mix(navy, sage, .40);
  function canopy(x, z, radius, h, time) {
    const y = height(x, z);
    const tip = [x + radius*.23, y + h, z - radius*.17];
    const ring = Array.from({length: 5}, (_, i) => {
      const angle = i * Math.PI * .4;
      return [x + Math.cos(angle)*radius, y + h*.28, z + Math.sin(angle)*radius];
    });
    for (let i = 0; i < ring.length; i++) {
      const color = mix(forest, sage, [.64,.45,.29,.22,.52][i]);
      plane([ring[i], ring[(i+1)%ring.length], tip], color, time);
    }
  }
  for (let i = 0; i < 72; i++) {
    const side = i % 2 === 0 ? 1 : -1;
    const z = -72 + random(i + 990) * 164;
    const x = river(z) + side * (34 + random(i+88)*25);
    const r = .55 + random(i+211)*1.35;
    canopy(x, z, r, r*2.6, -.53);
  }

  for (const side of [-1, 1]) {
    for (let band = 0; band < 7; band++) {
      line(sampledPath(-68, 75, 44, .6 + band * .08, z => river(z) + side * (19 + band * 3.4 + Math.sin(z * .128 + band * .37) * 4.2)), cyan, band % 3 === 0 ? 1.3 : .7, .67, band % 3 === 0 ? .71 : .41);
    }
    // Riverbank routes share the river's bends and the future building setbacks.
    const route = sampledPath(-82, 96, 73, .85, z => plan(z, side));
    line(route, mix(navy, sage, .35), 4.3, 1.52, .84);
    line(route, mist, 1.05, 1.63, .72);
    const network = sampledPath(-80, 75, 65, 1.15, z => plan(z, side) + side * 2.8);
    line(network, cyan, 1.35, 3.67, .94, [5, 4]);
    for (let z = -62; z < 70; z += 12) {
      line([ground(plan(z, side), z, 1), ground(plan(z, side) + side * 14, z - 2, 1.3)], lime, .9, 3.82, .77, [3, 2]);
    }
  }
  function bridge(z, width, time) {
    const span = 16.7;
    const x = river(z);
    const y = Math.max(3.55, (height(x-span,z) + height(x+span,z))*.5 + .28);
    plane(flatRect(x, z, span, width, y), mix(sage, mist, .64), time);
    plane([[x-span,y,z+width],[x+span,y,z+width],[x+span,y-.8,z+width],[x-span,y-.8,z+width]], mix(navy, violet, .45), time);
    line([[x-span,y+.045,z],[x+span,y+.045,z]], mix(navy,paper,.47),1.15,time+.02,.82,[3,3]);
    for (const pier of [-.73,.73]) {
      const xx=x+span*pier;
      const bottom=height(xx,z)-.25;
      plane([[xx-.58,bottom,z+width],[xx+.61,bottom,z+width],[xx+.35,y,z+width],[xx-.35,y,z+width]],
        mix(sage,mist,.54),time+.04);
    }
    for (const sign of [-1,1]) {
      const zz = z + sign * width;
      line([[x-span,y+.3,zz],[x+span,y+.3,zz]], mist, 1.2, time + .04, .9);
      const arch = Array.from({length: 15}, (_, i) => {
        const f = i / 14;
        return [x + lerp(-span,span,f), y + Math.sin(f*Math.PI)*6, zz];
      });
      line(arch, paper, 1.3, time + .08, .87);
      for (let i = 2; i < 13; i += 2) line([arch[i], [arch[i][0], y, zz]], mist, .55, time + .08, .62);
    }
  }
  bridge(24, 1.15, 1.67);
  bridge(-26, 1.2, 2.14);
  bridge(64, 1.05, 4.38);

  const sites = [
    { x: -11, z: -11, color: cyan },
    { x: 33, z: -38, color: lime },
    { x: 27, z: 42, color: apricot }
  ];
  // Assessment station with linked intake, review and publication terraces.
  for (let t = 0; t < 3; t++) {
    const { x, z } = sites[0];
    const xx = x - t * 3, zz = z + t * 4;
    const y = height(xx, zz) + 1.3;
    plane(flatRect(xx,zz,3.9 - t*.7,2.9,y), mix(navy, cyan, .45 + t * .1), 2.44 + t*.14);
    line([...flatRect(xx,zz,3.9 - t*.7,2.9,y+.05), [xx-3.9+t*.7,y+.05,zz-2.9]], cyan, 1.2, 2.45 + t*.14, .91);
    for (let k = 0; k < 3; k++) line([[xx-2,y+.15,zz-1+k],[xx+2,y+.15,zz-1+k]], mist, .6, 2.6, .8);
  }
  station(-17, -1, height(-17,-1) + 1.3, 1.05);
  // Carbon research is represented as linked observation points across terrain.
  const observations = [[33,-38],[41,-43],[32,-53],[19,-47],[43,-66],[25,-36]];
  for (let i = 0; i < observations.length; i++) {
    const [x,z] = observations[i];
    const y = height(x,z) + 3.2;
    line([[x,y-3,z],[x,y,z]], lime, 1.15, 2.48, .8);
    plane([[x-1.8,y,z],[x,y+2.1,z],[x+1.8,y,z],[x,y-1,z]], lime, 2.54, .86);
    if (i > 0) {
      const [xx,zz] = observations[(i-1) >> 1];
      line([[x,y,z], [xx,height(xx,zz)+3.2,zz]], lime, .95, 2.62, .9, [4,3]);
    }
  }
  // Solar parcels show panel orientation and land use, independent of output assumptions.
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      const x = 19 + col * 3.35, z = 35 + row * 3.2;
      const y = height(x,z) + 1.35;
      plane([[x-1.45,y-.7,z+.9],[x+1.45,y-.7,z+.9],[x+1.45,y+.6,z-1.05],[x-1.45,y+.6,z-1.05]], mix(navy, row % 2 ? cyan : cobalt, .56), 2.57, .98);
      line([[x-1.45,y+.65,z-1.05],[x+1.45,y+.65,z-1.05]], cyan, .65, 2.62, .78);
    }
  }

  function crown(x,z,r,y,chamfer) {
    return [[x-r,y,z-r+chamfer],[x-r+chamfer,y,z-r],[x+r-chamfer,y,z-r],[x+r,y,z-r+chamfer],
      [x+r,y,z+r-chamfer],[x+r-chamfer,y,z+r],[x-r+chamfer,y,z+r],[x-r,y,z+r-chamfer]];
  }
  const structures = [
    [-27,-23,6.5,18], [-16,-16,4.8,12], [-33,13,5.8,14], [-27,75,5.1,13],
    [19,-52,5.3,17], [18,-32,5.2,15], [24,-10,6.2,25],
    [17,5,4.6,17], [30,13,6.3,22], [34,29,4.8,13]
  ];
  const gardens = [[-12,28],[-10,53],[12,-52],[10,-5],[11,16],[25,56],[-32,30],[-12,-30],[23,28],[40,20]];
  for (const [x,z] of gardens) {
    const y = height(x,z) + 1.2;
    plane(crown(x,z,3.7,y,1.25), mix(sage,lime,.15), 4.08);
    for (let i = 0; i < 4; i++) {
      const xx = x + (i % 2) * 2 - 1;
      const zz = z + (i >> 1) * 2.5 - 1.25;
      plane([[xx-1.3,y,zz],[xx+1.1,y,zz],[xx,y+2.4,zz]], mix(navy,sage,.73), 4.24);
      plane([[xx,y,zz+1.1],[xx,y,zz-1.2],[xx,y+2.4,zz]], mix(sage,lime,.22), 4.24);
    }
  }

  for (let i = 0; i < structures.length; i++) {
    const [x,z,r,h] = structures[i];
    const r2 = r * (i % 4 === 1 ? 1.28 : i % 4 === 0 ? .76 : 1);
    const posts = crown(x,z,r+.8,0,.95);
    const elevations = posts.map(([px,,pz]) => height(px,pz)).sort((a,b) => a-b);
    const y = elevations[5] + .35;
    const tint = random(i + 90);
    const footing = posts.map(([px,,pz]) => ground(px,pz,.39));
    for (let j = 0; j < footing.length; j++) {
      const k = (j+1)%footing.length;
      line([footing[j],footing[k]], sage, .8, 1.98, .66);
      const left = ground(posts[j][0],posts[j][2],-.18);
      const right = ground(posts[k][0],posts[k][2],-.18);
      const leftCap = [left[0],y,left[2]];
      const rightCap = [right[0],y,right[2]];
      if (left[1] < y || right[1] < y) {
        plane([left, right, rightCap, leftCap], mix(sage,navy, j % 2 === 0 ? .24 : .38), 4.04);
        line([leftCap,rightCap], mix(mist,sage,.61),1.05,4.08,.80);
      }
    }
    const debut = 3.66 + tint * .59;
    const levels = h < 17 ? 1 : i % 3 === 2 ? 3 : 2;
    let elevation = y;
    for (let step = 0; step < levels; step++) {
      const radius = r2 * (1 - step * (i % 3 === 1 ? .26 : .11));
      const rise = h * (levels === 1 ? .72 : (step === 0 ? 1.20 : step === levels - 1 ? .7 : 1) / levels);
      const slope = i % 4 === 0 ? .69 : i % 3 === 0 ? .88 : .98;
      const elongation = h < 16 ? 1.24 : .80 + .4*tint;
      const start = crown(x+.75*step,z-.38*step,radius,elevation,radius * .23).map(([px,py,pz]) => [px,py,z+(pz-z)*elongation]);
      const top = crown(x+.75*step+.4,z-.38*step,radius*slope,elevation+rise,radius * .32).map(([px,py,pz]) => [px,py,z+(pz-z)*elongation]);
      for (let f = 0; f < 8; f++) {
        const n = (f+1)%8;
        const wall = [start[f], start[n], top[n], top[f]];
        const light = [.36,.61,.73,.48,.34,.54,.77,.57][f];
        const tone = i % 4 === 1 ? mix(paper, apricot, .20)
          : i % 4 === 0 ? mix(paper, mist, .63) : paper;
        plane(wall, mix(mix(sage, violet, .37), tone, .41 + light * .59), debut + step * .09);
        if (step > 0) line([start[f], start[n]], mix(violet,paper,.33), 1.25, debut + step*.09, .86);
        if (f % 2 && h > 20 && i % 3 === 0) {
          for (let rib = 1; rib < 6; rib++) {
            const t = rib/6;
            const edge = (l,m) => [lerp(l[0], m[0],t), l[1], lerp(l[2],m[2],t)];
            line([edge(start[f],start[n]),edge(top[f],top[n])], mist, .45, debut + step*.09+.1, .65);
          }
        }
      }
      plane(top, mix(sage, paper, .61), debut + step * .09);
      // Thin roof gardens and inclined photovoltaic canopy.
      if (step === levels - 1) {
        const xx = x + .75 * step + .38;
        const zz = z - .38 * step;
        const yy = elevation + rise + .18;
        if (i % 3 !== 2) {
          plane(flatRect(xx,zz,radius*.51*slope,radius*.45*slope,yy), mix(sage,lime,.15), debut+.25);
          for (let k = -1; k <= 1; k++) {
            const dz = k * radius * .24 * slope;
            plane([[xx-radius*.36*slope,yy+.16,zz+dz-.22],[xx+radius*.36*slope,yy+.16,zz+dz-.22],[xx+radius*.36*slope,yy+.61,zz+dz+.52],[xx-radius*.36*slope,yy+.61,zz+dz+.52]], mix(mix(navy,cobalt,.53),cyan,.28), debut+.27);
          }
        } else {
          plane([[xx-radius*.36*slope,yy+.05,zz+radius*.57],[xx+radius*.36*slope,yy+.05,zz+radius*.57],[xx+radius*.24,yy+3.5,zz-radius*.56],[xx-radius*.23,yy+3.5,zz-radius*.56]], mix(mist,cyan,.42), debut+.27);
        }
      }
      // Balcony bands are part of the mesh so nearer buildings occlude them.
      for (let f of [1,3,5,7]) {
        const n = (f + 1) % 8;
        const a = start[f], b = start[n];
        const offsetX = ((a[0]+b[0])/2 - x)*.013;
        const offsetZ = ((a[2]+b[2])/2 - z)*.013;
        for (let row = 0; row < Math.floor(rise / 2); row++) {
          const yy = elevation + 1.1 + row*1.97;
          const bays = i % 3 === 1 ? 1 : 2;
          for (let col = 0; col < bays; col++) {
            const u = .055 + col * (.9/bays);
            const v = u + .76/bays;
            const p = (fraction,d) => {
              const t = (yy+d-elevation)/rise;
              const cx = lerp(a[0],top[f][0],t);
              const cz = lerp(a[2],top[f][2],t);
              const dx = lerp(b[0],top[n][0],t);
              const dz = lerp(b[2],top[n][2],t);
              return [lerp(cx,dx,fraction)+offsetX, yy+d, lerp(cz,dz,fraction)+offsetZ];
            };
            plane([p(u,0),p(v,0),p(v,.50),p(u,.50)],
              mix(mix(navy, violet, .40), cyan, (i+row)%3 === 0 ? .39 : .18), debut + step*.09+.12, .82);
          }
        }
      }
      elevation += rise;
    }
  }

  // The turbines occupy exposed ridges above the original river valley.
  function turbine(x, z, size, time) {
    const y = height(x, z), top = y + size * 3.4;
    plane([[x-.27*size,y,z],[x+.31*size,y,z],[x+.18*size,top,z],[x-.18*size,top,z]],
      mix(paper, mist, .54), time);
    const angle = .17 + x * .03;
    for (let i = 0; i < 3; i++) {
      const a = angle + i * Math.PI * 2 / 3;
      const vx = Math.cos(a)*size, vy = Math.sin(a)*size;
      plane([[x,top,z+.22],[x+vx*.82-vy*.15,top+vy*.82+vx*.15,z+.22],
        [x+vx*1.29,top+vy*1.29,z+.22],[x+vx*.36+vy*.15,top+vy*.36-vx*.15,z+.22]],
        mix(paper,mist,i === 1 ? .43 : .14), time + .04);
    }
  }
  turbine(51,-5,2.8,2.44);
  turbine(45,-22,2.5,2.53);
  turbine(57,12,2.7,2.62);

  // A stepped public garden and waterfront promenade tie the larger forms
  // together at a walking scale. The path follows the existing shore.
  for (let terrace = 0; terrace < 4; terrace++) {
    const z = 53 - terrace * 2.5;
    const x = river(z) - 8.4 - terrace * 1.6;
    const y = height(x,z) + .4 + terrace*.52;
    const platform = flatRect(x,z,3.6 + terrace*.65,2.1,y);
    plane(platform,mix(paper, sage,.23 + terrace*.10),4.09);
    line([platform[3],platform[2]],mist,1.1,4.15);
    for (let row = 0; row < 3; row++) {
      const zz = z - 1.3 + row * 1.18;
      line([[x-2.4-terrace*.4,y+.1,zz],[x+1.1,y+.1,zz]],mix(sage,navy,.15),1.45,4.16);
    }
  }
  for (const side of [-1,1]) {
    const walk = sampledPath(-56,78,48,.42,z => river(z) + side * 8.2);
    line(walk,mix(paper,sage,.35),2.1,4.02,.82);
    for (let i = 0; i < 14; i++) {
      const z = -53 + i*9.2 + random(i+141)*2.8;
      const x = river(z) + side * (8.6 + random(i+320)*1.9);
      canopy(x,z, .7 + random(i+332)*.6,1.6 + random(i+414),4.15);
    }
  }

  addValleyLandmarks({ plane, line, ground, height, river, riverWidth, random, mix, colors: palette });

  function projection(phase) {
    const angle = .205 + .018 * phase;
    const tilt = .24 + .009 * phase;
    const radius = compact ? 171 : 176;
    const survey = Math.max(0, 1 - Math.abs(phase - 1));
    const city = smooth(phase - 4);
    const origin = compact
      ? [width * .53, heightPx * (.70 - survey * .082 - city * .033)]
      : [width * (.615 + survey * .018 + city*.029), heightPx * (.65 - survey * .074 + city * .012)];
    const scale = compact ? Math.max(width / 109, heightPx / 252) : Math.max(width * .81, heightPx * 1.04) / 164;
    const sa = Math.sin(angle), ca = Math.cos(angle);
    const st = Math.sin(tilt), ct = Math.cos(tilt);
    const targetY = compact ? 2 : 8;
    const targetZ = 19 - phase * 2.5;
    return ([x, y, z]) => {
      y -= targetY;
      z -= targetZ;
      const screenX = x*ca - z*sa;
      const away = x*sa + z*ca;
      const screenY = y*ct - away*st;
      const distance = away*ct + y*st;
      const perspective = radius / Math.max(radius*.33, radius-distance);
      return [origin[0] + screenX * scale * perspective, origin[1] - screenY * scale * perspective, distance];
    };
  }
  function polygon(context, vertices) {
    context.beginPath();
    context.moveTo(vertices[0][0], vertices[0][1]);
    for (let i = 1; i < vertices.length; i++) context.lineTo(vertices[i][0], vertices[i][1]);
    context.closePath();
  }
  function hazeTexture() {
    const texture = makeTexture();
    texture.width = 420;
    texture.height = 224;
    const ctx = texture.getContext('2d');
    const { width: w, height: h } = texture;
    const pixels = ctx.createImageData(w,h);
    const noise = (x,y) => {
      const ix=Math.floor(x), iy=Math.floor(y), u=smooth(x-ix), v=smooth(y-iy);
      const key=ix+iy*113;
      return lerp(lerp(random(key),random(key+1),u),lerp(random(key+113),random(key+114),u),v);
    };
    for(let y=0;y<h;y++) for(let x=0;x<w;x++){
      const u=x/w, v=y/h;
      const bank=Math.exp(-((v-.58+u*.27)**2)/.055);
      const curl=v*4 + u*2.2 + .68*noise(u*4,v*3);
      const density=.54*noise(u*8,curl)+.29*noise(u*17,curl*1.7)+.17*noise(u*62,curl*4.5);
      const k=(y*w+x)*4;
      const glow=mix(mix(apricot,paper,.24),cyan,smooth((u-.55)/.41));
      const color=mix(violet,glow,clamp((u-.37)*1.42));
      pixels.data[k]=color[0]; pixels.data[k+1]=color[1]; pixels.data[k+2]=color[2];
      pixels.data[k+3]=Math.round(bank*clamp((density-.28)*1.82)*150);
    }
    ctx.putImageData(pixels,0,0);
    return texture;
  }

  function sky(phase) {
    const daylight = .27 + .20 * Math.sin((phase + .4) * .55);
    const warmth = smooth((phase-3.65)/1.35);
    const horizon = mix(mix(cyan, mist, .48), apricot, warmth*.54);
    const g = paint.createLinearGradient(0, 0, width*.14, heightPx);
    g.addColorStop(0, rgb(mix(navy,cobalt,daylight + .09)));
    g.addColorStop(.45, rgb(mix(mix(navy,cobalt,.51), violet, .26 + warmth*.16)));
    g.addColorStop(.72, rgb(mix(mix(navy,cobalt,.20), horizon, .76)));
    g.addColorStop(1, rgb(navy));
    paint.fillStyle = g;
    paint.fillRect(0,0,width,heightPx);

    if (skyPlate && (skyPlate.naturalWidth || skyPlate.width) && skyPlate.complete !== false) {
      paint.globalAlpha=.58;
      paint.drawImage(skyPlate,0,0,width,heightPx*.89);
      paint.globalAlpha=1;
    }
    skyCache ??= hazeTexture();
    paint.drawImage(skyCache,0,0,width,heightPx*.86);
    const centerX=width*(compact ? .70 : .83);
    const centerY=heightPx*(compact ? .47 : .44);
    const radius=width*.51;
    const glow=paint.createRadialGradient(centerX,centerY,0,centerX,centerY,radius);
    glow.addColorStop(0,rgba(mix(cyan,apricot,warmth), .29));
    glow.addColorStop(.44,rgba(violet,.14));
    glow.addColorStop(1,rgba(navy,0));
    paint.fillStyle=glow;
    paint.fillRect(centerX-radius,centerY-radius,radius*2,radius*2);
  }

  function riverPavilion() {
    const z = 38, x = plan(z,-1) - 1.6;
    const y = height(x,z) + .3;
    const arc = Array.from({ length: 12 }, (_,j) => {
      const t = j/11;
      return [x + lerp(-7.5,7.5,t), y+3.8+Math.sin(t*Math.PI)*6.3, z];
    });
    for (let j = 1; j < arc.length; j++) {
      const a = arc[j-1], b = arc[j];
      const row = (p, dz) => [p[0] + dz*.13, p[1]-.059*Math.abs(dz), p[2]+dz];
      plane([row(a,-8),row(b,-8),row(b,8),row(a,8)], mix(paper,j%2?cyan:sage,.24), 4.41);
      line([row(a,8),row(b,8)], mist, 1.25, 4.45);
      line([row(a,-8),row(b,-8)], mist, .9, 4.45);
      if (j % 2 === 0) line([row(b,-8),row(b,8)], mix(violet,navy,.41), .8, 4.48, .67);
    }
    for (const side of [-1,1]) for (const end of [-1,1]) {
      const p = [x+side*7.5+end,y+3.35,z+end*7.8];
      line([ground(p[0],p[2]),p], mist, 1.55,4.42);
    }
  }
  riverPavilion();

  function render(phase, selected, method) {
    const project = projection(phase);
    const cache = new Map();
    function projected(point) {
      if (!cache.has(point)) cache.set(point, project(point));
      return cache.get(point);
    }
    const rendered = [];
    function queue(face, opacity) {
      const vertices = face.points.map(projected);
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, depth = 0;
      for (const [x,y,z] of vertices) {
        minX = Math.min(minX,x); maxX = Math.max(maxX,x);
        minY = Math.min(minY,y); maxY = Math.max(maxY,y);
        depth += z;
      }
      if (maxX < -3 || minX > width+3 || maxY < -3 || minY > heightPx+3) return;
      rendered.push({
        vertices, opacity, color: face.color, fill: face.fill, depth: depth / vertices.length,
        stroke: face.width, dash: face.dash, land: face.land
      });
    }
    paint.setTransform(dpr,0,0,dpr,0,0);
    sky(phase);
    for (const face of terrain) queue(face, 1);
    for (const face of mesh) {
      const opacity = face.alpha * smooth((phase - face.time) / .51);
      if (opacity > .002) queue(face, opacity);
    }
    for (const stroke of strokes) {
      const opacity = stroke.alpha * smooth((phase - stroke.time) / .48);
      if (opacity > .001) queue(stroke, opacity);
    }
    rendered.sort((a,b) => a.depth-b.depth);
    for (const item of rendered) {
      const fill = item.opacity === 1 ? item.fill : rgba(item.color, item.opacity);
      if (item.stroke) {
        paint.strokeStyle = fill;
        paint.lineWidth = item.stroke;
        paint.setLineDash(item.dash);
        paint.beginPath();
        paint.moveTo(item.vertices[0][0],item.vertices[0][1]);
        paint.lineTo(item.vertices[1][0],item.vertices[1][1]);
        paint.stroke();
      } else {
        polygon(paint,item.vertices);
        paint.fillStyle = fill;
        paint.fill();
        if (item.land) {
          paint.setLineDash([]);
          paint.lineWidth = .7;
          paint.strokeStyle = fill;
          paint.stroke();
        }
      }
    }

    if (phase > .55 && phase < 1.80) {
      const route = sampledPath(-68, 64, 54, .6, z => river(z) + [5.6, 8.1, 15][method]);
      const ink = [mix(navy,cyan,.47), cyan, lime][method];
      paint.beginPath();
      for (const [x,y] of route.map(project)) paint.lineTo(x,y);
      paint.lineWidth = [1.5, 3.3, 3.0][method];
      paint.setLineDash(method === 1 ? [6,3] : []);
      paint.strokeStyle = rgba(ink, .94 * (1-smooth((phase-1.2)/.6)));
      paint.stroke();
    }
    if (phase > 2.54 && phase < 4.33) {
      const opacity = smooth((phase-2.54)/.44) * (1-smooth((phase-3.75)/.58));
      const focus = sites[selected];
      if (focus) {
        const approach = sampledPath(focus.z-14, focus.z, 19, .75, z =>
          lerp(plan(z, Math.sign(focus.x)),focus.x,smooth((z-focus.z+14)/14)));
        paint.beginPath();
        for (const [x,y] of approach.map(project)) paint.lineTo(x,y);
        paint.setLineDash([3,3]);
        paint.strokeStyle = rgba(lime,opacity*.97);
        paint.lineWidth = 2.2;
        paint.stroke();
      }
      for (let i = 0; i < sites.length; i++) {
        const site = sites[i];
        const point = project(ground(site.x,site.z,4));
        const x = point[0], y = point[1];
        const targetX = compact ? lerp(width * (.2+.3*i), clamp(x,24,width-25),.36) : clamp(x,width*.525,width-25);
        const targetY = clamp(y - (compact ? 18 : 38),heightPx * (compact ? .885 : .24),heightPx*.946);
        const color = selected === i ? lime : site.color;
        paint.setLineDash([]);
        paint.strokeStyle = rgba(color, opacity * (selected === i ? .97 : .61));
        paint.lineWidth = selected === i ? 1.6 : 1;
        paint.beginPath();
        paint.moveTo(x,y);
        paint.lineTo(targetX,targetY);
        paint.stroke();
        paint.beginPath();
        paint.arc(targetX,targetY,selected === i ? 13 : 10,0,Math.PI*2);
        paint.fillStyle = rgba(navy,opacity * .93);
        paint.fill();
        paint.stroke();
        paint.fillStyle = rgba(color,opacity);
        paint.textAlign = 'center';
        paint.textBaseline = 'middle';
        paint.font = '650 10px Inter, sans-serif';
        paint.fillText('0' + (i+1),targetX,targetY+.5);
      }
    }
    ambientPhase = phase;
    // The light pass uses projected points from this exact camera.
    waterTraces = Array.from({length: 32}, (_, i) => {
      const z = 21 + i*2.8;
      return [-1,0,1].map(side => project(water(river(z) + side * riverWidth(z)*.45,z)));
    }).filter(points => points[1][1] > heightPx * .64 && points[1][1] < heightPx * .99);

  }

  function setAmbient(on) {
    ambientOn = on;
    if (!on && light) {
      light.resetTransform();
      light.clearRect(0,0,lightCanvas.width,lightCanvas.height);
    }
  }

  function animate(time) {
    if (!ambientOn || !light || time - ambientFrame < 72) return;
    ambientFrame = time;
    light.setTransform(.6,0,0,.6,0,0);
    light.clearRect(0,0,width,heightPx);
    const drift = (Math.sin(time/6300)+1)/2;
    const centerX = width * (.73 + .12*drift);
    const centerY = heightPx * (.36 + .035*drift);
    const radius = width * .26;
    const glow = light.createRadialGradient(centerX,centerY,0,centerX,centerY,radius);
    glow.addColorStop(0, rgba(ambientPhase > 3.9 ? apricot : cyan,.04 + .12*drift));
    glow.addColorStop(1, rgba(cyan,0));
    light.fillStyle = glow;
    light.fillRect(centerX-radius,centerY-radius,radius*2,radius*2);

    light.lineWidth = 1.2;
    for (const [i,points] of waterTraces.entries()) {
      const sparkle = Math.max(0, Math.sin(time/570 - i*.73)) ** 3;
      light.strokeStyle = rgba(i%4===0 ? mist : cyan, sparkle*.48);
      const [left,mid,right] = points;
      const amount = (Math.sin(time/980 + i) + 1) * .5;
      const x = lerp(left[0],mid[0],amount), y = lerp(left[1],mid[1],amount);
      light.beginPath();
      light.moveTo(x,y);
      light.lineTo(lerp(mid[0],right[0],amount*.73),lerp(mid[1],right[1],amount*.73));
      light.stroke();
    }
  }

  return { render, resize, setAmbient, animate };
}
