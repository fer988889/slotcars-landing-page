import { SECTION_CHANGE_EVENT } from '../../config/sections';

export function emitSectionChange(id: string) {
  document.dispatchEvent(new CustomEvent(SECTION_CHANGE_EVENT, { detail: { id } }));
}
