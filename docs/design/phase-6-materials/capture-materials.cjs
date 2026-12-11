const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const repository = path.resolve(__dirname, '../../..');
const study = pathToFileURL(path.join(__dirname, '../phase-5-type-color/refined-b.html'));
const evidence = path.join(__dirname, 'evidence');
const chapterIds = ['home', 'experience', 'projects'];
const options = [
  ['', 'Phase 5 · approved baseline'],
  ['open', 'A · open atmospheric ground'],
  ['tinted', 'B · localized reading tint']
];

async function sampleContrast(page, locator) {
  const box = await locator.boundingBox();
  const height = Math.min(box.height, page.viewportSize().height - box.y);
  if (height < 1) return null;
  const { foreground, visibility } = await locator.evaluate(element => {
    const surface = element.closest('h1') || element;
    const before = surface.style.visibility;
    const foreground = getComputedStyle(element).color;
    surface.style.visibility = 'hidden';
    return { visibility: before, foreground };
  });
  let image;
  try {
    image = await page.screenshot({ clip: { ...box, height }, type: 'png' });
  } finally {
    await locator.evaluate((element, value) => {
      const surface = element.closest('h1') || element;
      surface.style.visibility = value;
    }, visibility);
  }
  return page.evaluate(async ({ url, foreground }) => {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    const context = canvas.getContext('2d');
    context.drawImage(image, 0, 0);
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
    function luminance(red, green, blue) {
      const linear = value => value < 10.315 ? value / 3294.6 : ((value / 255 + 0.055) / 1.055) ** 2.4;
      return 0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue);
    }
    const ink = luminance(...foreground.match(/\d+/g).map(Number));
    let minimum = Infinity;
    for (let i = 0; i < pixels.length; i += 4) {
      const ground = luminance(pixels[i], pixels[i + 1], pixels[i + 2]);
      minimum = Math.min(minimum, (Math.max(ink, ground) + 0.05) / (Math.min(ink, ground) + 0.05));
    }
    return Number(minimum.toFixed(2));
  }, { url: `data:image/png;base64,${image.toString('base64')}`, foreground });
}

async function capture(page, chapter, treatment, css, definitions) {
  // A unique query forces a new document rather than retaining the previous
  // capture's injected stylesheet on a same-document fragment change.
  await page.goto(`${study.href}?capture=${chapter}-${treatment || 'baseline'}#${chapter}`);
  await page.evaluate(() => document.fonts.ready);
  if (treatment) {
    const stage = { home: 's1', experience: 's3', projects: 's4' }[chapter];
    const crop = chapter === 'home' ? '140 0 740 324' : '375 48 505 260';
    const source = sceneSource(definitions, stage, crop);
    await page.addStyleTag({ content: `:root{--study-scene:url("${source}");}\n${css}` });
    await page.locator('body').evaluate((body, theme) => { body.dataset.material = theme; }, treatment);
  }
  const heading = page.locator(`#${chapter}-heading`);
  return {
    box: await heading.boundingBox(),
    image: await page.screenshot({ type: 'jpeg', quality: 86 })
  };
}

async function sheet(page, file, width, studies) {
  await page.setViewportSize({ width: width * studies.length + 32 + (studies.length - 1) * 12, height: 800 });
  const figures = studies.map(({ label, image }) =>
    `<figure><figcaption>${label}</figcaption><img width="${width}" alt="" src="data:image/jpeg;base64,${image.toString('base64')}"></figure>`
  ).join('');
  await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8"><title>Phase 6 material studies</title>
    <style>body{margin:0;background:#10264f;color:#f7f4ef;font:600 18px system-ui}
    main{display:flex;gap:12px;padding:16px}figure{margin:0}figcaption{padding:0 0 9px}
    img{display:block;height:auto}</style><main>${figures}</main></html>`);
  await page.locator('main').screenshot({ path: path.join(evidence, file), type: 'jpeg', quality: 89 });
}

function sceneSource(definitions, state, crop) {
  const frame = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${crop}">${definitions}<use href="#${state}"/></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(frame).toString('base64')}`;
}

async function contactStudy(page, city, definitions) {
  await page.goto(`${study.href}?capture=contact-${city}#contact`);
  await page.evaluate(() => document.fonts.ready);
  const crop = page.viewportSize().width < 672 ? '477 41 403 245' : '365 36 515 240';
  const source = sceneSource(definitions, city, crop);
  await page.addStyleTag({ content: `body[data-study] #contact .city {
    background: #171e3a url("${source}") ${page.viewportSize().width < 672 ? '13%' : 'center'} 67% / cover no-repeat;
    color: transparent;
  }` });
  return page.screenshot({ type: 'jpeg', quality: 86 });
}

async function run() {
  const grain = await fs.readFile(path.join(repository, 'assets/mineral-grain.webp'));
  const css = `:root{--study-grain:url("data:image/webp;base64,${grain.toString('base64')}");}
    ${await fs.readFile(path.join(__dirname, 'material-probes.css'), 'utf8')}`;
  const landscape = await fs.readFile(path.join(__dirname, 'art/cumulative.svg'), 'utf8');
  const definitions = landscape.match(/<defs>[\s\S]+?<\/defs>/)[0];
  await fs.mkdir(evidence, { recursive: true });
  const browser = await chromium.launch();
  try {
    const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
    const board = await browser.newPage();
    const mobileStudies = [];
    const contrast = {};
    for (const id of chapterIds) {
      const desktopStudies = [];
      for (const [treatment, label] of options) {
        const result = await capture(desktop, id, treatment, css, definitions);
        if (desktopStudies.length) assert.deepEqual(result.box, desktopStudies[0].box, `${id} heading moved`);
        desktopStudies.push({ ...result, label });
        if (treatment) {
          contrast[`${id} desktop ${treatment}`] = [
            await sampleContrast(desktop, desktop.locator(id === 'home' ? '#home-heading span' : `#${id}-heading`)),
            await sampleContrast(desktop, desktop.locator(`#${id} .lead`).first())
          ];
        }
      }
      await sheet(board, `${id}-materials.jpg`, 818, desktopStudies);
      const result = await capture(mobile, id, 'open', css, definitions);
      mobileStudies.push({ ...result, label: `${id[0].toUpperCase() + id.slice(1)} · open treatment` });
      contrast[`${id} mobile open`] = [
        await sampleContrast(mobile, mobile.locator(id === 'home' ? '#home-heading span' : `#${id}-heading`)),
        await sampleContrast(mobile, mobile.locator(`#${id} .lead`).first())
      ];
    }
    await sheet(board, 'mobile-materials.jpg', 390, mobileStudies);
    await sheet(board, 'contact-compositions.jpg', 818, [
      { label: 'A · terraced riverfront', image: await contactStudy(desktop, 's6a', definitions) },
      { label: 'B · civic canopies', image: await contactStudy(desktop, 's6b', definitions) }
    ]);
    await sheet(board, 'contact-mobile.jpg', 390, [
      { label: 'A · terraced riverfront', image: await contactStudy(mobile, 's6a', definitions) },
      { label: 'B · civic canopies', image: await contactStudy(mobile, 's6b', definitions) }
    ]);
    for (const source of ['art/master-valley.svg', 'art/cumulative.svg', 'about-studies.svg']) {
      await board.setViewportSize({ width: 1800, height: 1200 });
      await board.goto(pathToFileURL(path.join(__dirname, source)).href);
      await board.locator('svg').first().screenshot({
        path: path.join(evidence, `${path.basename(source, '.svg')}.jpg`), type: 'jpeg', quality: 91
      });
    }
    console.log('Captured three desktop chapter comparisons and one mobile sheet; desktop heading geometry matched the baseline.');
    console.log('Minimum sampled heading/lead contrast:', contrast);
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
