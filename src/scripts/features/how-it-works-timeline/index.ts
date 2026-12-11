import { gsap, ScrollTrigger } from '../../core/gsap';
import { OVERLAY_EVENT } from '../../core/events';
import { reducedMotion } from '../../core/motion';
import { SELECTORS } from '../../core/selectors';
import { SECTION } from '../../../config/sections';

const WIDE_QUERY = '(min-width: 1024px)';
const PIN_LENGTH_IN_SCREENS = 1.2;
const SCRUB_SMOOTHING = 0.6;
const EASE_OUT = 'expo.out';
const LINE_DURATION = 0.7;

function showStep(step: HTMLElement) {
  gsap.killTweensOf(step);
  gsap.fromTo(
    step,
    { autoAlpha: 1, x: -40, skewX: -14, clipPath: 'inset(-25% 100% -40% -12%)' },
    { x: 0, skewX: 0, clipPath: 'inset(-25% -12% -40% -12%)', duration: 0.72, ease: EASE_OUT, clearProps: 'clipPath' },
  );
}

function hideStep(step: HTMLElement) {
  gsap.killTweensOf(step);
  gsap.to(step, { autoAlpha: 0, duration: 0.2 });
}

/** ONLY DESKTOP */
export function initHowItWorksTimeline() {
  if (reducedMotion) return;
  const section = document.getElementById(SECTION.howItWorks);
  const list = section?.querySelector<HTMLElement>(SELECTORS.timeline);
  if (!section || !list) return;

  const steps = Array.from(list.querySelectorAll<HTMLElement>(SELECTORS.timelineStep));
  const scrollSteps = steps.slice(1);

  gsap.matchMedia().add(WIDE_QUERY, () => {
    const isVisible = scrollSteps.map(() => false);
    let isCoveredByOverlay = false;
    gsap.set(scrollSteps, { autoAlpha: 0 });

    const timeline = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => '+=' + window.innerHeight * PIN_LENGTH_IN_SCREENS,
        pin: true,
        pinType: 'transform',
        invalidateOnRefresh: true,
        scrub: SCRUB_SMOOTHING,
        onUpdate: (self) => updateScrollSteps(self.progress),
      },
    });

    const arrivalTime = (stepIndex: number) => stepIndex - 1 + LINE_DURATION;

    steps.forEach((step, index) => {
      const fill = step.querySelector(SELECTORS.timelineFill);
      if (fill) timeline.fromTo(fill, { scaleX: 0 }, { scaleX: 1, duration: LINE_DURATION }, index);

      if (index === 0) return;
      const num = step.querySelector(SELECTORS.timelineNum);
      timeline.fromTo(num, { opacity: 0.3, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.3, ease: EASE_OUT }, arrivalTime(index));
    });

    function updateScrollSteps(progress: number) {
      if (isCoveredByOverlay) return;
      const time = progress * timeline.duration();
      scrollSteps.forEach((step, i) => {
        const shouldShow = time >= arrivalTime(i + 1);
        if (shouldShow === isVisible[i]) return;
        isVisible[i] = shouldShow;
        if (shouldShow) showStep(step);
        else hideStep(step);
      });
    }

    const onOverlayOpened = () => {
      isCoveredByOverlay = true;
      gsap.killTweensOf(scrollSteps);
      gsap.set(scrollSteps, { autoAlpha: 0 });
      isVisible.fill(false);
    };

    const onOverlayClosed = () => {
      isCoveredByOverlay = false;
      ScrollTrigger.refresh();
      const trigger = timeline.scrollTrigger!;
      trigger.getTween()?.progress(1);
      updateScrollSteps(trigger.progress);
    };
    document.addEventListener(OVERLAY_EVENT.opened, onOverlayOpened);
    document.addEventListener(OVERLAY_EVENT.closed, onOverlayClosed);

    return () => {
      document.removeEventListener(OVERLAY_EVENT.opened, onOverlayOpened);
      document.removeEventListener(OVERLAY_EVENT.closed, onOverlayClosed);
      gsap.killTweensOf(scrollSteps);
      gsap.set(scrollSteps, { clearProps: 'opacity,visibility,transform,clipPath' });
    };
  });
}
