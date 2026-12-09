import { gsap } from '../../core/gsap';
import { OVERLAY_EVENT } from '../../core/events';
import { reducedMotion } from '../../core/motion';
import { SELECTORS } from '../../core/selectors';
import { SECTION } from '../../../config/sections';

const CLIP_HIDDEN = 'inset(-25% 100% -40% -12%)';
const CLIP_SHOWN = 'inset(-25% -12% -40% -12%)';
const PLAY_WHEN_TOP_REACHES = '0px 0px -38% 0px';
const HIDE_WHEN_TOP_DROPS_BELOW = '0px 0px -1% 0px';
const WIDE_QUERY = '(min-width: 1024px)';

export function initHowItWorksReveal() {
  if (reducedMotion) return;

  const section = document.getElementById(SECTION.howItWorks);
  const copy = document.querySelector<HTMLElement>(SELECTORS.howItWorksReveal);
  if (!section || !copy) return;

  const isWide = window.matchMedia(WIDE_QUERY).matches;
  const items = Array.from(copy.querySelectorAll<HTMLElement>('[data-reveal-item]')).filter(
    (item) => !isWide || item.dataset.revealItem !== 'mobile',
  );
  const restingSkews = items.map((item) => Number(gsap.getProperty(item, 'skewX')));

  let timeline: gsap.core.Timeline | null = null;
  let isShown = false;
  let isInView = false;
  let isCoveredByOverlay = false;

  const show = () => {
    if (isShown || !isInView || isCoveredByOverlay) return;
    isShown = true;
    timeline?.kill();
    timeline = gsap.timeline();

    items.forEach((item, index) => {
      timeline!.fromTo(
        item,
        { autoAlpha: 1, x: -40, skewX: restingSkews[index] - 14, clipPath: CLIP_HIDDEN },
        {
          x: 0,
          skewX: restingSkews[index],
          clipPath: CLIP_SHOWN,
          duration: 0.72,
          ease: 'expo.out',
          clearProps: 'clipPath',
        },
        index * 0.11,
      );
    });
  };

  const hide = () => {
    if (!isShown) return;
    isShown = false;
    timeline?.kill();
    gsap.set(items, { autoAlpha: 0 });
  };

  gsap.set(items, { autoAlpha: 0 });

  new IntersectionObserver(([entry]) => {
    isInView = entry?.isIntersecting ?? false;
    show();
  }, { rootMargin: PLAY_WHEN_TOP_REACHES }).observe(section);

  new IntersectionObserver(([entry]) => {
    if (entry && !entry.isIntersecting) hide();
  }, { rootMargin: HIDE_WHEN_TOP_DROPS_BELOW }).observe(section);

  document.addEventListener(OVERLAY_EVENT.opened, () => {
    isCoveredByOverlay = true;
    hide();
  });

  document.addEventListener(OVERLAY_EVENT.closed, () => {
    isCoveredByOverlay = false;
    show();
  });
}
