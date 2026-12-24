import { gsap } from '../../core/gsap';
import { reducedMotion } from '../../core/motion';
import { SELECTORS } from '../../core/selectors';

export interface HeroElements {
  line1: HTMLElement;
  line2: HTMLElement;
  swoosh: HTMLElement;
  sub: HTMLElement;
  bottom: HTMLElement;
  image: HTMLElement | null;
}

export function getHeroElements(): HeroElements | null {
  const find = (selector: string) => document.querySelector<HTMLElement>(selector);

  const line1 = find(SELECTORS.heroLine1);
  const line2 = find(SELECTORS.heroLine2);
  const swoosh = find(SELECTORS.heroSwoosh);
  const sub = find(SELECTORS.heroSub);
  const bottom = find(SELECTORS.heroBottom);
  if (!line1 || !line2 || !swoosh || !sub || !bottom) return null;

  return { line1, line2, swoosh, sub, bottom, image: find(SELECTORS.heroImage) };
}

export const textsOf = ({ line1, line2, swoosh, sub, bottom }: HeroElements) => [line1, line2, swoosh, sub, bottom];

const CLIP = {
  line1: { hidden: 'inset(-25% 100% -40% -12%)', shown: 'inset(-25% -12% -40% -12%)' },
  line2: { hidden: 'inset(-25% -12% -40% 100%)', shown: 'inset(-25% -12% -40% -12%)' },
  swoosh: { hidden: 'inset(-600% 100% -600% -4%)', shown: 'inset(-600% -4% -600% -4%)' },
  sub: { hidden: 'inset(-40% -10% 100% -10%)', shown: 'inset(-40% -10% -60% -10%)' },
};

export function createHeroTimeline(hero: HeroElements, withBackground: boolean) {
  if (reducedMotion) return fadeIn(hero);

  const timeline = gsap.timeline({ defaults: { overwrite: 'auto' } });

  if (withBackground && hero.image) addBackground(timeline, hero.image);
  addFirstLine(timeline, hero.line1);
  addSecondLine(timeline, hero.line2);
  addSwoosh(timeline, hero.swoosh);
  addSubtitle(timeline, hero.sub);
  addBottom(timeline, hero.bottom);

  return timeline;
}

function fadeIn(hero: HeroElements) {
  const texts = textsOf(hero);
  gsap.set(texts, { clearProps: 'transform,clipPath,filter', autoAlpha: 0 });
  return gsap.timeline().to(texts, { autoAlpha: 1, duration: 0.35, ease: 'power2.out' });
}

function addBackground(timeline: gsap.core.Timeline, image: HTMLElement) {
  timeline.fromTo(
    image,
    { scale: 1.12, filter: 'brightness(0.55)', transformOrigin: '50% 35%' },
    { scale: 1, filter: 'brightness(1)', duration: 1.15, ease: 'power3.out', clearProps: 'transform' },
    0,
  );
}

function addFirstLine(timeline: gsap.core.Timeline, line: HTMLElement) {
  timeline.fromTo(
    line,
    { autoAlpha: 1, xPercent: -18, skewX: -18, clipPath: CLIP.line1.hidden },
    { xPercent: 0, skewX: 0, clipPath: CLIP.line1.shown, duration: 0.72, ease: 'expo.out', clearProps: 'clipPath' },
    0.08,
  );
}

function addSecondLine(timeline: gsap.core.Timeline, line: HTMLElement) {
  const glow = line.querySelector<HTMLElement>(SELECTORS.heroGlow);
  if (glow && window.matchMedia('(max-width: 768px)').matches) {
    timeline.fromTo(
      line,
      { autoAlpha: 1, xPercent: 18, skewX: 14, clipPath: CLIP.line2.hidden },
      { xPercent: 0, skewX: 0, clipPath: CLIP.line2.shown, duration: 0.78, ease: 'expo.out', clearProps: 'clipPath' },
      0.19,
    );
    timeline.fromTo(glow, { opacity: 1 }, { opacity: 0, duration: 0.78, ease: 'expo.out' }, 0.19);
    return;
  }
  timeline.fromTo(
    line,
    {
      autoAlpha: 1,
      xPercent: 18,
      skewX: 14,
      clipPath: CLIP.line2.hidden,
      textShadow: '0 0 42px rgba(227, 20, 28, 0.95)',
    },
    {
      xPercent: 0,
      skewX: 0,
      clipPath: CLIP.line2.shown,
      textShadow: '0 6px 28px rgba(0, 0, 0, 0.65)',
      duration: 0.78,
      ease: 'expo.out',
      clearProps: 'clipPath',
    },
    0.19,
  );
}

function addSwoosh(timeline: gsap.core.Timeline, swoosh: HTMLElement) {
  timeline.fromTo(
    swoosh,
    { autoAlpha: 1, x: -24, clipPath: CLIP.swoosh.hidden },
    { x: 0, clipPath: CLIP.swoosh.shown, duration: 0.5, ease: 'power4.out', clearProps: 'clipPath' },
    0.34,
  );
}

function addSubtitle(timeline: gsap.core.Timeline, sub: HTMLElement) {
  timeline.fromTo(
    sub,
    { autoAlpha: 1, y: 14, clipPath: CLIP.sub.hidden },
    { y: 0, clipPath: CLIP.sub.shown, duration: 0.52, ease: 'power3.out', clearProps: 'clipPath' },
    0.42,
  );
}

function addBottom(timeline: gsap.core.Timeline, bottom: HTMLElement) {
  timeline.fromTo(
    bottom,
    { autoAlpha: 0, y: 16, scale: 0.96 },
    { autoAlpha: 1, y: 0, scale: 1, duration: 0.48, ease: 'power3.out' },
    0.5,
  );
}
