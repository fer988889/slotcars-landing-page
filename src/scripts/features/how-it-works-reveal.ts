import { gsap } from '../core/gsap';
import { reducedMotion } from '../core/motion';
import { SELECTORS } from '../core/selectors';
import { SECTION } from '../../config/sections';

export function initHowItWorksReveal() {
  if (reducedMotion) return;

  const copy = document.querySelector<HTMLElement>(SELECTORS.howItWorksReveal);
  if (!copy) return;

  gsap.fromTo(
    copy,
    { autoAlpha: 0, x: -36, clipPath: 'inset(0 100% 0 0)' },
    {
      autoAlpha: 1,
      x: 0,
      clipPath: 'inset(0 0% 0 0)',
      duration: 0.75,
      ease: 'expo.out',
      scrollTrigger: { trigger: `#${SECTION.howItWorks}`, start: 'top 62%', once: true },
    },
  );
}
