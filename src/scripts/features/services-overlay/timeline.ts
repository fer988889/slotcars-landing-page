import { gsap } from '../../core/gsap';
import { canHover, reducedMotion } from '../../core/motion';
import { SELECTORS } from '../../core/selectors';
// Mobile anima ~12 piezas (eyebrow, subtítulo, íconos, palabras, botón) en vez de ~50 letras:
// más espacio entre cada una para que se lea como una cascada.
const LINK_STAGGER = canHover ? 0.01 : 0.05;

interface OverlayTimelineOptions {
  overlay: HTMLElement;
  page: HTMLElement;
  background: HTMLElement;
  chars: HTMLElement[];
  onComplete: () => void;
  onReverseComplete: () => void;
}

export function createOverlayTimeline({
  overlay,
  page,
  background,
  chars,
  onComplete,
  onReverseComplete,
}: OverlayTimelineOptions) {
  const timeline = gsap.timeline({ paused: true, onComplete, onReverseComplete });

  if (reducedMotion) {
    return timeline.fromTo(
      overlay,
      { autoAlpha: 0, clipPath: 'none' },
      {
        autoAlpha: 1,
        duration: 0.25,
        ease: 'power2.out',
        onStart: () => {
          overlay.style.pointerEvents = 'auto';
        },
      },
      0,
    );
  }

  return timeline
    .fromTo(
      overlay,
      { clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)' },
      {
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
        duration: 0.8,
        ease: 'power3.inOut',
        onStart: () => {
          overlay.style.pointerEvents = 'none';
        },
      },
      0,
    )
    .fromTo(
      page,
      { y: 0, rotation: 0, scale: 1 },
      {
        y: () => window.innerHeight * 0.18,
        rotation: 16,
        scale: 1.24,
        duration: 0.8,
        ease: 'power3.inOut',
      },
      0,
    )
    .fromTo(background, { scale: 1 }, { scale: 1.1, duration: 1, ease: 'power3.inOut' }, 0)
    .fromTo(
      chars,
      { yPercent: -200 },
      { yPercent: 0, ease: 'power2.inOut', duration: 0.5, stagger: LINK_STAGGER },
      0.2,
    )
    .fromTo(
      SELECTORS.overlayToggleTop,
      { y: 0, scaleX: 1, rotation: 0 },
      { transformOrigin: 'center', y: 4.5, scaleX: 0.8, rotation: 45, duration: 0.4, ease: 'back.out(1.5)' },
      0.2,
    )
    .fromTo(
      SELECTORS.overlayToggleBottom,
      { y: 0, scaleX: 1, rotation: 0 },
      { transformOrigin: 'center', y: -4.5, scaleX: 0.8, rotation: -45, duration: 0.4, ease: 'back.out(1.5)' },
      0.2,
    );
}
