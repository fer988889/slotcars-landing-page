import { gsap, SplitText } from '../../core/gsap';
import { canHover, reducedMotion } from '../../core/motion';
import { SELECTORS } from '../../core/selectors';
import { state } from '../../core/state';
import { ACCORDION_CHANGE_EVENT, type AccordionChangeDetail } from '../accordion';

const FADE_DURATION = 0.45;
const BASE_INDEX = 0;
const EVENT_ZOOM = 1;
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
    if (!state.isOverlayOpen || isOnEvent || !idle || !next) return;

    gsap.to(idle, { opacity: 0, scale: 1, duration: ROTATE_FADE_DURATION, ease: 'power2.inOut', overwrite: 'auto' });
    gsap.to(next, { opacity: 1, scale: 1, duration: ROTATE_FADE_DURATION, ease: 'power2.inOut', overwrite: 'auto' });
    idle = next;
  };

  let rotateTimer = 0;
  const restartRotation = () => {
    if (reducedMotion) return;
    window.clearInterval(rotateTimer);
    rotateTimer = window.setInterval(rotateIdle, ROTATE_EVERY_MS);
  };

  restartRotation();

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

  const showEvent = (eventIndex: number) => {
    const image = images[eventIndex];
    if (!image) return;
    isOnEvent = true;
    hideAll();
    showDetail(eventIndex);
    gsap.to(image, { opacity: 1, scale: EVENT_ZOOM, duration: FADE_DURATION, ease: 'power3.inOut', overwrite: 'auto' });
  };

  const backToBase = () => {
    isOnEvent = false;
    // Al salir de un evento vuelve siempre al fondo de "Base del servicio" y la rotación
    // arranca de cero, para que ese fondo se vea los 3s completos antes de rotar.
    idle = images[BASE_INDEX] ?? idle;
    hideAll();
    showIdle();
    restartRotation();
  };

  document.querySelector(SELECTORS.overlayAccordion)?.addEventListener(ACCORDION_CHANGE_EVENT, (event) => {
    const { index, open } = (event as CustomEvent<AccordionChangeDetail>).detail;
    if (open) showEvent(index + 1);
    else backToBase();
  });

  if (!canHover) return;

  items.forEach((item, index) => {
    const show = () => showEvent(index + 1);
    item.addEventListener('mouseenter', show);
    item.addEventListener('mouseleave', backToBase);
    item.addEventListener('focusin', show);
    item.addEventListener('focusout', backToBase);
  });
}

const splitWords = (el: HTMLElement) =>
  SplitText.create(el, { type: 'words', wordsClass: 'overlay-char', mask: 'words' }).words as HTMLElement[];

function maskPiece(el: HTMLElement): HTMLElement {
  const mask = document.createElement('span');
  const mover = document.createElement('span');
  mask.className = 'overlay-piece-mask';
  mover.className = 'overlay-piece';
  el.parentNode?.insertBefore(mask, el);
  mask.appendChild(mover);
  mover.appendChild(el);
  return mover;
}

const find = (selector: string, scope: ParentNode = document) => scope.querySelector<HTMLElement>(selector);

function splitMobilePieces(): HTMLElement[] {
  const pieces: HTMLElement[] = [];
  const eyebrow = find(SELECTORS.overlayEyebrow);
  const intro = find(SELECTORS.overlayIntro);
  const cta = find(SELECTORS.overlayCta);

  if (eyebrow) pieces.push(maskPiece(eyebrow));
  if (intro) pieces.push(maskPiece(intro));
  gsap.utils.toArray<HTMLElement>(SELECTORS.overlayAccordionItems).forEach((item) => {
    const icon = find(SELECTORS.overlayAccordionIcon, item);
    const title = find(SELECTORS.overlayLinkText, item);
    if (icon) pieces.push(maskPiece(icon));
    if (title) {
      gsap.set(title, { visibility: 'visible' });
      pieces.push(...splitWords(title));
    }
  });
  if (cta) pieces.push(maskPiece(cta));
  return pieces;
}

export function splitLinkText(): HTMLElement[] {
  if (!canHover) return splitMobilePieces();
  return gsap.utils.toArray<HTMLElement>(SELECTORS.overlayNavLinkText).flatMap((el) => {
    gsap.set(el, { visibility: 'visible' });
    return SplitText.create(el, { type: 'chars', charsClass: 'overlay-char', smartWrap: true, mask: 'chars' })
      .chars as HTMLElement[];
  });
}
