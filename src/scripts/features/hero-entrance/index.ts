import { gsap } from '../../core/gsap';
import { SELECTORS } from '../../core/selectors';
import { SECTION } from '../../../config/sections';
import { createHeroTimeline, getHeroElements, textsOf } from './timeline';

const LEFT_AT_VISIBLE_RATIO = 0.2;
const RATIO_TOLERANCE = 0.05;

const replay = {
  hasPlayed: false,
  isWaitingReturn: false,
  isTitleVisible: true,
  timeline: null as gsap.core.Timeline | null,
};

const isOverlayCovering = () =>
  document.querySelector<HTMLElement>(SELECTORS.overlay)?.style.visibility === 'visible';

function runEntrance() {
  const hero = getHeroElements();
  if (!hero) return;

  replay.timeline?.kill();
  replay.timeline = createHeroTimeline(hero, !replay.hasPlayed);
  replay.hasPlayed = true;
  replay.isWaitingReturn = false;
}

function hideUntilReturn() {
  const hero = getHeroElements();
  if (!hero) return;

  replay.timeline?.kill();
  gsap.set(textsOf(hero), { autoAlpha: 0 });
  replay.isWaitingReturn = true;
}

const heroBackground = () => document.querySelector<HTMLImageElement>(SELECTORS.heroImage);

export function whenHeroBackgroundReady(maxWaitMs: number): Promise<boolean> {
  const image = heroBackground();
  if (!image || (image.complete && image.naturalWidth > 0)) return Promise.resolve(true);

  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(false), maxWaitMs);
    image
      .decode()
      .catch(() => {})
      .then(() => {
        clearTimeout(timer);
        resolve(true);
      });
  });
}

export async function waitForHeroBackground(maxWaitMs: number): Promise<void> {
  const isOnTime = await whenHeroBackgroundReady(maxWaitMs);
  const image = heroBackground();
  if (isOnTime || !image) return;

  gsap.set(image, { autoAlpha: 0 });
  image
    .decode()
    .catch(() => {})
    .then(() => gsap.to(image, { autoAlpha: 1, duration: 0.4, ease: 'power2.out' }));
}

export function playHeroEntrance() {
  const isArrivingFromElsewhere = replay.isWaitingReturn && !replay.isTitleVisible;
  if (isArrivingFromElsewhere) return;
  runEntrance();
}

export function initHeroReplay() {
  const heroSection = document.getElementById(SECTION.hero);
  const title = document.querySelector<HTMLElement>(SELECTORS.heroTop);
  if (!heroSection || !title) return;

  const watchLeaving = new IntersectionObserver(
    ([entry]) => {
      if (!entry || !replay.hasPlayed || replay.isWaitingReturn || isOverlayCovering()) return;

      const scrolledPast = entry.boundingClientRect.top < 0;
      const almostGone = entry.intersectionRatio < LEFT_AT_VISIBLE_RATIO + RATIO_TOLERANCE;
      if (scrolledPast && almostGone) hideUntilReturn();
    },
    { threshold: [0, LEFT_AT_VISIBLE_RATIO] },
  );

  const watchReturning = new IntersectionObserver(([entry]) => {
    replay.isTitleVisible = entry?.isIntersecting ?? false;
    if (replay.isTitleVisible && replay.isWaitingReturn && !isOverlayCovering()) runEntrance();
  });

  watchLeaving.observe(heroSection);
  watchReturning.observe(title);
}
