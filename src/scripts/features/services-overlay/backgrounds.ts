import { gsap, SplitText } from '../../core/gsap';
import { canHover, reducedMotion } from '../../core/motion';
import { SELECTORS } from '../../core/selectors';
import { state } from '../../core/state';
import { ACCORDION_CHANGE_EVENT, type AccordionChangeDetail } from '../accordion';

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
    if (!state.isOverlayOpen || isOnEvent || !idle || !next) return;

    gsap.to(idle, { opacity: 0, scale: 1, duration: ROTATE_FADE_DURATION, ease: 'power2.inOut', overwrite: 'auto' });
    gsap.to(next, { opacity: 1, scale: 1, duration: ROTATE_FADE_DURATION, ease: 'power2.inOut', overwrite: 'auto' });
    idle = next;
  };

  if (!reducedMotion) setInterval(rotateIdle, ROTATE_EVERY_MS);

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
    gsap.to(image, { opacity: 1, scale: 1.15, duration: FADE_DURATION, ease: 'power3.inOut', overwrite: 'auto' });
  };

  const backToBase = () => {
    isOnEvent = false;
    hideAll();
    showIdle();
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

/** Envuelve una pieza entera (ícono, eyebrow, subtítulo, botón) en una máscara para que entre igual que el texto. */
function maskPiece(el: HTMLElement): HTMLElement {
  const mask = document.createElement('span');
  mask.className = 'overlay-piece-mask';
  el.parentNode?.insertBefore(mask, el);
  mask.appendChild(el);
  return el;
}

const find = (selector: string, scope: ParentNode = document) => scope.querySelector<HTMLElement>(selector);

/**
 * Mobile: entran todas las piezas del panel, en orden de lectura: eyebrow, subtítulo,
 * y en cada ítem del acordeón el ícono seguido del título (por palabras), y al final el botón.
 */
function splitMobilePieces(): HTMLElement[] {
  const pieces: HTMLElement[] = [];
  const eyebrow = find(SELECTORS.overlayEyebrow);
  const intro = find(SELECTORS.overlayIntro);
  const cta = find(SELECTORS.overlayCta);

  if (eyebrow) pieces.push(maskPiece(eyebrow));
  // Entero y no por líneas: si la fuente aún no cargó, el corte en líneas queda mal.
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

/**
 * Piezas que entran con el efecto de subida al abrir el panel.
 * Escritorio: una máscara por letra en los links (~50).
 * Táctil: palabras y piezas enteras (~12). Cada máscara recorta su propia capa
 * y en el celular muchas a la vez bajan los FPS justo después de la cortina.
 */
export function splitLinkText(): HTMLElement[] {
  if (!canHover) return splitMobilePieces();
  return gsap.utils.toArray<HTMLElement>(SELECTORS.overlayNavLinkText).flatMap((el) => {
    gsap.set(el, { visibility: 'visible' });
    return SplitText.create(el, { type: 'chars', charsClass: 'overlay-char', smartWrap: true, mask: 'chars' })
      .chars as HTMLElement[];
  });
}
