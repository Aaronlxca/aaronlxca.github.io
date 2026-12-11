const { test, expect } = require("@playwright/test");
const fs = require("node:fs/promises");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const local = name => path.join(__dirname, name);
const probe = pathToFileURL(local("probe.html")).href;

test("bake the three identical vector views, then check shared rendering and still paths", async ({ page, browser }) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(`${probe}?vector&nogl`);
  const defs = await page.locator("#fixture defs").evaluate(node => node.outerHTML);
  await page.setViewportSize({ width: 480, height: 216 });
  const exports = [
    ["plate-0", "plate-0"], ["plate-1", "plate-1"], ["plate-2", "plate-2"],
    ["base-sky", "sky"], ["base-bank", "bank"]
  ];
  for (const [file, layer] of exports) {
    await page.setContent(`<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="480" height="216" viewBox="0 0 480 216">${defs}<use href="#${layer}"/></svg>`);
    await page.screenshot({ path: local(`${file}.png`), omitBackground: true, clip: { x: 0, y: 0, width: 480, height: 216 } });
  }
  await page.setViewportSize({ width: 1152, height: 900 });
  await page.goto(probe);
  await expect(page.locator("#b")).toHaveAttribute("data-plate", "raster");
  await expect(page.locator("#progress")).toHaveValue("0");
  // Keyboard samples remain reversible; anchor points are identical within each renderer.
  const rgba = async (id, points) => {
    const png = await page.locator(`#${id}`).screenshot();
    return page.evaluate(async ({ png, points }) => {
      const img = new Image();
      img.src = `data:image/png;base64,${png}`;
      await img.decode();
      const c = document.createElement("canvas");
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const ctx = c.getContext("2d");
      ctx.drawImage(img, 0, 0);
      return points.map(([x, y]) => Array.from(ctx.getImageData(Math.floor(x * c.width / 480), Math.floor(y * c.height / 216), 1, 1).data));
    }, { png: png.toString("base64"), points });
  };
  const ids = ["a", "b", "c", "d"];
  const key = page.locator("#progress");
  const samples = [[192, 136], [136, 58], [282, 74]];
  const statuses = () => page.locator("#c-status,#d-status").allTextContents();
  // Let SVG textures decode; a renderer may legitimately be unavailable on this host.
  await expect.poll(async () => (await statuses()).every(status => status.includes("active")), { timeout: 2200 }).toBe(true).catch(() => {});
  const rendererStatus = await statuses();
  if (rendererStatus[1].includes("active")) await expect(page.locator("#d")).toHaveAttribute("data-base", "raster");
  const snapshots = async () => {
    const out = [];
    for (const id of ids) out.push(await rgba(id, samples));
    return out;
  };
  const start = await snapshots();
  await page.locator(".grid").screenshot({ path: local("desktop-resources.png") });
  await key.fill("50");
  await expect(key).toHaveValue("50");
  const middle = await snapshots();
  await page.locator(".grid").screenshot({ path: local("desktop-midpoint.png") });
  await key.press("End");
  await expect(key).toHaveValue("100");
  const end = await snapshots();
  await page.locator(".grid").screenshot({ path: local("desktop-contact.png") });
  await key.press("Home");
  await expect(key).toHaveValue("0");
  expect(await snapshots()).toEqual(start);
  for (let i = 0; i < ids.length; i++) {
    expect(end[i].slice(0, 2)).toEqual(start[i].slice(0, 2));
    expect(middle[i].slice(0, 2)).toEqual(start[i].slice(0, 2));
    expect(middle[i][2][0]).toBeGreaterThan(start[i][2][0]);
    expect(middle[i][2][0]).toBeLessThan(end[i][2][0]);
    expect(end[i][2]).not.toEqual(start[i][2]);
  }
  await key.press("ArrowRight");
  await expect(key).toHaveValue("1");
  await key.press("ArrowLeft");
  await expect(key).toHaveValue("0");
  await page.locator("#contact").click();
  await expect.poll(async () => Number(await key.inputValue())).toBeGreaterThan(0);
  await page.locator("#resources").click();
  await expect(key).toHaveValue("0");
  const pausedStart = await snapshots();
  expect(pausedStart).toEqual(start);
  await page.locator("#contact").click();
  await page.locator("#pause").press("Space");
  await expect(key).toHaveValue("100");
  await expect(key).toBeDisabled();
  await expect(page.locator("#pause")).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#c canvas")).toBeHidden();
  await expect(page.locator("#d canvas")).toBeHidden();
  await page.locator("#resources").click();
  await expect(key).toHaveValue("0");

  const phone = await browser.newPage({ viewport: { width: 320, height: 700 }, isMobile: true, hasTouch: true,
    deviceScaleFactor: 3, reducedMotion: "reduce" });
  await phone.goto(`${probe}?nogl`);
  await expect(phone.locator("#progress")).toBeDisabled();
  await phone.locator("#contact").click();
  await expect(phone.locator("#progress")).toHaveValue("100");
  expect(await phone.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await expect(phone.locator("#c svg")).toBeVisible();
  await expect(phone.locator("#d svg").first()).toBeVisible();
  await phone.locator(".grid").screenshot({ path: local("mobile-contact.png"), scale: "css" });
  await phone.emulateMedia({ forcedColors: "active" });
  await expect(phone.locator("#a")).toBeHidden();
  await expect(phone.getByRole("heading", { name: "The same horizon" })).toBeVisible();
  await phone.close();

  const contextLoss = rendererStatus[0].includes("active") && await page.locator("#c canvas").evaluate(canvas => {
    const ext = canvas.getContext("webgl")?.getExtension("WEBGL_lose_context");
    ext?.loseContext();
    return !!ext;
  });
  if (contextLoss) {
    await expect(page.locator("#c-status")).toHaveText("Registered still.");
    await page.locator("#contact").click();
    await expect(page.locator("#c svg use")).toHaveAttribute("href", "#plate-2");
  }
  await page.goto(`${probe}?nogl`);
  await page.locator("#progress").press("End");
  await expect(page.locator("#c canvas")).toBeHidden();
  await expect(page.locator("#c svg use")).toHaveAttribute("href", "#plate-2");
  await expect(page.locator("#d .band")).toBeHidden();

  const noScript = await browser.newPage({ javaScriptEnabled: false });
  await noScript.goto(probe);
  await expect(noScript.locator("#controls")).toBeHidden();
  await expect(noScript.locator("#b svg use")).toHaveAttribute("href", "#plate-0");
  await noScript.close();
  expect(errors).toEqual([]);

  const measurements = {};
  for (const name of ["probe.html", "probe.js", ...exports.map(([file]) => `${file}.png`)]) {
    measurements[name] = (await fs.stat(local(name))).size;
  }
  console.log(JSON.stringify({ browser: browser.version(), rendererStatus, contextLoss, bytesOnDisk: measurements, start, middle, end }));
});
