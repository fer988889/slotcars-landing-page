import gsap from 'gsap';
import { HOVER_QUERY, RATING_CONFIG as CONFIG, REDUCED_MOTION_QUERY, TOUCH_QUERY } from './config';

let mm: gsap.MatchMedia | null = null;

export function initRating() {
  mm?.revert();
  mm = gsap.matchMedia();
  mm.add({ desktop: HOVER_QUERY, touch: TOUCH_QUERY, reduce: REDUCED_MOTION_QUERY }, (ctx) => {
    if (ctx.conditions?.touch) return watchVisibleCards(Boolean(ctx.conditions.reduce));
    if (!ctx.conditions?.desktop) return;
    const reduce = Boolean(ctx.conditions.reduce);
    const abort = new AbortController();
    for (const card of gsap.utils.toArray<HTMLElement>('.testimonial-card')) {
      const pill = card.querySelector<HTMLElement>('[data-rating-pill]');
      if (!pill) continue;
      const stars = pill.querySelectorAll<SVGElement>('[data-star-on]');
      card.addEventListener('mouseenter', () => (reduce ? fadePill(pill, 1) : showPill(pill, stars)), { signal: abort.signal });
      card.addEventListener('mouseleave', () => (reduce ? fadePill(pill, 0) : hidePill(pill)), { signal: abort.signal });
    }
    return () => abort.abort();
  });
}

function watchVisibleCards(reduce: boolean) {
  const root = document.querySelector<HTMLElement>('[data-marquee]');
  if (!root) return;
  const shown = new WeakSet<Element>();
  const observer = new IntersectionObserver((entries) => {
    for (const { target, intersectionRatio } of entries) {
      const pill = target.querySelector<HTMLElement>('[data-rating-pill]');
      if (!pill) continue;
      if (!shown.has(target) && intersectionRatio >= CONFIG.touchVisibleRatio) {
        shown.add(target);
        if (reduce) fadePill(pill, 1);
        else showPill(pill, pill.querySelectorAll<SVGElement>('[data-star-on]'));
      } else if (shown.has(target) && intersectionRatio < CONFIG.touchHideRatio) {
        shown.delete(target);
        if (reduce) fadePill(pill, 0);
        else hidePill(pill);
      }
    }
  }, { root, threshold: [CONFIG.touchHideRatio, CONFIG.touchVisibleRatio] });
  root.querySelectorAll('.testimonial-card').forEach((card) => observer.observe(card));
  return () => observer.disconnect();
}

function showPill(pill: HTMLElement, stars: NodeListOf<SVGElement>) {
  const { from, duration, ease } = CONFIG.enter;
  gsap.fromTo(pill, { ...from, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration, ease, overwrite: true });
  const s = CONFIG.stars;
  gsap.fromTo(stars, s.from, { scale: 1, rotation: 0, duration: s.duration, stagger: s.stagger, ease: s.ease, overwrite: true, transformOrigin: '50% 50%' });
}

function hidePill(pill: HTMLElement) {
  const { y, scale, duration, ease } = CONFIG.leave;
  gsap.to(pill, { opacity: 0, y, scale, duration, ease, overwrite: true });
}

function fadePill(pill: HTMLElement, opacity: 0 | 1) {
  gsap.to(pill, { opacity, duration: CONFIG.reducedFade, overwrite: true });
}
