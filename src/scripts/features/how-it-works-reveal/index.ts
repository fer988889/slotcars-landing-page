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
const DURATION_MS = 720;
const STAGGER_MS = 110;
const FROM_X = -40;
const FROM_SKEW_OFFSET = -14;
const EASE_SAMPLES = 40;

function expoOutEasing() {
  if (!CSS.supports('animation-timing-function', 'linear(0, 1)')) return 'cubic-bezier(0.16, 1, 0.3, 1)';
  const ease = gsap.parseEase('expo.out');
  const points = Array.from({ length: EASE_SAMPLES + 1 }, (_, i) => {
    const t = i / EASE_SAMPLES;
    return `${ease(t).toFixed(4)} ${(t * 100).toFixed(2)}%`;
  });
  return `linear(${points.join(', ')})`;
}

export function initHowItWorksReveal() {
  if (reducedMotion) return;

  const section = document.getElementById(SECTION.howItWorks);
  const copy = document.querySelector<HTMLElement>(SELECTORS.howItWorksReveal);
  if (!section || !copy) return;

  const isWide = window.matchMedia(WIDE_QUERY).matches;
  const items = Array.from(copy.querySelectorAll<HTMLElement>('[data-reveal-item]')).filter(
    (item) => !isWide || item.dataset.revealItem !== 'mobile',
  );
  const resting = items.map((item) => ({
    skew: Number(gsap.getProperty(item, 'skewX')),
    scaleY: Number(gsap.getProperty(item, 'scaleY')),
  }));
  const easing = expoOutEasing();

  let animations: Animation[] = [];
  let isShown = false;
  let isInView = false;
  let isCoveredByOverlay = false;

  const cancelAll = () => {
    animations.forEach((animation) => animation.cancel());
    animations = [];
  };

  const show = () => {
    if (isShown || !isInView || isCoveredByOverlay) return;
    isShown = true;
    cancelAll();
    gsap.set(items, { autoAlpha: 1 });

    animations = items.map((item, index) => {
      const { skew, scaleY } = resting[index];
      const animation = item.animate(
        [
          {
            transform: `translateX(${FROM_X}px) skewX(${skew + FROM_SKEW_OFFSET}deg) scaleY(${scaleY})`,
            clipPath: CLIP_HIDDEN,
          },
          {
            transform: `translateX(0px) skewX(${skew}deg) scaleY(${scaleY})`,
            clipPath: CLIP_SHOWN,
          },
        ],
        { duration: DURATION_MS, delay: index * STAGGER_MS, easing, fill: 'backwards' },
      );
      return animation;
    });
  };

  const hide = () => {
    if (!isShown) return;
    isShown = false;
    cancelAll();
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
