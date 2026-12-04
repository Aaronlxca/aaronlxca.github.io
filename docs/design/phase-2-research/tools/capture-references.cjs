/*
 * Phase 2 research evidence capture (disposable research tooling — not production code).
 * Captures rendered screenshots of the seven approved design references:
 * desktop (1440x900) and mobile (390x844) first viewports for all sites, plus
 * load filmstrips and scroll frames for the four motion-emphasis references.
 * Output: docs/design/phase-2-research/screenshots/<slug>/<viewport>/*.jpg
 * Failures are recorded per site as ERROR.txt — never silently skipped.
 */
const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, '..', 'screenshots');
const SITES = [
  { slug: 'dcvc', url: 'https://www.dcvc.com/' },
  { slug: 'chemistry', url: 'https://www.chemistry.vc/', motion: true },
  { slug: 'stripe', url: 'https://stripe.com/', motion: true },
  { slug: 'circle', url: 'https://www.circle.com/' },
  { slug: 'new-ventures', url: 'https://nvgroup.org/', motion: true },
  { slug: 'microdose-studio', url: 'https://microdose.studio/' },
  { slug: 'alethia', url: 'https://www.alethia.earth/', motion: true },
];
const VIEWPORTS = [
  ['desktop', { width: 1440, height: 900 }],
  ['mobile', { width: 390, height: 844 }],
];
const JPEG = { type: 'jpeg', quality: 70 };

async function settle(page) {
  await page.waitForTimeout(3000);
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const results = [];
  for (const site of SITES) {
    for (const [vpName, viewport] of VIEWPORTS) {
      const dir = path.join(OUT, site.slug, vpName);
      fs.mkdirSync(dir, { recursive: true });
      const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      const log = (msg) => { const line = `${new Date().toISOString()} ${msg}`; console.log(`${site.slug}/${vpName}: ${msg}`); fs.appendFileSync(path.join(OUT, site.slug, 'capture.log'), line + '\n'); };
      try {
        try {
          await page.goto(site.url, { waitUntil: 'networkidle', timeout: 45000 });
        } catch {
          await page.goto(site.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
        }
        await settle(page);
        await page.screenshot({ path: path.join(dir, 'first-viewport.jpg'), ...JPEG });
        log('first-viewport captured');
        if (site.motion && vpName === 'desktop') {
          for (let i = 0; i < 6; i++) {
            await page.screenshot({ path: path.join(dir, `load-frame-${i}.jpg`), ...JPEG });
            await page.waitForTimeout(400);
          }
          log('load filmstrip captured');
          for (let i = 0; i < 4; i++) {
            await page.mouse.wheel(0, 600);
            await page.waitForTimeout(500);
            await page.screenshot({ path: path.join(dir, `scroll-frame-${i}.jpg`), ...JPEG });
          }
          log('scroll frames captured');
        }
        results.push(`${site.slug}/${vpName}: OK`);
      } catch (e) {
        fs.writeFileSync(path.join(dir, 'ERROR.txt'), String(e && e.message ? e.message : e));
        results.push(`${site.slug}/${vpName}: FAILED — ${String(e && e.message ? e.message : e).slice(0, 120)}`);
        log(`FAILED — ${String(e && e.message ? e.message : e).slice(0, 200)}`);
      }
      await ctx.close();
    }
  }
  await browser.close();
  fs.writeFileSync(path.join(OUT, 'capture-results.txt'), results.join('\n') + '\n');
  console.log('CAPTURE COMPLETE\n' + results.join('\n'));
})().catch((e) => { console.error('FATAL', e); process.exit(1); });
