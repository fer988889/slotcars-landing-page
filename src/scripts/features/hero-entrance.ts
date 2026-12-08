import { gsap } from '../core/gsap';
import { reducedMotion } from '../core/motion';
import { SELECTORS } from '../core/selectors';

let timeline: gsap.core.Timeline | null = null;

export function playHeroEntrance() {
  timeline?.kill();

  const line1 = document.querySelector<HTMLElement>(SELECTORS.heroLine1);
  const line2 = document.querySelector<HTMLElement>(SELECTORS.heroLine2);
  const swoosh = document.querySelector<HTMLElement>(SELECTORS.heroSwoosh);
  const sub = document.querySelector<HTMLElement>(SELECTORS.heroSub);
  const bottom = document.querySelector<HTMLElement>(SELECTORS.heroBottom);
  const image = document.querySelector<HTMLElement>(SELECTORS.heroImage);

  if (!line1 || !line2 || !swoosh || !sub || !bottom) return;

  if (reducedMotion) {
    const items = [line1, line2, swoosh, sub, bottom];
    gsap.set(items, { clearProps: 'transform,clipPath,filter', autoAlpha: 0 });
    timeline = gsap.timeline().to(items, { autoAlpha: 1, duration: 0.35, ease: 'power2.out' });
    return;
  }

  timeline = gsap.timeline({ defaults: { overwrite: 'auto' } });

  if (image) {
    timeline.fromTo(
      image,
      { scale: 1.12, filter: 'brightness(0.55)', transformOrigin: '50% 35%' },
      { scale: 1, filter: 'brightness(1)', duration: 1.15, ease: 'power3.out', clearProps: 'transform' },
      0,
    );
  }

  timeline.fromTo(
    line1,
    { autoAlpha: 1, xPercent: -18, skewX: -18, clipPath: 'inset(0 100% 0 0)' },
    { xPercent: 0, skewX: 0, clipPath: 'inset(0 0% 0 0)', duration: 0.72, ease: 'expo.out' },
    0.08,
  );

  timeline.fromTo(
    line2,
    {
      autoAlpha: 1,
      xPercent: 18,
      skewX: 14,
      clipPath: 'inset(0 0 0 100%)',
      textShadow: '0 0 42px rgba(227, 20, 28, 0.95)',
    },
    {
      xPercent: 0,
      skewX: 0,
      clipPath: 'inset(0 0 0 0%)',
      textShadow: '0 6px 28px rgba(0, 0, 0, 0.65)',
      duration: 0.78,
      ease: 'expo.out',
    },
    0.19,
  );

  timeline.fromTo(
    swoosh,
    { autoAlpha: 1, clipPath: 'inset(0 100% 0 0)', x: -24 },
    { clipPath: 'inset(0 0% 0 0)', x: 0, duration: 0.5, ease: 'power4.out' },
    0.34,
  );

  timeline.fromTo(
    sub,
    { autoAlpha: 1, y: 14, clipPath: 'inset(0 0 100% 0)' },
    { y: 0, clipPath: 'inset(0 0 0% 0)', duration: 0.52, ease: 'power3.out' },
    0.42,
  );

  timeline.fromTo(
    bottom,
    { autoAlpha: 0, y: 16, scale: 0.96 },
    { autoAlpha: 1, y: 0, scale: 1, duration: 0.48, ease: 'power3.out' },
    0.5,
  );
}
