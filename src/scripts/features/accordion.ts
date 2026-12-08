export const ACCORDION_CHANGE_EVENT = 'accordion:change';

export interface AccordionChangeDetail {
  index: number;
  open: boolean;
}

const ROOT = '[data-accordion]';
const ITEM = '[data-accordion-item]';
const TRIGGER = '[data-accordion-trigger]';
const PANEL = '[data-accordion-panel]';
const INITIALIZED = 'accordionReady';

function setPanel(panel: HTMLElement, open: boolean, animate: boolean) {
  panel.inert = !open;
  if (!animate) {
    panel.style.height = open ? 'auto' : '0px';
    return;
  }

  panel.style.height = `${panel.offsetHeight}px`;
  void panel.offsetHeight;
  panel.style.height = open ? `${panel.scrollHeight}px` : '0px';
  if (!open) return;
  const release = (event: TransitionEvent) => {
    if (event.target !== panel || event.propertyName !== 'height') return;
    panel.removeEventListener('transitionend', release);
    if (panel.closest(ITEM)?.hasAttribute('data-open')) panel.style.height = 'auto';
  };
  panel.addEventListener('transitionend', release);
}

function initAccordion(root: HTMLElement) {
  if (root.dataset[INITIALIZED]) return;
  root.dataset[INITIALIZED] = 'true';

  const single = root.dataset.single === 'true';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const items = Array.from(root.querySelectorAll<HTMLElement>(ITEM)).filter(
    (item) => item.closest(ROOT) === root,
  );

  const setOpen = (item: HTMLElement, open: boolean, animate: boolean) => {
    const trigger = item.querySelector<HTMLButtonElement>(TRIGGER);
    const panel = item.querySelector<HTMLElement>(PANEL);
    if (!trigger || !panel) return;
    item.toggleAttribute('data-open', open);
    trigger.setAttribute('aria-expanded', String(open));
    setPanel(panel, open, animate);
  };

  items.forEach((item, index) => {
    setOpen(item, item.hasAttribute('data-open'), false);
    item.querySelector<HTMLButtonElement>(TRIGGER)?.addEventListener('click', () => {
      const open = !item.hasAttribute('data-open');
      const animate = !reduceMotion.matches;
      if (open && single) {
        items.forEach((other) => {
          if (other !== item && other.hasAttribute('data-open')) setOpen(other, false, animate);
        });
      }
      setOpen(item, open, animate);
      root.dispatchEvent(
        new CustomEvent<AccordionChangeDetail>(ACCORDION_CHANGE_EVENT, { bubbles: true, detail: { index, open } }),
      );
    });
  });
}

export function collapseAccordions(scope: ParentNode = document, { animate = false } = {}) {
  const shouldAnimate = animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  scope.querySelectorAll<HTMLElement>(ROOT).forEach((root) => {
    const items = Array.from(root.querySelectorAll<HTMLElement>(ITEM)).filter(
      (item) => item.closest(ROOT) === root,
    );
    items.forEach((item, index) => {
      if (!item.hasAttribute('data-open')) return;
      const panel = item.querySelector<HTMLElement>(PANEL);
      item.removeAttribute('data-open');
      item.querySelector(TRIGGER)?.setAttribute('aria-expanded', 'false');
      if (panel) setPanel(panel, false, shouldAnimate);
      root.dispatchEvent(
        new CustomEvent<AccordionChangeDetail>(ACCORDION_CHANGE_EVENT, { bubbles: true, detail: { index, open: false } }),
      );
    });
  });
}

export function initAccordions(scope: ParentNode = document) {
  scope.querySelectorAll<HTMLElement>(ROOT).forEach(initAccordion);
}
