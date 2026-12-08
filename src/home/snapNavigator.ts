/**
 * Snap section navigation with unified edge-gated page scroll (Home, Oferta, O mnie).
 * Specs:
 * - docs/superpowers/specs/2026-11-13-home-snap-navigation-design.md
 * - docs/superpowers/specs/2026-11-13-section-dots-scroll-hint-design.md
 * - docs/superpowers/specs/2026-11-14-oferta-snap-navigation-design.md
 * - docs/superpowers/specs/2026-11-30-in-flow-scroll-hint-and-touch-snap-design.md
 *
 * Input only requests a transition at the active section's scroll edge or via
 * direct navigation controls. The transition then plays
 * segments of the paused master timeline by time, at SNAP_MS_PER_WU, to the
 * target section's resting point.
 */
import gsap from 'gsap';
import {
  PX_PER_WU,
  SNAP_MS_PER_WU,
  SNAP_EASE,
  TRIGGER_PX,
  TOUCH_TRIGGER_PX,
  WHEEL_QUIET_MS,
  EDGE_EPSILON_PX,
  EDGE_GUARD_MS,
} from '../config/animation';
import type { SectionTimeline } from './sectionTimeline';
import { createSectionRecorder, finishSectionRestore, getInitialSection } from './sectionHistory';

type Dir = 1 | -1;

const PAGE_LOCK_CLASS = 'home-snap-active';
const TOUCH_COMMITTED_CLASS = 'home-snap-touch-committed';

const isMenuOpen = () => !!document.getElementById('nav-links')?.classList.contains('open');

const wheelDeltaPx = (e: WheelEvent) =>
  e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1);

const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

const isAtEdge = (dir: Dir) =>
  dir > 0
    ? maxScroll() - window.scrollY <= EDGE_EPSILON_PX
    : window.scrollY <= EDGE_EPSILON_PX;

/** Playback time (s) of a master timeline segment; depends only on its length. */
const segmentDuration = (a: number, b: number) =>
  (Math.abs(b - a) / PX_PER_WU) * SNAP_MS_PER_WU / 1000;

export function mountSnapNavigator(root: HTMLElement, timeline: SectionTimeline): () => void {
  const { tl: master, sections, sectionStarts, rest, outroStart, outroEnd, activeIndexAt } = timeline;
  const last = sections.length - 1;
  const dock = root.querySelector<HTMLElement>('.home-footer-dock');
  const dots = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-section-dot]'));
  const hint = root.querySelector<HTMLButtonElement>('[data-scroll-hint]');
  const content = sections.map((section) => section.querySelector('[data-snap-content]'));
  const controller = new AbortController();
  const { signal } = controller;
  const pageUrl = new URL(location.href);

  let current = getInitialSection(sections) ?? 0;
  let recordSection = createSectionRecorder(sections);
  let shown = -1;
  let activeOverride: number | null = null;
  let transition: gsap.core.Timeline | null = null;
  let lastScrollY = window.scrollY;
  let lastNativeScroll = -Infinity;
  // A gesture is one touch, or a run of wheel events without a WHEEL_QUIET_MS gap.
  const wheel = { last: -Infinity, y: 0, scrolled: false, done: false };
  let touch: { x: number; y: number; distance: number; direction: Dir | 0; blocked: boolean } | null = null;

  const isModalOpen = () => Boolean(document.querySelector('dialog:modal'));
  const locked = () => !!transition || isMenuOpen() || isModalOpen();

  function resetScrollTop() {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    lastScrollY = window.scrollY;
  }

  // ── State ──────────────────────────────────────────

  /** Derives `is-active` from the master timeline position. */
  function applyActive() {
    const index = activeOverride ?? activeIndexAt(master.time());
    if (index === shown) return;
    shown = index;
    sections.forEach((sec, i) => sec.classList.toggle('is-active', i === index));
    if (dock) dock.inert = index !== last;
    recordSection(index);
  }

  function setDots(index: number) {
    dots.forEach((dot, i) => {
      if (i === index) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }

  // ── Scroll hint ────────────────────────────────────

  function setHint(visible: boolean) {
    if (!hint) return;
    hint.classList.toggle('is-hidden', !visible);
    hint.inert = !visible;
  }

  function updateHint() {
    if (!hint) return;
    const activeContent = content[current];
    let visible = false;
    if (activeContent && !transition && current !== last && isAtEdge(1)) {
      // Measure the blocks, not the wrapper: the seasonal layout has extra flex space below its CTA.
      let bottom = -Infinity;
      for (const block of activeContent.children) {
        const rect = block.getBoundingClientRect();
        if (rect.height > 0) bottom = Math.max(bottom, rect.bottom);
      }
      if (Number.isFinite(bottom)) {
        hint.style.setProperty('--scroll-hint-content-bottom', `${bottom}px`);
        // An integer scroll range can leave a fraction of a pixel at the bottom.
        visible = hint.getBoundingClientRect().height * window.devicePixelRatio >= 1;
      }
    }
    if (!visible && document.activeElement === hint) sections[current].focus({ preventScroll: true });
    setHint(visible);
  }

  // ── Transition ─────────────────────────────────────

  function goTo(to: number) {
    if (transition || isModalOpen() || to === current || to < 0 || to > last) return;

    const from = current;
    const focused = document.activeElement;
    const focusWasInside = sections[from].contains(focused) || (from === last && !!dock?.contains(focused));
    const focusWasOnHint = !!hint?.contains(focused);
    current = to;
    activeOverride = from;
    setDots(to);
    setHint(false);

    const tl = gsap.timeline({
      onComplete: () => {
        transition = null;
        activeOverride = null;
        applyActive();
        updateHint();
        if (focusWasOnHint && hint && !hint.inert) {
          hint.focus({ preventScroll: true });
          return;
        }
        if (focusWasInside || focusWasOnHint) sections[to].focus({ preventScroll: true });
      },
    });
    const seek = (pos: number) => tl.call(() => { master.seek(pos); applyActive(); });
    const enter = (pos: number) => tl.call(() => {
      activeOverride = to;
      master.seek(pos);
      applyActive();
      resetScrollTop();
    });
    const play = (a: number, b: number) =>
      tl.add(master.tweenFromTo(a, b, { duration: segmentDuration(a, b), ease: SNAP_EASE }));
    // Runs in parallel with the segment added just before it.
    const slideDock = (show: boolean, a: number, b: number) => {
      if (dock) tl.to(dock, { yPercent: show ? 0 : 100, duration: segmentDuration(a, b), ease: SNAP_EASE }, '<');
    };

    if (to > from) {
      seek(outroStart(from));
      play(outroStart(from), outroEnd(from));
      enter(sectionStarts[to]);
      play(sectionStarts[to], rest(to));
      if (to === last) slideDock(true, sectionStarts[to], rest(to));
    } else {
      play(rest(from), sectionStarts[from]);
      if (from === last) slideDock(false, rest(from), sectionStarts[from]);
      enter(outroEnd(to));
      play(outroEnd(to), outroStart(to));
      seek(rest(to));
    }

    transition = tl;
  }

  // ── Input ──────────────────────────────────────────

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y !== lastScrollY) {
      lastScrollY = y;
      if (!transition) lastNativeScroll = performance.now();
    }
    updateHint();
  }, { passive: true, signal });
  window.addEventListener('resize', updateHint, { signal });

  window.addEventListener('wheel', (e) => {
    const now = performance.now();
    if (now - wheel.last >= WHEEL_QUIET_MS) {
      wheel.y = 0;
      wheel.scrolled = false;
      wheel.done = false;
    }
    wheel.last = now;

    // ctrl + wheel is pinch-zoom on trackpads.
    if (locked()) {
      if (!e.ctrlKey && e.cancelable) e.preventDefault();
      wheel.done = true;
      return;
    }
    if (wheel.done || wheel.scrolled) return;
    if (e.ctrlKey) {
      wheel.done = true;
      return;
    }
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const dy = wheelDeltaPx(e);
    if (dy === 0) return;
    const dir: Dir = dy > 0 ? 1 : -1;
    if (!isAtEdge(dir) || now - lastNativeScroll < EDGE_GUARD_MS) {
      wheel.scrolled = true;
      return;
    }
    wheel.y += dy;
    if (Math.abs(wheel.y) > TRIGGER_PX) {
      wheel.done = true;
      goTo(current + Math.sign(wheel.y));
    }
  }, { passive: false, signal });

  window.addEventListener('touchstart', (e) => {
    const finger = e.touches[0];
    touch = e.touches.length === 1 && finger
      ? { x: finger.clientX, y: finger.clientY, distance: 0, direction: 0, blocked: locked() }
      : null;
  }, { passive: true, signal });

  window.addEventListener('touchmove', (e) => {
    const finger = e.touches[0];
    if (e.touches.length !== 1 || !finger) {
      touch = null;
      return;
    }
    if (!touch) return;
    const dx = touch.x - finger.clientX;
    const dy = touch.y - finger.clientY;
    const vertical = Math.abs(dy) >= Math.abs(dx);
    touch.x = finger.clientX;
    touch.y = finger.clientY;

    if (locked()) {
      if (vertical && e.cancelable) e.preventDefault();
      touch.blocked = true;
      return;
    }
    if (touch.blocked) return;

    if (dy === 0 || !vertical) {
      if (!vertical) touch.distance = 0;
      return;
    }
    const dir: Dir = dy > 0 ? 1 : -1;
    if (touch.direction !== dir) touch.distance = 0;
    touch.direction = dir;

    const to = current + dir;
    if (to < 0 || to > last || !isAtEdge(dir)) {
      touch.distance = 0;
      return;
    }

    touch.distance += Math.abs(dy);
    if (touch.distance <= TOUCH_TRIGGER_PX) return;

    touch.blocked = true;
    if (e.cancelable) e.preventDefault();
    // Once native scrolling has started, moves can be non-cancelable. Keep
    // that same drag from scrolling the incoming section until release.
    document.documentElement.classList.add(TOUCH_COMMITTED_CLASS);
    goTo(to);
  }, { passive: false, signal });

  const endTouch = (e?: TouchEvent) => {
    touch = null;
    if (!e?.touches.length) document.documentElement.classList.remove(TOUCH_COMMITTED_CLASS);
  };
  const touchEndOptions = { capture: true, passive: true, signal };
  window.addEventListener('touchend', endTouch, touchEndOptions);
  window.addEventListener('touchcancel', endTouch, touchEndOptions);

  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || isMenuOpen() || isModalOpen()) return;
    const el = e.target as HTMLElement;
    if (el.isContentEditable || el.closest?.('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return;

    if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      goTo(e.key === 'Home' ? 0 : last);
      return;
    }

    let dir: Dir | 0 = 0;
    switch (e.key) {
      case 'ArrowDown':
      case 'PageDown':
        dir = 1;
        break;
      case 'ArrowUp':
      case 'PageUp':
        dir = -1;
        break;
      case ' ':
        if (el.closest?.('button, summary, a, [role="button"]')) return;
        dir = e.shiftKey ? -1 : 1;
        break;
      default:
        return;
    }

    if (transition) {
      e.preventDefault();
      return;
    }
    if (!isAtEdge(dir)) return;

    e.preventDefault();
    if (performance.now() - lastNativeScroll >= EDGE_GUARD_MS) {
      goTo(current + dir);
    }
  }, { signal });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      if (!isMenuOpen()) goTo(Number(dot.dataset.sectionDot));
    }, { signal });
  });

  hint?.addEventListener('click', () => {
    if (!hint.inert && !isMenuOpen()) goTo(current + 1);
  }, { signal });

  const hintObserver = hint ? new ResizeObserver(updateHint) : null;
  if (hintObserver) {
    for (const wrapper of content) {
      if (!wrapper) continue;
      hintObserver.observe(wrapper);
      for (const block of wrapper.children) hintObserver.observe(block);
    }
  }
  const footerObserver = dock
    ? new ResizeObserver(() => root.style.setProperty('--home-footer-h', `${dock.offsetHeight}px`))
    : null;
  if (dock) footerObserver?.observe(dock);
  // ── Initial state ──────────────────────────────────

  function restoreSection(index: number) {
    transition?.kill();
    transition = null;
    activeOverride = null;
    current = index;
    shown = -1;
    document.documentElement.classList.add(PAGE_LOCK_CLASS);
    if (dock) gsap.set(dock, { y: 0, yPercent: current === last ? 0 : 100 });
    master.seek(rest(current));
    applyActive();
    finishSectionRestore();
    resetScrollTop();
    lastNativeScroll = -Infinity;
    setDots(current);
    updateHint();
  }

  master.eventCallback('onUpdate', applyActive);
  restoreSection(current);
  window.addEventListener('popstate', (event) => {
    if (!event.state || location.pathname !== pageUrl.pathname || location.search !== pageUrl.search) return;
    // Astro can traverse same-page fragments without swapping or remounting this navigator.
    recordSection = createSectionRecorder(sections);
    restoreSection(getInitialSection(sections) ?? 0);
  }, { signal });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) restoreSection(getInitialSection(sections) ?? current);
  }, { signal });

  return () => {
    transition?.kill();
    transition = null;
    activeOverride = null;
    master.kill();
    controller.abort();
    footerObserver?.disconnect();
    hintObserver?.disconnect();
    endTouch();
    setHint(false);
    hint?.style.removeProperty('--scroll-hint-content-bottom');
    setDots(0);
    document.documentElement.classList.remove(PAGE_LOCK_CLASS);
    if (dock) {
      gsap.set(dock, { clearProps: 'all' });
      dock.inert = false;
    }
    root.style.removeProperty('--home-footer-h');
  };
}
