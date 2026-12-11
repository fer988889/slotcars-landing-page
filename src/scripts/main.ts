import { SELECTORS } from './core/selectors';
import { createScroll } from './core/scroll';
import { initAnchorNavigation } from './features/anchor-navigation';
import { initServicesOverlay } from './features/services-overlay';
import { initHowItWorksReveal } from './features/how-it-works-reveal/index';
import { initHowItWorksTimeline } from './features/how-it-works-timeline/index';
import { initTestimonialsScroll } from './features/testimonials-scroll';
import {
  initHeroReplay,
  playHeroEntrance,
  waitForHeroBackground,
  whenHeroBackgroundReady,
} from './features/hero-entrance/index';
import { initParallax } from './features/parallax';
import { initSectionSync } from './features/section-sync';
import { initClickTracking } from './core/analytics';
import { initConsent } from './core/consent';

const HERO_BACKGROUND_MAX_WAIT_MS = 800;
const PAGE_LOCK_MAX_MS = 5000;

history.scrollRestoration = 'manual';
if (location.hash) history.replaceState(null, '', location.pathname + location.search);

const scroll = createScroll();
scroll.page.stop();
const resetToTop = () => {
  window.scrollTo(0, 0);
  scroll.page.scrollTo(0, { immediate: true, force: true });
};
resetToTop();
window.addEventListener('load', resetToTop, { once: true });

initSectionSync();
initClickTracking();
initConsent();

const introLoader = document.getElementById('intro-loader');
const isIntroCovering = Boolean(introLoader && !introLoader.classList.contains('is-hidden'));
if (isIntroCovering) {
  document.addEventListener('intro:done', playHeroEntrance, { once: true });
} else {
  waitForHeroBackground(HERO_BACKGROUND_MAX_WAIT_MS).then(playHeroEntrance);
}

initParallax(document.querySelector<HTMLElement>(SELECTORS.overlay));
initHeroReplay();
initHowItWorksReveal();
initHowItWorksTimeline();

const overlay = initServicesOverlay({ scroll, playHeroEntrance });
initAnchorNavigation((id) => overlay?.jumpTo(id));
initTestimonialsScroll(document.querySelector<HTMLElement>(SELECTORS.overlay));

function unlockPage() {
  document.documentElement.classList.remove('is-loading');
  scroll.page.start();
  const page = window as Window & { __pendingLink?: HTMLAnchorElement };
  const pendingLink = page.__pendingLink;
  page.__pendingLink = undefined;
  pendingLink?.click();
}

const heroIsVisible = isIntroCovering ? Promise.resolve() : whenHeroBackgroundReady(PAGE_LOCK_MAX_MS);
heroIsVisible.then(unlockPage);
