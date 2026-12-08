import { SECTION, type SectionId } from '../../config/sections';

const SECTION_IDS: readonly string[] = Object.values(SECTION);

const isSectionId = (hash: string): hash is SectionId => SECTION_IDS.includes(hash);

export function initAnchorNavigation(jumpTo: (id: SectionId) => void) {
  document.addEventListener('click', (event) => {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link?.hash) return;

    const hash = link.hash.slice(1);
    if (isSectionId(hash)) {
      event.preventDefault();
      jumpTo(hash);
    }
  });
}
