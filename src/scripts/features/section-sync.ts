import { SELECTORS } from '../core/selectors';
import { emitSectionChange } from '../core/events';
import { state } from '../core/state';

export function initSectionSync() {
  const sections = document.querySelectorAll<HTMLElement>(SELECTORS.pageSections);

  const observer = new IntersectionObserver(
    (entries) => {
      if (state.isOverlayOpen) return;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = (entry.target as HTMLElement).dataset.section;
        if (!id) continue;
        state.currentSectionId = id;
        emitSectionChange(id);
      }
    },
    { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
  );

  sections.forEach((section) => observer.observe(section));
}
