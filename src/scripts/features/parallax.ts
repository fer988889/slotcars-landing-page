import { gsap } from '../core/gsap';
import { reducedMotion } from '../core/motion';
import { SELECTORS } from '../core/selectors';

const DEFAULT_BG_SHIFT = 42;

function scrubOnScroll(
  section: HTMLElement, 
  target: HTMLElement, 
  from: number, 
  to: number, 
  scroller?: HTMLElement
) {
  gsap.fromTo(
    target,
    { y: from },
    {
      y: to,
      ease: 'none',
      scrollTrigger: { trigger: section, scroller, start: 'top bottom', end: 'bottom top', scrub: true },
    },
  );
}

export function initParallax(overlay: HTMLElement | null) {
  if (reducedMotion) return;

  document.querySelectorAll<HTMLElement>(SELECTORS.parallaxSection).forEach((section) => {
    const scroller = overlay?.contains(section) ? overlay : undefined;
    const bg = section.querySelector<HTMLElement>(SELECTORS.parallaxBg);
    const fg = section.querySelector<HTMLElement>(SELECTORS.parallaxFg);

    if (bg) {
      const shift = Number(bg.dataset.shift ?? DEFAULT_BG_SHIFT);
      scrubOnScroll(section, bg, -shift, shift, scroller);
    }
    if (fg) scrubOnScroll(section, fg, 20, -40, scroller);
  });
}
