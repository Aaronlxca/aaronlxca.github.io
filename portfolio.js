import { makeWorld } from './world.js';

const root = document.documentElement;
const main = document.querySelector('main');
const chapters = [...main.querySelectorAll(':scope > .chapter')];
const chapterStates = [
  'Mountain headwaters', 'Terrain and watershed', 'Routes and foundations',
  'Project intervention sites', 'Knowledge and energy networks', 'Solarpunk river district'
];
const header = document.querySelector('.site-header');
const navLinks = [...header.querySelectorAll('nav a[href^="#"]')];
const menu = header.querySelector('.small-nav');
const motion = document.querySelector('#motion');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const forcedColors = matchMedia('(forced-colors: active)');
const canvas = document.querySelector('#world');
const legend = document.querySelector('#world-stage');
const sites = document.querySelector('.sites');
const tabs = [...sites.querySelectorAll('a')];
const panels = tabs.map(tab => document.getElementById(tab.hash.slice(1)));

let world;
let anchors;
let selected = 0;
let active = -1;
let phase = NaN;
let pendingFrame = 0;
let paused = false;

function ease(t) {
  const bounded = Math.max(0, Math.min(t, 1));
  return bounded * bounded * (3 - 2 * bounded);
}

function update() {
  pendingFrame = 0;
  const top = window.scrollY;
  const viewport = document.documentElement.clientHeight;
  let index = 0;
  while (index < anchors.length - 1 && anchors[index + 1] <= top + 1) index++;
  const next = anchors[index + 1];

  const current = next === undefined || paused || reduced.matches
    ? index
    : index + ease(1 - (next - top) / (viewport * .59));

  // The active link follows the heading approaching the reading area.
  const visible = next !== undefined && next - top <= viewport * .15 ? index + 1 : index;
  if (visible !== active) {
    chapters[active]?.classList.remove('is-active');
    active = visible;
    chapters[active].classList.add('is-active');
    for (const link of navLinks) {
      if (link.hash === '#' + chapters[active].id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    legend.textContent = world ? chapterStates[active] : '';
  }

  if (current !== phase) {
    phase = current;
    root.dataset.phase = current.toFixed(2);
    root.style.setProperty('--progress', (current + 1) / chapters.length);
    world?.render(current, selected);
  }
}

function requestUpdate() {
  if (!pendingFrame) pendingFrame = requestAnimationFrame(update);
}

function measure() {
  anchors = chapters.map(section => section.getBoundingClientRect().top + window.scrollY);
  phase = NaN;
  requestUpdate();
}

function resize() {
  world?.resize();
  measure();
}

function scrollToChapter(section, focus) {
  const top = section.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior: 'instant' });
  if (focus) section.querySelector('h1, h2').focus({ preventScroll: true });
  requestUpdate();
}

document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const section = chapters.find(item => link.hash === '#' + item.id);
  if (!section) return;

  event.preventDefault();
  menu.open = false;
  if (link.hash !== location.hash && !link.matches('.skip')) {
    history.pushState(null, '', link.hash);
  }
  scrollToChapter(section, true);
});

addEventListener('popstate', () => {
  const section = chapters.find(item => location.hash === '#' + item.id);
  if (section || !location.hash) {
    requestAnimationFrame(() => scrollToChapter(section || chapters[0], true));
  }
});

menu.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !menu.open) return;
  menu.open = false;
  menu.querySelector('summary').focus();
});

function selectProject(index) {
  selected = index;
  tabs.forEach((tab, i) => {
    const chosen = index === i;
    tab.setAttribute('aria-selected', String(chosen));
    tab.tabIndex = chosen ? 0 : -1;
    panels[i].hidden = !chosen;
  });
  measure();
}

sites.setAttribute('role', 'tablist');
sites.setAttribute('aria-label', 'Project sites');
tabs.forEach((tab, i) => {
  tab.id = 'site-tab-' + (i + 1);
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panels[i].id);
  panels[i].setAttribute('role', 'tabpanel');
  panels[i].setAttribute('aria-labelledby', tab.id);
  panels[i].tabIndex = 0;

  tab.addEventListener('click', event => {
    event.preventDefault();
    selectProject(i);
  });

  tab.addEventListener('keydown', event => {
    const next = {
      ArrowRight: (i + 1) % tabs.length,
      ArrowLeft: (i + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
      ' ': i
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectProject(next);
    tabs[next].focus();
  });
});

function updateMotion() {
  motion.hidden = !world || reduced.matches || forcedColors.matches;
  motion.textContent = paused ? 'Resume scene' : 'Pause scene';
  root.classList.toggle('motion-paused', paused);
  requestUpdate();
}

motion.addEventListener('click', () => {
  paused = !paused;
  updateMotion();
});
reduced.addEventListener('change', updateMotion);
forcedColors.addEventListener('change', () => {
  phase = NaN;
  updateMotion();
});

addEventListener('scroll', requestUpdate, { passive: true });
addEventListener('resize', resize, { passive: true });
const observer = new ResizeObserver(measure);
for (const section of chapters) observer.observe(section);

const initialPanel = panels.findIndex(panel => '#' + panel.id === location.hash);
selectProject(Math.max(0, initialPanel));

const year = document.querySelector('#year');
year.textContent = new Date().getFullYear();
resize();

// Allow the document to paint and focus independently of the decorative canvas.
requestAnimationFrame(() => {
  world = makeWorld(canvas);
  canvas.hidden = !world;
  root.classList.toggle('world-ready', Boolean(world));
  active = -1;
  resize();
  updateMotion();
});
