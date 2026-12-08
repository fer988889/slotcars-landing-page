import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';
import { reducedMotion } from './motion';
import { SELECTORS } from './selectors';

export interface ScrollControllers {
  /** Scroll de la página principal. */
  page: Lenis;
  /** Scroll interno del panel de contacto (null si el panel no existe). */
  overlay: Lenis | null;
}

/**
 * Crea los dos Lenis y los engancha al ticker de GSAP para que
 * ScrollTrigger y el scroll suave compartan un único requestAnimationFrame.
 */
export function createScroll(): ScrollControllers {
  const overlayEl = document.querySelector<HTMLElement>(SELECTORS.overlay);
  const overlayContent = document.querySelector<HTMLElement>(SELECTORS.overlayContent);

  const page = new Lenis({ autoRaf: false, smoothWheel: !reducedMotion });

  const overlay =
    overlayEl && overlayContent
      ? new Lenis({
          wrapper: overlayEl,
          content: overlayContent,
          autoRaf: false,
          smoothWheel: !reducedMotion,
        })
      : null;
  overlay?.stop();

  page.on('scroll', ScrollTrigger.update);
  overlay?.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    page.raf(time * 1000);
    overlay?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  return { page, overlay };
}
