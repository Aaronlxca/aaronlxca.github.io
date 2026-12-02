// The mesh, river and buildings share one coordinate system. Chapter progress
// brings in successive features while the camera stays in the same valley.
export function makeWorld(canvas) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return null;

  const painting = document.createElement('canvas');
  const paint = painting.getContext('2d', { alpha: false });
  if (!paint) return null;

  let width, heightPx, dpr, compact;
  function resize() {
    width = document.documentElement.clientWidth;
    heightPx = canvas.clientHeight;
    dpr = Math.min(devicePixelRatio, 1.35);
    compact = width <= 660;
    canvas.width = painting.width = Math.round(width * dpr);
    canvas.height = painting.height = Math.round(heightPx * dpr);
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
  const riverWidth = z => 4.5 + .9 * Math.sin(z * .074);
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
    const upland = smooth((r - 18) / 34);
    let mass = 0;
    for (const [px, pz, h, sx, sz] of peaks) {
      const l = ((x - px) / sx) ** 2 + ((z - pz) / sz) ** 2;
      mass = Math.max(mass, h * Math.exp(-l));
    }
    return -1.15 + shore * 4.1 + upland * (mass * .86 + 2.4 + 4.1 * wave(x, z) + 1.9 * wave(x * 3, z * 2));
  }
  const ground = (x, z, lift = 0) => [x, height(x, z) + lift, z];

  const terrain = [];
  const grid = [];
  for (let v = 0; v <= 37; v++) {
    const row = [];
    for (let u = 0; u <= 36; u++) {
      const i = v * 37 + u;
      row.push(ground((u - 18) * 6.2 + (random(i) - .5) * 2.95, (v - 19) * 6.2 + (random(i + 1309) - .5) * 3));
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
    const sun = clamp(up * (normal[0] * -.56 + normal[1] * .68 + normal[2] * -.47) / Math.hypot(...normal) * .54 + .49);
    const [x, y, z] = center;
    const lush = 1 - clamp((Math.abs(x - river(z)) - 6) / 37);
    terrain.push({ points, sun, lush, altitude: y, zest: random(i) });
  }
  for (let v = 0; v < grid.length - 1; v++) {
    for (let u = 0; u < grid[v].length - 1; u++) {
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
    mesh.push({ points, color, time, alpha });
  }
  function line(points, color, width, time, alpha = 1, dash = []) {
    strokes.push({ points, color, width, time, alpha, dash });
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

  for (let z = -109; z < 108; z += 2.5) {
    const next = z + 2.5;
    const half = t => riverWidth(t) * 1.1;
    plane([[river(z)-half(z), -.25, z], [river(z)+half(z), -.25, z], [river(next)+half(next), -.25, next], [river(next)-half(next), -.25, next]],
      mix(mix(navy, cyan, .48), violet, (1 + Math.sin(z * .087)) * .16), -.9);
  }
  for (let i = 0; i < 21; i++) {
    const z = -65 + i * 7.2;
    const x = river(z) + (random(i + 569) - .5) * 4.2;
    line([[x - 1.4, -.18, z], [x + 1.4, -.18, z]], cyan, .65, -.4, .44);
  }
  for (const side of [-1, 1]) {
    for (let band = 0; band < 7; band++) {
      line(sampledPath(-68, 75, 44, .6 + band * .08, z => river(z) + side * (19 + band * 3.4 + Math.sin(z * .128 + band * .37) * 4.2)), cyan, band % 3 === 0 ? 1.1 : .6, .71, band % 3 === 0 ? .55 : .27);
    }
    // Riverbank routes share the river's bends and the future building setbacks.
    const route = sampledPath(-82, 96, 73, .85, z => plan(z, side));
    line(route, navy, 4, 1.62, .75);
    line(route, apricot, 1.35, 1.76, .87);
    const network = sampledPath(-80, 75, 65, 1.15, z => plan(z, side) + side * 2.8);
    line(network, cyan, 1.35, 3.67, .94, [5, 4]);
    for (let z = -62; z < 70; z += 12) {
      line([ground(plan(z, side), z, 1), ground(plan(z, side) + side * 14, z - 2, 1.3)], lime, .9, 3.82, .77, [3, 2]);
    }
  }
  function bridge(z, width, time) {
    const span = 16.7;
    const y = 3.55;
    const x = river(z);
    plane(flatRect(x, z, span, width, y), mix(navy, sage, .63), time);
    plane([[x-span,y,z+width],[x+span,y,z+width],[x+span,y-.8,z+width],[x-span,y-.8,z+width]], mix(navy, violet, .45), time);
    for (const sign of [-1,1]) {
      const zz = z + sign * width;
      line([[x-span,y+.3,zz],[x+span,y+.3,zz]], apricot, 1.2, time + .04, .9);
      const arch = Array.from({length: 15}, (_, i) => {
        const f = i / 14;
        return [x + lerp(-span,span,f), y + Math.sin(f*Math.PI)*6, zz];
      });
      line(arch, cyan, 1.05, time + .08, .82);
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
    [-16,-42,5.4,17], [-27,-17,6.5,26], [-16,-23,4.8,13],
    [-21,9,5.8,11], [-34,18,6.9,17], [-19,34,6.5,19],
    [-20,53,6.7,15], [-27,71,7.1,11],
    [19,-52,5.3,21], [18,-32,5.2,15], [30,-26,6.7,33], [24,-10,7,48],
    [17,5,4.6,20], [30,8,7.8,37],
    [21,18,5.5,11], [35,25,5.2,19], [18,61,6.6,13], [31,67,7.3,9],
    [39,-51,4.9,13]
  ];
  const gardens = [[-12,28],[-10,53],[12,-52],[10,-5],[11,16],[25,56],[-32,30],[-12,-30],[23,28],[40,20]];
  for (const [x,z] of gardens) {
    const y = height(x,z) + 1.2;
    plane(crown(x,z,3.7,y,1.25), mix(sage,lime,.38), 4.08);
    for (let i = 0; i < 4; i++) {
      const xx = x + (i % 2) * 2 - 1;
      const zz = z + (i >> 1) * 2.5 - 1.25;
      plane([[xx-1.3,y,zz],[xx+1.1,y,zz],[xx,y+2.4,zz]], mix(navy,sage,.73), 4.24);
      plane([[xx,y,zz+1.1],[xx,y,zz-1.2],[xx,y+2.4,zz]], mix(sage,lime,.47), 4.24);
    }
  }

  for (let i = 0; i < structures.length; i++) {
    const [x,z,r,h] = structures[i];
    const r2 = r * (i % 4 === 1 ? 1.28 : i % 4 === 0 ? .76 : 1);
    const posts = crown(x,z,r+.8,0,.95);
    const y = Math.max(...posts.map(p => height(p[0], p[2]))) + .15;
    const tint = random(i + 90);
    const footing = posts.map(([px,,pz]) => ground(px,pz,.39));
    for (let j = 0; j < footing.length; j++) {
      const k = (j+1)%footing.length;
      line([footing[j],footing[k]], sage, .8, 1.98, .66);
      plane([ground(posts[j][0],posts[j][2],-.4),ground(posts[k][0],posts[k][2],-.4),
        [posts[k][0],y,posts[k][2]], [posts[j][0],y,posts[j][2]]], mix(navy,sage,.38), 4.04, 1);
    }
    const debut = 4.06 + tint * .43;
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
        const tone = i % 4 === 1 ? mix(mist,apricot,.47) : i % 4 === 0 ? mix(cyan,mist,.64) : mix(mist,sage,.49);
        plane(wall, mix(mix(navy, violet, .14), tone, light), debut + step * .09);
        if (f % 2 && h > 20 && i % 3 === 0) {
          for (let rib = 1; rib < 6; rib++) {
            const t = rib/6;
            const edge = (l,m) => [lerp(l[0], m[0],t), l[1], lerp(l[2],m[2],t)];
            line([edge(start[f],start[n]),edge(top[f],top[n])], mist, .45, debut + step*.09+.1, .65);
          }
        }
      }
      plane(top, mix(sage, mist, .66), debut + step * .09);
      // Thin roof gardens and inclined photovoltaic canopy.
      if (step === levels - 1) {
        const xx = x + .75 * step + .38;
        const zz = z - .38 * step;
        const yy = elevation + rise + .18;
        if (i % 3 !== 2) {
          plane(flatRect(xx,zz,radius*.51*slope,radius*.45*slope,yy), mix(sage,lime,.32), debut+.25);
          for (let k = -1; k <= 1; k++) {
            const dz = k * radius * .24 * slope;
            plane([[xx-radius*.36*slope,yy+.16,zz+dz-.22],[xx+radius*.36*slope,yy+.16,zz+dz-.22],[xx+radius*.36*slope,yy+.61,zz+dz+.52],[xx-radius*.36*slope,yy+.61,zz+dz+.52]], mix(navy,cyan,.54), debut+.27);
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
          for (let col = 0; col < 4; col++) {
            const u = .08 + col*.23;
            const v = u + .176;
            const p = (fraction,d) => {
              const t = (yy+d-elevation)/rise;
              const cx = lerp(a[0],top[f][0],t);
              const cz = lerp(a[2],top[f][2],t);
              const dx = lerp(b[0],top[n][0],t);
              const dz = lerp(b[2],top[n][2],t);
              return [lerp(cx,dx,fraction)+offsetX, yy+d, lerp(cz,dz,fraction)+offsetZ];
            };
            plane([p(u,0),p(v,0),p(v,.42),p(u,.42)], [apricot,paper,cyan][(i+col+row)%3], debut + step*.09+.12, .67);
          }
        }
      }
      elevation += rise;
    }
  }

  function projection(phase) {
    const angle = .34 + .022 * phase;
    const tilt = .29 + .012 * phase;
    const radius = 262;
    const origin = compact ? [width * .56, heightPx * .83] : [width * .70, heightPx * .64];
    const scale = compact ? width / 120 : Math.max(width * .79, heightPx * 1.21) / 171;
    const sa = Math.sin(angle), ca = Math.cos(angle);
    const st = Math.sin(tilt), ct = Math.cos(tilt);
    const targetY = compact ? 1 : 4;
    const targetZ = 11;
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
  function terrainColors(phase) {
    return { shadow: navy, mid: mix(navy, cobalt, .37), glint: mix(mist, violet, .61 - .045*phase), valley: mix(navy, sage, .57 + .045*phase), haze: mix(navy, violet, .53) };
  }
  function sky(phase) {
    const g = paint.createLinearGradient(0, 0, width * .17, heightPx);
    const high = navy;
    const low = mix(navy, cobalt, .14);
    g.addColorStop(0, rgb(high));
    g.addColorStop(.58, rgb(low));
    g.addColorStop(1, rgb(high));
    paint.fillStyle = g;
    paint.fillRect(0,0,width,heightPx);
    const centerX = width * (compact ? .67 : .82);
    const centerY = heightPx * (compact ? .64 : .33);
    const radius = Math.max(width * .63,heightPx * .56);
    const glow = paint.createRadialGradient(centerX,centerY,0,centerX,centerY,radius);
    glow.addColorStop(0, rgba(violet, .41 + .027 * phase));
    glow.addColorStop(.44, rgba(cyan, .16));
    glow.addColorStop(1, rgba(navy,0));
    paint.fillStyle = glow;
    paint.fillRect(0,0,width,heightPx);
  }

  function riverPavilion() {
    const z = 15, x = plan(z,1) + 5;
    const y = height(x,z) + .3;
    const arc = Array.from({ length: 12 }, (_,j) => {
      const t = j/11;
      return [x + lerp(-6.6,6.6,t), y+4+Math.sin(t*Math.PI)*5.7, z];
    });
    for (let j = 1; j < arc.length; j++) {
      const a = arc[j-1], b = arc[j];
      const row = (p, dz) => [p[0],p[1]-.055*Math.abs(dz),p[2]+dz];
      plane([row(a,-8),row(b,-8),row(b,8),row(a,8)], mix(mist,j%2?cyan:sage,.47), 4.41);
      line([row(a,8),row(b,8)], mist, 1.25, 4.45);
      line([row(a,-8),row(b,-8)], mist, .9, 4.45);
      if (j % 2 === 0) line([row(b,-8),row(b,8)], navy, .8, 4.48, .67);
    }
    for (const side of [-1,1]) for (const end of [-1,1]) {
      const p = [x+side*6.6,y+3.6,z+end*7.8];
      line([ground(p[0],p[2]),p], mist, 1.55,4.42);
    }
  }
  riverPavilion();

  function render(phase, selected) {
    const project = projection(phase);
    const cache = new Map();
    function projected(point) {
      if (!cache.has(point)) cache.set(point, project(point));
      return cache.get(point);
    }
    const rendered = [];
    function queue(face, opacity, color) {
      const vertices = face.points.map(projected);
      if (vertices.every(p => p[0] < -3) || vertices.every(p => p[0] > width + 3) ||
          vertices.every(p => p[1] < -3) || vertices.every(p => p[1] > heightPx + 3)) return;
      const depth = vertices.reduce((total,p) => total+p[2],0) / vertices.length;
      rendered.push({ vertices, opacity, color, depth, stroke: face.width, dash: face.dash, land: face.sun !== undefined });
    }
    paint.setTransform(dpr,0,0,dpr,0,0);
    sky(phase);
    const colors = terrainColors(phase);
    for (const face of terrain) {
      const shade = clamp(face.sun * .94 + (face.zest - .5)*.16);
      const rock = mix(colors.mid, colors.glint, Math.max(0, shade - .44) * 1.33);
      const lush = face.lush * (.2 + .072 * phase);
      const groundColor = mix(mix(colors.shadow, rock, .32 + .68 * shade), colors.valley, lush);
      const distance = -face.points[0][2];
      const haze = .49 * clamp((distance + 35)/140);
      const snow = face.altitude > 46 ? (clamp((face.altitude-46)/34) * (.19 + shade * .37)) : 0;
      queue(face,1,mix(mix(groundColor, colors.glint,snow),colors.haze,haze));
    }
    for (const face of mesh) {
      const opacity = face.alpha * smooth((phase - face.time) / .51);
      if (opacity > .002) queue(face, opacity, face.color);
    }
    for (const stroke of strokes) {
      const opacity = stroke.alpha * smooth((phase - stroke.time) / .48);
      if (opacity <= .001) continue;
      // Segmenting long routes gives the ridges a chance to obscure them.
      for (let i = 1; i < stroke.points.length; i++) {
        queue({ ...stroke, points: [stroke.points[i-1],stroke.points[i]] }, opacity, stroke.color);
      }
    }
    rendered.sort((a,b) => a.depth-b.depth);
    for (const item of rendered) {
      const fill = rgba(item.color, item.opacity);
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

    if (phase > 2.54 && phase < 4.33) {
      const opacity = smooth((phase-2.54)/.44) * (1-smooth((phase-3.75)/.58));
      const focus = sites[selected];
      const approach = sampledPath(focus.z-14, focus.z, 19, .75, z =>
        lerp(plan(z, Math.sign(focus.x)),focus.x,smooth((z-focus.z+14)/14)));
      paint.beginPath();
      for (let n = 0; n < approach.length; n++) {
        const [px,py] = project(approach[n]);
        if (n === 0) paint.moveTo(px,py);
        else paint.lineTo(px,py);
      }
      paint.setLineDash([3,3]);
      paint.strokeStyle = rgba(focus.color,opacity*.9);
      paint.lineWidth = 1.6;
      paint.stroke();
      for (let i = 0; i < sites.length; i++) {
        const site = sites[i];
        const point = project(ground(site.x,site.z,4));
        const x = point[0], y = point[1];
        const targetX = compact ? lerp(width * (.2+.3*i), clamp(x,24,width-25),.36) : clamp(x,width*.525,width-25);
        const targetY = clamp(y - (compact ? 18 : 38),heightPx * (compact ? .885 : .24),heightPx*.946);
        const color = site.color;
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
    // Paint directly from the offscreen frame. Ambient light is composited in CSS.
    ctx.drawImage(painting, 0, 0);
  }

  return { render, resize };
}
