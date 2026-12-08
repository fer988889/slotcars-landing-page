import { SELECTORS } from './core/selectors';
import { createScroll } from './core/scroll';
import { initAnchorNavigation } from './features/anchor-navigation';
import { initServicesOverlay } from './features/services-overlay';
import { initHowItWorksReveal } from './features/how-it-works-reveal';
import { initTestimonialsScroll } from './features/testimonials-scroll';
import { playHeroEntrance } from './features/hero-entrance';
import { initParallax } from './features/parallax';
import { initSectionSync } from './features/section-sync';

const scroll = createScroll();

initSectionSync();
playHeroEntrance();
initParallax();
initHowItWorksReveal();

const overlay = initServicesOverlay({ scroll, playHeroEntrance });
initAnchorNavigation((id) => overlay?.jumpTo(id));

initTestimonialsScroll(document.querySelector<HTMLElement>(SELECTORS.overlay));
