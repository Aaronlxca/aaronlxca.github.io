const root = document.documentElement;
const main = document.querySelector('#main');
const chapters = [...main.querySelectorAll(':scope > .chapter')];
const navLinks = [...document.querySelectorAll('.wide-nav a[href^="#"],.small-nav a[href^="#"],.chapter-rail a')];
const menu = document.querySelector('.small-nav');
const motion = document.querySelector('#scene-pause');
const environment = document.querySelector('.environment');
const progress = document.querySelector('#mobile-progress');
const mobileChapter = document.querySelector('.mobile-chapter');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const forcedColors = matchMedia('(forced-colors: active)');
const widePointer = matchMedia('(min-width: 68rem) and (pointer: fine)');

let world;
let anchors = [];
let pendingFrame = 0;
let active = -1;
let phase = NaN;
let lastPaint = 0;
let paused = false;
let method = 0;
let intervention = -1;
let selectedChapter = null;
let cascade = null;
let startupChapter = chapterFor(location.hash);

function ease(t) {
  const bounded = Math.max(0, Math.min(t, 1));
  return bounded * bounded * (3 - 2 * bounded);
}

function requestUpdate() {
  if (!pendingFrame && !document.hidden) pendingFrame = requestAnimationFrame(update);
}

function measure() {
  anchors = chapters.map(chapter => chapter.getBoundingClientRect().top + scrollY);
  phase = NaN;
  requestUpdate();
}

function setActive(index) {
  if (active === index) return;
  chapters[active]?.classList.remove('is-active');
  active = index;
  const chapter = chapters[active];
  mobileChapter.textContent = chapter.id[0].toUpperCase() + chapter.id.slice(1);
  chapter.classList.add('is-active');
  document.body.dataset.ground = chapter.classList.contains('light-ground') ? 'light' : 'dark';
  for (const link of navLinks) {
    if (link.hash === '#' + chapter.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

function update(time) {
  pendingFrame = 0;
  if (cascade) {
    cascade.started ??= time;
    const t = Math.min(1, (time - cascade.started) / cascade.duration);
    const destination = Math.min(root.scrollHeight - root.clientHeight, anchors[cascade.index]);
    // A brief hold near the departing chapter gives way to a softer landing.
    window.scrollTo({ top: cascade.from + (destination - cascade.from) * ease(t), behavior: 'instant' });
    if (t === 1) cascade = null;
  }
  const top = window.scrollY;
  const viewport = document.documentElement.clientHeight;
  let index = 0;
  while (index < anchors.length - 1 && anchors[index + 1] <= top + 2) index++;
  const end = root.scrollHeight - viewport;
  if (top >= end - 2) index = chapters.length - 1;
  const next = anchors[index + 1];
  const distance = next === undefined ? Infinity : next - top;
  const near = distance <= viewport * .32 ? index + 1 : index;
  if (selectedChapter && Math.abs(top - Math.min(end, anchors[chapters.indexOf(selectedChapter)])) <= 3) {
    selectedChapter.querySelector('h1, h2').focus({ preventScroll: true });
    selectedChapter = null;
  }
  setActive(near);
  if (world && widePointer.matches && !paused && !reduced.matches && !forcedColors.matches) {
    for (const [i, chapter] of chapters.entries()) {
      const approach = (anchors[i] - top) / viewport;
      const drift = Math.sign(approach) * ease(Math.abs(approach));
      chapter.style.setProperty('--chapter-offset', (drift * 34).toFixed(1) + 'px');
    }
  }

  const nextPhase = paused || reduced.matches
    ? near
    : index + ease(1 - distance / (viewport * .76));
  if (phase !== nextPhase && (!world || time - lastPaint >= 25 || !Number.isFinite(phase))) {
    phase = nextPhase;
    root.dataset.phase = phase.toFixed(2);
    progress.style.transform = 'scaleX(' + ((phase + 1) / chapters.length) + ')';
    if (!forcedColors.matches) world?.render(phase, intervention, method);
    lastPaint = time;
  }
  if (world && !paused && !reduced.matches && !forcedColors.matches) world.animate(time);
  if (cascade || phase !== nextPhase || (world && !paused && !reduced.matches && !forcedColors.matches)) requestUpdate();
}

function chapterFor(hash) {
  return chapters.find(chapter => '#' + chapter.id === hash);
}
function navigate(chapter, smooth) {
  if (!chapter) return;
  const top = chapter.getBoundingClientRect().top + window.scrollY;
  startupChapter = null;
  selectedChapter = chapter;
  cascade = null;
  if (smooth && world && widePointer.matches && !forcedColors.matches) {
    cascade = {
      index: chapters.indexOf(chapter),
      from: window.scrollY,
      duration: Math.min(960, 570 + Math.abs(top - window.scrollY) / 8)
    };
  } else {
    window.scrollTo({ top, behavior: smooth ? 'smooth' : 'instant' });
  }
  requestUpdate();
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.button !== 0 ||
      event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  const chapter = chapterFor(link.hash);
  if (!chapter) return;

  event.preventDefault();
  menu.open = false;
  const skip = link.classList.contains('skip');
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  navigate(chapter, !skip && !reduced.matches && !paused);
});

addEventListener('popstate', () => {
  const chapter = chapterFor(location.hash) || (!location.hash ? chapters[0] : null);
  if (chapter) requestAnimationFrame(() => navigate(chapter, false));
});
addEventListener('scroll', requestUpdate, { passive: true });
function interruptCascade() {
  cascade = null;
  startupChapter = selectedChapter = null;
}
for (const type of ['wheel', 'touchstart', 'pointerdown']) {
  addEventListener(type, interruptCascade, { passive: true });
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
  if (['PageUp', 'PageDown', 'Home', 'End', 'ArrowUp', 'ArrowDown'].includes(event.key)) interruptCascade();
});

function syncMotion() {
  motion.hidden = !world || reduced.matches || forcedColors.matches;
  motion.textContent = paused ? 'Resume scene' : 'Pause scene';
  root.classList.toggle('scene-paused', paused);
  environment.hidden = !world || forcedColors.matches;
  root.classList.toggle('world-ready', !environment.hidden);
  world?.setAmbient(!paused && !reduced.matches && !forcedColors.matches);
  if (cascade && (paused || reduced.matches || forcedColors.matches)) {
    const chapter = chapters[cascade.index];
    navigate(chapter, false);
  }
  phase = NaN;
  requestUpdate();
}

motion.addEventListener('click', () => {
  paused = !paused;
  syncMotion();
});
reduced.addEventListener('change', syncMotion);
forcedColors.addEventListener('change', syncMotion);
widePointer.addEventListener('change', () => {
  if (cascade && !widePointer.matches) navigate(chapters[cascade.index], false);
});
document.addEventListener('visibilitychange', requestUpdate);
document.querySelectorAll('[name="terrain-step"]').forEach((choice, index) => {
  choice.addEventListener('change', () => {
    if (!choice.checked) return;
    method = index;
    phase = NaN;
    requestUpdate();
  });
});
for (const project of document.querySelectorAll('[data-intervention]')) {
  const details = project.querySelector('details');
  details.addEventListener('toggle', () => {
    const index = Number(project.dataset.intervention);
    if (details.open) intervention = index;
    else if (intervention === index) intervention = -1;
    phase = NaN;
    requestUpdate();
  });
}

function resize() {
  world?.resize();
  measure();
}
addEventListener('resize', resize, { passive: true });
const observer = new ResizeObserver(measure);
for (const chapter of chapters) observer.observe(chapter);
document.querySelector('#year').textContent = new Date().getFullYear();
measure();

// The foreground works directly from HTML. Graphics are an optional module.
requestAnimationFrame(async () => {
  try {
    const { makeWorld } = await import('./world.js');
    world = makeWorld(environment.querySelector('#world'), environment.querySelector('#world-light'));
    if (world) document.querySelector('.world-caveat').hidden = false;
  } catch (error) {
    console.warn("Environmental graphics unavailable.", error);
  } finally {
    syncMotion();
    resize();
    if (startupChapter) {
      await document.fonts.ready;
      if (startupChapter) {
        startupChapter.scrollIntoView({ block: 'start', behavior: 'instant' });
        startupChapter = null;
        requestUpdate();
      }
    }
  }
});
