import { gsap, SplitText } from '../../core/gsap';
import { canHover, reducedMotion } from '../../core/motion';
import { SELECTORS } from '../../core/selectors';

const FADE_DURATION = 0.45;
const BASE_INDEX = 0;
const ROTATE_EVERY_MS = 3000;
const ROTATE_FADE_DURATION = 1.0;

export function initOverlayBackgrounds() {
  const items = gsap.utils.toArray<HTMLElement>(SELECTORS.overlayItems);
  const images = gsap.utils.toArray<HTMLImageElement>(SELECTORS.overlayBgImages);
  const details = gsap.utils.toArray<HTMLElement>(SELECTORS.overlayDetails);
  let [idle] = images;
  let isOnEvent = false;

  if (idle) gsap.set(idle, { opacity: 1 });

  const rotateIdle = () => {
    const options = images.filter((image) => image !== idle && image.complete);
    const next = options[Math.floor(Math.random() * options.length)];
    if (isOnEvent || !idle || !next) return;

    gsap.to(idle, { opacity: 0, scale: 1, duration: ROTATE_FADE_DURATION, ease: 'power2.inOut', overwrite: 'auto' });
    gsap.to(next, { opacity: 1, scale: 1, duration: ROTATE_FADE_DURATION, ease: 'power2.inOut', overwrite: 'auto' });
    idle = next;
  };

  if (!reducedMotion) setInterval(rotateIdle, ROTATE_EVERY_MS);
  if (!canHover) return;

  const showDetail = (index: number) => {
    details.forEach((detail, i) => detail.classList.toggle('is-active', i === index));
  };

  const showIdle = () => {
    showDetail(BASE_INDEX);
    if (!idle) return;
    gsap.to(idle, { opacity: 1, scale: 1, duration: FADE_DURATION, ease: 'power3.inOut', overwrite: 'auto' });
  };

  const hideAll = () =>
    gsap.to(images, { opacity: 0, scale: 1, duration: FADE_DURATION, ease: 'power2.inOut', overwrite: 'auto' });

  items.forEach((item, index) => {
    const eventIndex = index + 1;
    const hoverImage = images[eventIndex];
    if (!hoverImage) return;

    const showEvent = () => {
      isOnEvent = true;
      hideAll();
      showDetail(eventIndex);
      gsap.to(hoverImage, { opacity: 1, scale: 1.15, duration: FADE_DURATION, ease: 'power3.inOut', overwrite: 'auto' });
    };

    const backToBase = () => {
      isOnEvent = false;
      hideAll();
      showIdle();
    };

    item.addEventListener('mouseenter', showEvent);
    item.addEventListener('mouseleave', backToBase);
    item.addEventListener('focusin', showEvent);
    item.addEventListener('focusout', backToBase);
  });
}

export function splitLinkText(): HTMLElement[] {
  return gsap.utils.toArray<HTMLElement>(SELECTORS.overlayLinkText).flatMap((el) => {
    gsap.set(el, { visibility: 'visible' });
    return SplitText.create(el, { type: 'chars', charsClass: 'overlay-char', smartWrap: true, mask: 'chars' })
      .chars as HTMLElement[];
  });
}
