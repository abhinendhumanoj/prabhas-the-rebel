import { useEffect } from 'react';

/**
 * Branded URL slug for the site.
 * The app is served as a single static file, so the name lives in the URL
 * fragment:  https://<host>/#/prabhas-the-rebel-abhinendhumanoj
 */
export const BASE_SLUG = 'prabhas-the-rebel-abhinendhumanoj';

export const SITE_TITLE = 'Prabhas - The Rebel - abhinendhumanoj';

/** Sections that get their own deep-linkable URL. */
export const SECTION_IDS = [
  'royal-crowns',
  'fan-kingdom',
  'autobiography',
  'filmography',
  'records',
  'rights',
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

export function buildHash(section?: string | null): string {
  return section ? `#/${BASE_SLUG}/${section}` : `#/${BASE_SLUG}`;
}

export function sectionHref(section: string): string {
  return section === 'top' ? buildHash() : buildHash(section);
}

/**
 * Accepts both the branded route format (`#/slug/section`) and plain
 * legacy anchors (`#section`), returning the section id or `'top'`.
 */
export function parseHref(href: string): string | null {
  const clean = href.replace(/^#\/?/, '').trim();
  if (!clean) return null;
  const parts = clean.split('/').filter(Boolean);
  if (parts[0] === BASE_SLUG) return parts[1] ?? 'top';
  return parts[0];
}

function setUrl(hash: string, mode: 'push' | 'replace') {
  try {
    if (mode === 'push') {
      window.history.pushState(null, '', hash);
    } else {
      window.history.replaceState(null, '', hash);
    }
  } catch {
    // Fallback for restricted origins (e.g. file://) where History API is blocked.
    window.location.hash = hash;
  }
}

export function navigateToTop() {
  const nextHash = buildHash();
  if (window.location.hash !== nextHash) setUrl(nextHash, 'push');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function navigateToSection(sectionId: string) {
  if (sectionId === 'top') {
    navigateToTop();
    return;
  }
  const target = document.getElementById(sectionId);
  const nextHash = buildHash(sectionId);
  if (window.location.hash !== nextHash) setUrl(nextHash, 'push');
  if (target) target.scrollIntoView({ behavior: 'smooth' });
}

/**
 * Keeps the branded name in the address bar at all times:
 *  1. Normalises the URL on first load.
 *  2. Deep-links to the section named in the URL.
 *  3. Routes every in-page anchor through the branded path.
 *  4. Updates the URL as the visitor scrolls through the journey.
 */
export function useRouteSync() {
  useEffect(() => {
    // 1. Normalise the URL to the branded route on first load.
    if (!window.location.hash.startsWith(`#/${BASE_SLUG}`)) {
      const legacySection = parseHref(window.location.hash);
      setUrl(
        buildHash(legacySection && legacySection !== 'top' ? legacySection : null),
        'replace'
      );
    }

    // 2. Deep link: scroll to the section named in the URL.
    const applyHash = () => {
      const section = parseHref(window.location.hash);
      if (!section || section === 'top') return;
      const el = document.getElementById(section);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    };
    const initialTimer = window.setTimeout(applyHash, 120);

    window.addEventListener('hashchange', applyHash);
    window.addEventListener('popstate', applyHash);

    // 3. Intercept in-page anchor clicks so every link uses the branded route.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as HTMLElement | null)?.closest?.(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const section = parseHref(anchor.getAttribute('href') ?? '');
      if (!section) return;
      e.preventDefault();
      navigateToSection(section);
    };
    document.addEventListener('click', onClick);

    // 4. Keep the URL in sync with the section currently in view.
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        const offset = window.innerHeight * 0.35;
        let current: string | null = null;
        for (const id of SECTION_IDS) {
          const el = document.getElementById(id);
          if (!el) continue;
          if (el.getBoundingClientRect().top <= offset) current = id;
        }
        const desired = buildHash(current);
        if (window.location.hash !== desired) setUrl(desired, 'replace');
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.clearTimeout(initialTimer);
      window.removeEventListener('hashchange', applyHash);
      window.removeEventListener('popstate', applyHash);
      document.removeEventListener('click', onClick);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);
}
