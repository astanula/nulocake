const SECTION_SELECTOR = '.hero-section, .oferta-section, .about-section';
const STATE_KEY = 'nulocakeSection';
let renderedPage: string | undefined;

const pageKey = (url: URL) => url.pathname + url.search;
const sectionAnchor = (section: HTMLElement) => section.dataset.sectionAnchor ?? section.id;

function savedSection(sections: HTMLElement[], url: URL): number | null {
  const saved = history.state?.[STATE_KEY];
  if (saved?.page !== pageKey(url)) return null;
  if (typeof saved.anchor === 'string') {
    const index = sections.findIndex((section) => sectionAnchor(section) === saved.anchor);
    return index < 0 ? null : index;
  }
  if (!Number.isInteger(saved.section) || saved.section < 0) return null;
  // Translate entries saved before anchors were stored, using the sections that existed then.
  const legacySections = sections.filter((section) => !section.hasAttribute('data-section-added-after-index-history'));
  const index = sections.indexOf(legacySections[saved.section]);
  return index < 0 ? null : index;
}

function hashSection(sections: HTMLElement[], url: URL): number | null {
  if (!url.hash) return null;
  let id: string;
  try {
    id = decodeURIComponent(url.hash.slice(1));
  } catch {
    return null;
  }
  const index = sections.findIndex((section) =>
    sectionAnchor(section) === id || section.id === id ||
    section.dataset.sectionAlias?.split(/\s+/).includes(id) ||
    Array.from(section.querySelectorAll('[id]')).some((el) => el.id === id),
  );
  return index < 0 ? null : index;
}

export function getInitialSection(sections: HTMLElement[]): number | null {
  const prepared = document.documentElement.dataset.snapInitialSection;
  if (prepared !== undefined) return prepared === 'fresh' ? null : Number(prepared);
  const url = new URL(location.href);
  const index = savedSection(sections, url) ?? hashSection(sections, url);
  return index !== null && index < sections.length ? index : null;
}

/** Keep Astro's index and scroll fields; never add an entry for a section change. */
export function createSectionRecorder(sections: HTMLElement[]): (section: number) => void {
  // A late page-load can initialize the outgoing DOM after Back changes the URL.
  const page = renderedPage ?? pageKey(new URL(location.href));
  const entry = history.state?.index;
  return (section) => {
    const target = sections[section];
    if (!target) return;
    const url = new URL(location.href);
    // On popstate, history already points at the destination while the old DOM is alive.
    if (history.state?.index !== entry || pageKey(url) !== page) return;
    // The first section keeps the page's short URL; other sections have shareable fragments.
    const anchor = sectionAnchor(target);
    url.hash = section === 0 ? '' : anchor;
    const saved = history.state?.[STATE_KEY];
    if (saved?.page === page && saved.anchor === anchor && saved.section === section && url.href === location.href) return;
    history.replaceState({ ...history.state, [STATE_KEY]: { page, section, anchor } }, '', url);
  };
}

export function finishSectionRestore() {
  document.getElementById('snap-section-bootstrap')?.remove();
  delete document.documentElement.dataset.snapInitialSection;
}

function prepareSections(doc: Document, url: URL, restore: boolean) {
  const sections = Array.from(doc.querySelectorAll<HTMLElement>(SECTION_SELECTOR));
  if (!sections.length) return;
  const candidate = (restore ? savedSection(sections, url) : null) ?? hashSection(sections, url);
  const index = candidate !== null && candidate < sections.length ? candidate : 0;
  doc.documentElement.dataset.snapInitialSection = candidate !== null ? String(index) : 'fresh';
  // A fresh Home visit keeps its server-rendered hidden state until Phase 1 starts.
  if (candidate === null) return;
  sections.forEach((section, i) => section.classList.toggle('is-active', i === index));
  doc.querySelectorAll('[data-section-dot]').forEach((dot, i) => {
    if (i === index) dot.setAttribute('aria-current', 'true');
    else dot.removeAttribute('aria-current');
  });
  const last = index === sections.length - 1;
  const dock = doc.querySelector<HTMLElement>('.home-footer-dock');
  if (dock && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    dock.style.transform = `translateY(${last ? 0 : 100}%)`;
    dock.inert = !last;
  }
}

export function initSectionHistory() {
  let restoreOnSwap = false;
  const initialUrl = new URL(location.href);
  renderedPage = pageKey(initialUrl);
  prepareSections(document, initialUrl, true);
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
    if (!anchor || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;
    const url = new URL(anchor.href);
    if (url.origin !== location.origin || pageKey(url) !== pageKey(new URL(location.href))) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>(SECTION_SELECTOR));
    const index = hashSection(sections, url);
    if (index === null) return;
    // Same-page section links use the existing controls, not an extra history entry.
    event.preventDefault();
    event.stopPropagation();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sections[index].scrollIntoView({ block: 'start', behavior: 'instant' });
    } else {
      document.querySelector<HTMLButtonElement>(`[data-section-dot="${index}"]`)?.click();
    }
  }, { capture: true });
  document.addEventListener('astro:before-swap', (event) => {
    restoreOnSwap = event.navigationType === 'traverse';
  });
  document.addEventListener('astro:after-swap', () => {
    // Astro commits the destination URL/history after swapping the DOM, before this event.
    const url = new URL(location.href);
    renderedPage = pageKey(url);
    prepareSections(document, url, restoreOnSwap);
    const sections = Array.from(document.querySelectorAll<HTMLElement>(SECTION_SELECTOR));
    if (!sections.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      sections[getInitialSection(sections) ?? 0].scrollIntoView({ block: 'start', behavior: 'instant' });
    } else {
      // Astro has just restored its pixel offset; section pages intentionally discard it.
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  });
}

/** Reduced motion keeps normal document flow, but remembers the section, not its scroll offset. */
export function mountStaticSectionHistory(sections: HTMLElement[]): () => void {
  const controller = new AbortController();
  const page = pageKey(new URL(location.href));
  let record = createSectionRecorder(sections);
  const restore = () => {
    const initial = getInitialSection(sections) ?? 0;
    finishSectionRestore();
    sections[initial].scrollIntoView({ block: 'start', behavior: 'instant' });
    record(initial);
  };
  restore();

  const update = () => {
    let index = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= window.innerHeight * 0.35) index = i;
    });
    record(index);
  };
  window.addEventListener('scroll', update, { passive: true, signal: controller.signal });
  window.addEventListener('popstate', (event) => {
    if (!event.state || pageKey(new URL(location.href)) !== page) return;
    record = createSectionRecorder(sections);
    restore();
  }, { signal: controller.signal });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) restore();
  }, { signal: controller.signal });
  return () => controller.abort();
}
