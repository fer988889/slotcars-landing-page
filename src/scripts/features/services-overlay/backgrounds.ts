import { gsap, SplitText } from '../../core/gsap';
import { canHover } from '../../core/motion';
import { SELECTORS } from '../../core/selectors';

const FADE_DURATION = 0.45;

export function initOverlayBackgrounds() {
  const items = gsap.utils.toArray<HTMLElement>(SELECTORS.overlayItems);
  const images = gsap.utils.toArray<HTMLImageElement>(SELECTORS.overlayBgImages);
  const [idle] = images;

  if (idle) gsap.set(idle, { opacity: 1 });
  if (!canHover) return;

  const showIdle = () => {
    if (!idle) return;
    gsap.to(idle, { opacity: 1, scale: 1, duration: FADE_DURATION, ease: 'power3.inOut', overwrite: 'auto' });
  };

  const hideAll = () =>
    gsap.to(images, { opacity: 0, scale: 1, duration: FADE_DURATION, ease: 'power2.inOut', overwrite: 'auto' });

  items.forEach((item, index) => {
    const hoverImage = images[index + 1];
    if (!hoverImage) return;

    item.addEventListener('mouseenter', () => {
      hideAll();
      gsap.to(hoverImage, { opacity: 1, scale: 1.15, duration: FADE_DURATION, ease: 'power3.inOut', overwrite: 'auto' });
    });

    item.addEventListener('mouseleave', () => {
      hideAll();
      showIdle();
    });
  });
}

export function splitLinkText(): HTMLElement[] {
  return gsap.utils.toArray<HTMLElement>(SELECTORS.overlayLinkText).flatMap((el) => {
    gsap.set(el, { visibility: 'visible' });
    return SplitText.create(el, { type: 'chars', smartWrap: true, mask: 'chars' }).chars as HTMLElement[];
  });
}
