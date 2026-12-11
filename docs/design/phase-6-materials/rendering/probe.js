/* Local, disposable fixture. No production imports or continuous rendering loop. */
(() => {
  const $ = id => document.getElementById(id);
  const W = 480, H = 216, bandY = 42, bandH = 81;
  const ns = "http://www.w3.org/2000/svg";
  const frames = ["a", "b", "c", "d"].map($);
  const still = frames.map(frame => frame.querySelector("svg"));
  const controls = $("controls"), slider = $("progress"), pause = $("pause");
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  const forced = matchMedia("(forced-colors: active)");
  const params = new URLSearchParams(location.search);
  const gpuAllowed = !params.has("nogl");
  const clamp = p => Math.max(0, Math.min(1, p));
  const index = p => Math.round(p * 2);
  const stillsOnly = () => !motion.matches || forced.matches || paused || document.hidden;
  const cityOpacity = p => p;
  const veilOpacity = p => .68 - .56 * p;
  const veilShift = p => 8 * p;
  let paused = false, current = 0, destination = 0, raf = 0;
  let glC, glD;

  function layer(frame, name) {
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const use = document.createElementNS(ns, "use");
    use.setAttribute("href", `#${name}`);
    svg.append(use);
    frame.append(svg);
    return svg;
  }
  const a = ["sky", "city", "bank", "veil"].map(name => layer(frames[0], name));
  const d = ["sky", "city", "bank"].map(name => layer(frames[3], name));
  const base = [];
  if (!params.has("vector")) {
    for (const [i, name] of [[0, "sky"], [2, "bank"]]) {
      const image = document.createElement("img");
      image.alt = "";
      image.hidden = true;
      d[i].after(image);
      image.addEventListener("load", () => paint(current), { once: true });
      image.src = `base-${name}.png`;
      base[i] = image;
    }
  }

  function rawCanvas(frame, height, cssClass) {
    const node = document.createElement("canvas");
    node.width = W;
    node.height = height;
    node.className = cssClass;
    frame.append(node);
    return node;
  }
  const canvasC = rawCanvas(frames[2], H, "rt");
  const canvasD = rawCanvas(frames[3], bandH, "rt band");
  // Read-only comparison lookups; screenshots can exercise the vector source even if PNGs exist.
  const plates = [];
  if (!params.has("vector")) {
    for (let i = 0; i < 3; i++) {
      const image = document.createElement("img");
      image.alt = "";
      image.hidden = true;
      frames[1].append(image);
      image.addEventListener("load", () => paint(current), { once: true });
      image.src = `plate-${i}.png`;
      plates.push(image);
    }
  }

  const defs = $("fixture").querySelector("defs").outerHTML;
  function textureSource(name, y, height) {
    const image = new Image();
    return new Promise((resolve, reject) => {
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = `data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns="${ns}" width="${W}" height="${height}" viewBox="0 ${y} ${W} ${height}">${defs}<use href="#${name}"/></svg>`
      )}`;
    });
  }

  function pipeline(node) {
    const gl = node.getContext("webgl", { alpha: true, premultipliedAlpha: true, depth: false, antialias: false });
    if (!gl) throw new Error("No WebGL context");
    function shader(type, source) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
      return sh;
    }
    const vert = shader(gl.VERTEX_SHADER, `
      attribute vec2 uv;
      uniform float move;
      varying vec2 tex;
      void main() {
        tex = uv;
        gl_Position = vec4(uv.x * 2.0 - 1.0 + move, 1.0 - uv.y * 2.0, 0.0, 1.0);
      }`);
    const frag = shader(gl.FRAGMENT_SHADER, `
      precision mediump float;
      varying vec2 tex;
      uniform sampler2D picture;
      uniform float opacity;
      void main() { gl_FragColor = texture2D(picture, tex) * opacity; }`);
    const program = gl.createProgram();
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.deleteShader(vert);
    gl.deleteShader(frag);
    const vertices = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    const uv = gl.getAttribLocation(program, "uv");
    gl.enableVertexAttribArray(uv);
    gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 0, 0);
    const move = gl.getUniformLocation(program, "move");
    const opacity = gl.getUniformLocation(program, "opacity");
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    return {
      upload(image) {
        const texture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
        if (gl.getError() !== gl.NO_ERROR) throw new Error("Texture upload failed");
        return texture;
      },
      draw(items) {
        gl.clear(gl.COLOR_BUFFER_BIT);
        for (const [texture, alpha, x = 0] of items) {
          if (alpha <= 0) continue;
          gl.bindTexture(gl.TEXTURE_2D, texture);
          gl.uniform1f(opacity, alpha);
          gl.uniform1f(move, 2 * x / W);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        }
      }
    };
  }

  function selectPlate(svg, sample) {
    svg.firstElementChild.setAttribute("href", `#plate-${sample}`);
  }

  const hide = (node, value) => node.toggleAttribute("hidden", value);

  function paint(p) {
    current = clamp(p);
    const staticMode = stillsOnly();
    const sample = index(current);
    const percent = Math.round(current * 100);
    $("value").textContent = `${percent}%`;
    slider.value = percent;
    slider.setAttribute("aria-valuetext", percent === 0 ? "Resources" : percent === 100 ? "Contact" : `${percent}% toward Contact`);
    for (const view of still) selectPlate(view, sample);
    const rasterReady = plates[sample]?.complete && plates[sample].naturalWidth > 0;
    frames[1].dataset.plate = rasterReady ? "raster" : "vector";
    hide(still[1], !!rasterReady);
    plates.forEach((image, i) => { image.hidden = !rasterReady || i !== sample; });

    hide(still[0], !staticMode);
    for (const node of a) hide(node, staticMode);
    a[1].style.opacity = cityOpacity(current);
    a[3].style.opacity = veilOpacity(current);
    a[3].style.transform = `translateX(${veilShift(current) / W * 100}%)`;

    const useC = !!glC && !staticMode, useD = !!glD && !staticMode;
    hide(still[2], useC);
    canvasC.hidden = !useC;
    hide(still[3], useD);
    for (const node of d) hide(node, !useD);
    let bakedBase = 0;
    base.forEach((image, i) => {
      const ready = useD && image.complete && image.naturalWidth > 0;
      image.hidden = !ready;
      hide(d[i], !useD || ready);
      if (ready) bakedBase++;
    });
    frames[3].dataset.base = bakedBase === 2 ? "raster" : "vector";
    canvasD.hidden = !useD;
    if (useC) {
      const { gpu, textures: [sky, city, bank, veil] } = glC;
      gpu.draw([[sky, 1], [city, cityOpacity(current)], [bank, 1], [veil, veilOpacity(current), veilShift(current)]]);
    }
    if (useD) {
      d[1].style.opacity = cityOpacity(current);
      glD.gpu.draw([[glD.textures[0], veilOpacity(current), veilShift(current)]]);
    }
    $("c-status").textContent = useC ? "WebGL active on input." : "Registered still.";
    $("d-status").textContent = useD ? "Live 480 × 81 veil active on input." : "Registered still.";
  }

  async function enableGPU() {
    if (!gpuAllowed || stillsOnly() || glC || glD || enabling) return;
    enabling = true;
    const generation = ++gpuGeneration;
    const attempts = [
      [canvasC, ["sky", "city", "bank", "veil"], 0, H],
      [canvasD, ["veil"], bandY, bandH]
    ].map(async ([canvas, names, y, height]) => {
      try {
        const images = await Promise.all(names.map(name => textureSource(name, y, height)));
        if (generation !== gpuGeneration || stillsOnly()) return null;
        const gpu = pipeline(canvas);
        return { gpu, textures: images.map(image => gpu.upload(image)) };
      } catch {
        return null;
      }
    });
    const result = await Promise.all(attempts);
    if (generation === gpuGeneration) [glC, glD] = result;
    enabling = false;
    paint(current);
  }
  let enabling = false, gpuGeneration = 0;
  [canvasC, canvasD].forEach((canvas, i) => {
    canvas.addEventListener("webglcontextlost", () => {
      gpuGeneration++;
      if (i === 0) glC = null;
      else glD = null;
      // This disposable fixture stays on its registered still after a loss; no silent retry.
      paint(current);
    });
  });

  function cancel() {
    cancelAnimationFrame(raf);
    raf = 0;
  }
  function go(target) {
    cancel();
    destination = target;
    const from = current;
    if (stillsOnly() || from === target) return paint(target);
    const begin = performance.now();
    const duration = 600 * Math.abs(from - target);
    const tick = now => {
      const t = clamp((now - begin) / duration);
      paint(from + (target - from) * (t * t * (3 - 2 * t)));
      raf = t < 1 ? requestAnimationFrame(tick) : 0;
    };
    raf = requestAnimationFrame(tick);
  }
  function syncPreference() {
    if (stillsOnly()) {
      cancel();
      paint(destination);
    } else {
      paint(current);
      void enableGPU();
    }
    slider.disabled = stillsOnly();
  }
  $("resources").addEventListener("click", () => go(0));
  $("contact").addEventListener("click", () => go(1));
  slider.addEventListener("input", () => {
    cancel();
    const next = Number(slider.value) / 100;
    destination = next < .5 ? 0 : 1;
    paint(stillsOnly() ? destination : next);
  });
  pause.addEventListener("click", () => {
    paused = !paused;
    pause.setAttribute("aria-pressed", String(paused));
    syncPreference();
  });
  motion.addEventListener("change", syncPreference);
  forced.addEventListener("change", syncPreference);
  document.addEventListener("visibilitychange", syncPreference);
  controls.hidden = false;
  syncPreference();
})();
