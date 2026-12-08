import { gsap, ScrollTrigger } from '../../core/gsap';
import { reducedMotion } from '../../core/motion';
import { SELECTORS } from '../../core/selectors';
import { emitOverlayEvent, emitSectionChange, OVERLAY_EVENT } from '../../core/events';
import { state } from '../../core/state';
import type { ScrollControllers } from '../../core/scroll';
import { SECTION, type SectionId } from '../../../config/sections';
import { playTestimonialsHeaderEntrance } from '../testimonials-scroll';
import { collapseAccordions } from '../accordion';
import { initOverlayBackgrounds, splitLinkText } from './backgrounds';
import { initOverlayGestures } from './gestures';
import { createOverlayTimeline } from './timeline';

const COOLDOWN_MS = 900;
const JUMP_COOLDOWN_MS = 1100;
const TOP_DWELL_MS = 220;
const TOP_TOLERANCE = 4;
const RESIZE_REFRESH_DELAY_MS = 150;

type PageSectionId = typeof SECTION.hero | typeof SECTION.howItWorks;

interface Options {
  scroll: ScrollControllers;
  playHeroEntrance: () => void;
}

const layoutTop = (element: HTMLElement) => {
  let top = 0;
  for (let node: HTMLElement | null = element; node; node = node.offsetParent as HTMLElement | null) top += node.offsetTop;
  return top;
};

export interface ServicesOverlayController {
  jumpTo: (id: SectionId) => void;
}

export function initServicesOverlay({ scroll, playHeroEntrance }: Options): ServicesOverlayController | null {
  const overlay = document.querySelector<HTMLElement>(SELECTORS.overlay);
  const page = document.querySelector<HTMLElement>(SELECTORS.pageContent);
  const toggle = document.querySelector<HTMLButtonElement>(SELECTORS.overlayToggle);
  const background = document.querySelector<HTMLElement>(SELECTORS.overlayBgWrap);
  const testimonials = document.querySelector<HTMLElement>(`#${SECTION.testimonials}`);
  const contactForm = document.querySelector<HTMLElement>(`#${SECTION.contactForm}`);
  if (!overlay || !page || !toggle || !background) return null;

  const { page: pageScroll, overlay: overlayScroll } = scroll;

  initOverlayBackgrounds();
  const chars = splitLinkText();

  let afterClose: (() => void) | null = null;
  let atTopSince = Date.now();
  let cooldownUntil = 0;

  const syncPageTransformOrigin = () => {
    page.style.transformOrigin = `0px ${window.scrollY}px`;
  };

  const showOverlay = () => {
    overlay.style.visibility = 'visible';
    overlay.style.overflowY = 'auto';
    overlay.setAttribute('aria-hidden', 'false');
  };

  const timeline = createOverlayTimeline({
    overlay,
    page,
    background,
    chars,
    onComplete: () => {
      emitOverlayEvent(OVERLAY_EVENT.opened);
      overlay.style.pointerEvents = 'auto';
      overlay.style.overflowY = 'auto';
      overlayScroll?.resize();
      overlayScroll?.start();
      ScrollTrigger.refresh();
    },
    onReverseComplete: () => {
      emitOverlayEvent(OVERLAY_EVENT.closed);
      overlay.style.pointerEvents = 'none';
      overlay.style.visibility = 'hidden';
      overlay.style.overflowY = 'hidden';
      overlay.setAttribute('aria-hidden', 'true');
      gsap.set(page, { clearProps: 'transform,transformOrigin' });
      collapseAccordions(overlay);
      overlayScroll?.stop();
      pageScroll.start();
      ScrollTrigger.update();
      const callback = afterClose;
      afterClose = null;
      callback?.();
    },
  });

  const overlayContent = overlay.querySelector<HTMLElement>(SELECTORS.overlayContent);
  if (overlayContent && 'ResizeObserver' in window) {
    let lastHeight = overlayContent.offsetHeight;
    let refreshTimer = 0;
    new ResizeObserver(() => {
      const height = overlayContent.offsetHeight;
      if (height === lastHeight) return;
      lastHeight = height;
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        if (state.isOverlayOpen) ScrollTrigger.refresh();
      }, RESIZE_REFRESH_DELAY_MS);
    }).observe(overlayContent);
  }

  overlay.addEventListener('scroll', () => {
    if (!state.isOverlayOpen || !testimonials) return;

    if (overlay.scrollTop <= TOP_TOLERANCE) {
      if (atTopSince === 0) atTopSince = Date.now();
    } else {
      atTopSince = 0;
    }

    const { scrollTop } = overlay;
    const activeId =
      contactForm && scrollTop >= contactForm.offsetTop - overlay.clientHeight * 0.5
        ? SECTION.contactForm
        : scrollTop >= testimonials.offsetTop * 0.55
          ? SECTION.testimonials
          : SECTION.services;
    emitSectionChange(activeId);
  });

  const openServices = () => {
    state.isOverlayOpen = true;
    cooldownUntil = Date.now() + COOLDOWN_MS;
    atTopSince = Date.now();
    afterClose = null;

    pageScroll.stop();
    overlayScroll?.stop();
    syncPageTransformOrigin();
    showOverlay();
    overlay.scrollTop = 0;
    overlayScroll?.scrollTo(0, { immediate: true, force: true });
    emitSectionChange(SECTION.services);
    timeline.play(0);
  };

  /** Abre el panel ya posicionado en una sección interna (sin pasar por el tope). */
  const openAt = (section: HTMLElement, id: SectionId, onOpened?: () => void) => {
    state.isOverlayOpen = true;
    cooldownUntil = Date.now() + COOLDOWN_MS;
    atTopSince = 0;
    afterClose = null;

    pageScroll.stop();
    overlayScroll?.stop();
    syncPageTransformOrigin();
    showOverlay();
    const targetTop = section.offsetTop;
    overlay.scrollTop = targetTop;
    overlayScroll?.resize();
    overlayScroll?.scrollTo(targetTop, { immediate: true, force: true });
    emitSectionChange(id);

    timeline.restart();
    onOpened?.();
  };

  const closeToPage = (targetId?: PageSectionId, onAfter?: () => void) => {
    if (!state.isOverlayOpen) return;
    state.isOverlayOpen = false;
    cooldownUntil = Date.now() + COOLDOWN_MS;
    afterClose = onAfter ?? null;

    overlayScroll?.stop();
    overlay.style.overflowY = 'hidden';
    overlay.style.pointerEvents = 'none';

    if (targetId) {
      const target = document.querySelector<HTMLElement>(`#${targetId}`);
      if (target) {
        pageScroll.scrollTo(layoutTop(target), { immediate: true, force: true });
        state.currentSectionId = targetId;
      }
    }

    syncPageTransformOrigin();
    emitSectionChange(state.currentSectionId);
    collapseAccordions(overlay, { animate: true });
    timeline.reverse();
  };

  const scrollOptions = (duration: number) => (reducedMotion ? { immediate: true } : { duration });

  const jumpTo = (id: SectionId) => {
    if (id === SECTION.services) {
      if (!state.isOverlayOpen) {
        openServices();
      } else {
        cooldownUntil = Date.now() + JUMP_COOLDOWN_MS;
        emitSectionChange(SECTION.services);
        overlayScroll?.scrollTo(0, scrollOptions(1.0));
      }
      return;
    }

    if (id === SECTION.testimonials && testimonials) {
      if (!state.isOverlayOpen) {
        openAt(testimonials, id, playTestimonialsHeaderEntrance);
      } else {
        emitSectionChange(id);
        overlayScroll?.scrollTo(testimonials, scrollOptions(1.0));
      }
      return;
    }

    if (id === SECTION.contactForm && contactForm) {
      if (!state.isOverlayOpen) {
        openAt(contactForm, id);
      } else {
        cooldownUntil = Date.now() + JUMP_COOLDOWN_MS;
        emitSectionChange(id);
        overlayScroll?.scrollTo(contactForm, scrollOptions(1.4));
      }
      return;
    }

    if (id !== SECTION.hero && id !== SECTION.howItWorks) return;
    
    const target = document.querySelector<HTMLElement>(`#${id}`);
    if (!target) return;

    if (state.isOverlayOpen) {
      closeToPage(id, id === SECTION.hero ? playHeroEntrance : undefined);
    } else {
      pageScroll.scrollTo(target, scrollOptions(1.1));
      if (id === SECTION.hero) playHeroEntrance();
    }
  };

  const closeToHowItWorks = () => closeToPage(SECTION.howItWorks);

  initOverlayGestures({
    isBusy: () => timeline.isActive() || Date.now() < cooldownUntil,
    isOpen: () => state.isOverlayOpen,
    canExitUpward: () =>
      state.isOverlayOpen &&
      overlay.scrollTop <= TOP_TOLERANCE &&
      atTopSince > 0 &&
      Date.now() - atTopSince > TOP_DWELL_MS,
    open: openServices,
    close: closeToHowItWorks,
  });

  toggle.addEventListener('click', closeToHowItWorks);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.isOverlayOpen) closeToHowItWorks();
  });

  return { jumpTo };
}
