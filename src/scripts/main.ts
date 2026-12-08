import { SELECTORS } from './core/selectors';
import { createScroll } from './core/scroll';
import { initAnchorNavigation } from './features/anchor-navigation';
import { initServicesOverlay } from './features/services-overlay';
import { initHowItWorksReveal } from './features/how-it-works-reveal/index';
import { initTestimonialsScroll } from './features/testimonials-scroll';
import { initHeroReplay, playHeroEntrance } from './features/hero-entrance/index';
import { initParallax } from './features/parallax';
import { initSectionSync } from './features/section-sync';

history.scrollRestoration = 'manual';
if (location.hash) history.replaceState(null, '', location.pathname + location.search);

const scroll = createScroll();
const resetToTop = () => {
  window.scrollTo(0, 0);
  scroll.page.scrollTo(0, { immediate: true, force: true });
};
resetToTop();
window.addEventListener('load', resetToTop, { once: true });

initSectionSync();

const introLoader = document.getElementById('intro-loader');
if (introLoader && !introLoader.classList.contains('is-hidden')) {
  document.addEventListener('intro:done', playHeroEntrance, { once: true });
} else {
  playHeroEntrance();
}

initParallax();
initHeroReplay();
initHowItWorksReveal();

const overlay = initServicesOverlay({ scroll, playHeroEntrance });
initAnchorNavigation((id) => overlay?.jumpTo(id));
initTestimonialsScroll(document.querySelector<HTMLElement>(SELECTORS.overlay));

document.documentElement.classList.remove('is-loading');
const page = window as Window & { __pendingLink?: HTMLAnchorElement };
const pendingLink = page.__pendingLink;
page.__pendingLink = undefined;
pendingLink?.click();
