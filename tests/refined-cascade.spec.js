const { test, expect } = require('@playwright/test');

const board = '/docs/design/phase-5-type-color/refined-b.html';

test.beforeEach(async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Desktop cascade uses a fine pointer');
  await page.goto(`${board}#home`);
  await page.evaluate(() => document.fonts.ready);
});

async function active(page, id) {
  await expect(page.locator('.chapter[data-active]')).toHaveAttribute('id', id);
  await expect(page.locator('.desktop-nav [aria-current="location"]')).toHaveAttribute('data-chapter', id);
  await expect(page).toHaveURL(new RegExp(`#${id}$`));
  await expect(page.locator('.cascade .chapter:visible')).toHaveCount(1);
}

async function edge(page, bottom = false) {
  return page.evaluate(bottom => {
    window.scrollTo(0, bottom ? document.scrollingElement.scrollHeight : 0);
    return window.scrollY;
  }, bottom);
}

// Inject an entire burst within one browser task to control ordering and cancelability.
// These events do not perform native scrolling; use mouse.wheel for that separately.
function burst(page, samples) {
  return page.evaluate(samples => samples.map(sample => {
    const target = sample.target
      ? document.querySelector(sample.target)
      : document.querySelector('.chapter[data-active] .shell');
    const event = new WheelEvent('wheel', {
      bubbles: true, cancelable: sample.cancelable ?? true,
      deltaY: sample.y, deltaX: sample.x ?? 0, deltaMode: sample.mode ?? 0
    });
    target.dispatchEvent(event);
    return [document.querySelector('.chapter[data-active]').id, event.defaultPrevented];
  }), samples);
}

test('slow wheel, repeated input and immediate reversal retain the new reading anchor', async ({ page }) => {
  await edge(page, true);
  expect(await burst(page, [{ y: 3, mode: 1 }, { y: 120 }, { y: 70 }, { y: 20 }])).toEqual(
    Array(4).fill(['about', true])
  );
  await active(page, 'about');
  expect(await burst(page, [{ y: -110 }, { y: 4 }, { y: -30 }, { y: 100 }])).toEqual(
    [['home', true], ['home', true], ['home', true], ['about', true]]
  );
  await active(page, 'about');
  expect(await page.evaluate(() => scrollY)).toBe(0);
});

test('spaced mouse-wheel steps turn once apiece and allow native reading in either direction', async ({ page }) => {
  await edge(page, true);
  await page.mouse.move(65, 570);
  await page.mouse.wheel(0, 120);
  await active(page, 'about');
  await page.waitForTimeout(270);
  await page.mouse.wheel(0, 120);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
  await active(page, 'about');
  await page.waitForTimeout(270);
  await page.mouse.wheel(0, -120);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await active(page, 'about');
  await page.waitForTimeout(270);
  await page.mouse.wheel(0, -120);
  await active(page, 'home');
});

test('a non-cancelable sample does not poison intent or release a committed tail', async ({ page }) => {
  await edge(page, true);
  expect(await burst(page, [{ y: 20 }, { y: 12, cancelable: false }, { y: 32 }, { y: 8, cancelable: false }, { y: 10 }])).toEqual(
    [['home', true], ['home', false], ['about', true], ['about', false], ['about', true]]
  );
  await active(page, 'about');
});

test('direct menu selection wins over the in-flight directional tail and history restores the chapter', async ({ page }) => {
  await edge(page, true);
  const observed = await page.evaluate(() => {
    function wheel(y) {
      document.querySelector('.chapter[data-active] .shell').dispatchEvent(
        new WheelEvent('wheel', { bubbles: true, cancelable: true, deltaY: y })
      );
    }
    wheel(120);
    wheel(-24);
    document.querySelector('.desktop-nav [data-chapter=contact]').click();
    wheel(-30);
    wheel(-30);
    return location.hash;
  });
  expect(observed).toBe('#contact');
  await active(page, 'contact');
  await page.goBack();
  await active(page, 'about');
  await page.goForward();
  await active(page, 'contact');
});

test('long chapter keeps native wheel reading, then turns at the edge on fresh input', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('.desktop-nav [data-chapter=projects]').click();
  await active(page, 'projects');
  await page.mouse.move(65, 570);
  const limit = await page.evaluate(() => document.scrollingElement.scrollHeight - innerHeight);
  expect(limit).toBeGreaterThan(100);
  await page.mouse.wheel(0, limit + 100);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThanOrEqual(limit - 2);
  await page.mouse.wheel(0, 120);
  await active(page, 'projects');
  // The detector's existing gesture boundary is idle input, not animation completion.
  await page.waitForTimeout(270);
  await page.mouse.wheel(0, 120);
  await active(page, 'resources');
  await page.goBack();
  await active(page, 'projects');
  expect(await page.evaluate(() => scrollY)).toBeGreaterThanOrEqual(limit - 2);
});

test('About through Projects: passive Experience detail does not block a fresh edge gesture', async ({ page }) => {
  await page.locator('.desktop-nav [data-chapter=about]').click();
  await edge(page, true);
  await page.mouse.move(65, 570);
  await page.mouse.wheel(0, 120);
  await active(page, 'experience');
  const bottom = await edge(page, true);
  expect(bottom).toBeGreaterThan(0);
  const detail = await page.locator('#role-current').boundingBox();
  const x = detail.x + 16;
  const y = Math.min(detail.y + detail.height - 16, 880);
  expect(await page.evaluate(({ x, y }) =>
    !!document.elementFromPoint(x, y)?.closest('#role-current'), { x, y })).toBe(true);
  await page.mouse.move(x, y);
  await page.waitForTimeout(270);
  await page.mouse.wheel(0, 120);
  await active(page, 'projects');
});

test('expanded project text and chapter links do not create vertical wheel dead zones', async ({ page }) => {
  await page.locator('.desktop-nav [data-chapter=projects]').click();
  const disclosure = page.locator('#all-work');
  await disclosure.locator('summary').click();
  await expect(disclosure).toHaveJSProperty('open', true);
  await edge(page, true);
  expect(await burst(page, [{ y: 120, target: '#all-work p' }])).toEqual([['resources', true]]);
  await active(page, 'resources');
  await edge(page, true);
  await page.waitForTimeout(270);
  expect(await burst(page, [{ y: 120, target: '#resources .chapter-footer a' }])).toEqual([['contact', true]]);
  await active(page, 'contact');
});

test('carousel and its departing wheel burst do not advance the chapter', async ({ page }) => {
  await page.locator('.desktop-nav [data-chapter=resources]').click();
  await edge(page, true);
  expect(await burst(page, [{ x: 150, y: 10, target: '#resource-track' }, { y: 120 }, { y: 60 }])).toEqual(
    Array(3).fill(['resources', false])
  );
  await page.locator('#resource-track').press('End');
  expect(await page.locator('#resource-track').evaluate(track => track.scrollLeft)).toBeGreaterThan(0);
  await active(page, 'resources');
  await page.locator('.desktop-nav [data-chapter=projects]').click();
  await edge(page, true);
  await page.waitForTimeout(270);
  expect(await burst(page, [{ y: 120 }, { x: 150, target: '#resource-track', y: 0 }, { y: -120 }])).toEqual(
    [['resources', true], ['resources', false], ['resources', false]]
  );
});

test('real Chromium wheel steps preserve the opening through a simulated momentum burst', async ({ page }) => {
  await page.locator('.desktop-nav [data-chapter=resources]').click();
  await edge(page);
  await page.mouse.move(65, 570);
  for (const delta of [-9, -12, -14, -16, -12, 4, -8, 3]) {
    await page.mouse.wheel(0, delta);
  }
  await active(page, 'projects');
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await page.mouse.wheel(0, 110);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
  await active(page, 'projects'); // Forward intent reads the tall chapter from its opening.
});

test('leaving and re-entering cascade mode synchronizes the visible chapter and fragment', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 650 });
  await expect(page.locator('.chapter:visible')).toHaveCount(6);
  await page.locator('#projects').evaluate(chapter => chapter.scrollIntoView());
  await expect(page.locator('[data-active]')).toHaveAttribute('id', 'projects');
  await page.setViewportSize({ width: 1440, height: 900 });
  await active(page, 'projects');
  await page.evaluate(() => { location.hash = '#about'; });
  await active(page, 'about');
  await page.goBack();
  await active(page, 'projects');
});
