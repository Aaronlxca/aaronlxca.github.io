/* Phase 5 interaction prototype; loaded after the chapter script, not production motion. */
(() => {
  'use strict';

  // Prototype gesture heuristics, not approved motion timings or hardware guarantees.
  const IDLE_MS = 240;
  const INTENT_PX = 48;
  const EDGE_PX = 2;
  const localInteraction = [
    '.track', 'input', 'select', 'textarea',
    '[contenteditable]:not([contenteditable="false"])',
    '[role="slider"]', '[role="spinbutton"]', '[role="textbox"]',
    '[role="listbox"]', '[role="combobox"]'
  ].join(',');

  let lastWheel = -Infinity;
  let lastDirection = 0;
  let gesture = null;
  let opposite = null;

  interruptCascade = () => {
    // Keep the latest sample's direction, even if a reversal hadn't yet committed.
    gesture = lastDirection && performance.now() - lastWheel <= IDLE_MS
      ? { direction: lastDirection, phase: 'tail' }
      : null;
    opposite = null;
  };

  function isVerticalScroller(element) {
    return element.clientHeight > 0 &&
      element.scrollHeight > element.clientHeight + EDGE_PX &&
      /^(auto|scroll|overlay)$/.test(getComputedStyle(element).overflowY);
  }

  function readingScroller(chapter) {
    return isVerticalScroller(chapter) ? chapter : document.scrollingElement;
  }

  function atEdge(scroller, direction) {
    if (!scroller) return false;
    const limit = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
    return direction < 0
      ? scroller.scrollTop <= EDGE_PX
      : scroller.scrollTop >= limit - EDGE_PX;
  }

  function isLocal(target, chapter) {
    // Plain detail text, links, and disclosure content scroll with the chapter.
    // Only controls with their own wheel behavior and actual nested scrollers own input.
    if (target.closest(localInteraction)) return true;
    // A nested reader owns its wheel even at its own endpoints. Never chain into a turn.
    for (let node = target; node && node !== chapter && node !== document.body;
      node = node.parentElement) {
      if (isVerticalScroller(node)) return true;
    }
    return false;
  }

  function candidate(direction, scroller) {
    return {
      direction,
      phase: atEdge(scroller, direction) ? 'edge' : 'reading',
      distance: 0
    };
  }

  document.addEventListener('wheel', event => {
    const now = performance.now();
    const fresh = now - lastWheel > IDLE_MS;
    const mode = event.deltaMode;
    const direction = Math.sign(event.deltaY);
    const vertical = !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey &&
      direction !== 0 && Math.abs(event.deltaY) > Math.abs(event.deltaX);
    lastWheel = now;
    if (vertical || fresh) lastDirection = vertical ? direction : 0;
    if (fresh) gesture = opposite = null;
    if (!desktopCascade.matches) return; // Observe the burst for mode changes; leave scrolling native.

    const chapter = chapters.find(item => item.id === active);
    const target = event.target instanceof Element ? event.target : null;
    if (!vertical || event.defaultPrevented || !chapter?.contains(target) || isLocal(target, chapter)) {
      // Local/horizontal input owns the burst, including when it crosses into the page.
      gesture = { phase: 'local' };
      opposite = null;
      return;
    }
    if (gesture?.phase === 'local') return;

    const scroller = readingScroller(chapter);
    gesture ??= candidate(direction, scroller);
    const unit = mode === 1
      ? (parseFloat(getComputedStyle(chapter).lineHeight) || 16)
      : mode === 2 ? scroller.clientHeight : 1;
    const distance = Math.abs(event.deltaY) * unit;

    if (direction !== gesture.direction) {
      opposite ??= candidate(direction, scroller);
      opposite.distance += distance;
      if (opposite.distance < INTENT_PX) {
        // Sign jitter during a handoff must not scroll away from the opening.
        if (gesture.phase !== 'reading' && event.cancelable) event.preventDefault();
        return;
      }
      gesture = opposite;
      opposite = null;
    } else {
      opposite = null;
      if (gesture.phase === 'edge') gesture.distance += distance;
    }

    if (gesture.phase === 'tail') {
      if (event.cancelable) event.preventDefault();
      return;
    }
    // A burst that starts in the reading region cannot turn when it reaches the edge.
    const destination = chapters[chapters.indexOf(chapter) + direction];
    if (gesture.phase === 'reading' || !destination || !atEdge(scroller, direction)) {
      gesture.phase = 'reading';
      return;
    }
    // A browser-owned sample cannot commit a turn, but does not invalidate the burst.
    if (!event.cancelable) return;
    event.preventDefault();
    if (gesture.distance < INTENT_PX) return;

    gesture = { direction, phase: 'tail' };
    pushStudyFragment(destination.id);
    jump(destination.id);
  }, { passive: false });
})();
