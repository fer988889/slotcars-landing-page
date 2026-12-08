import { SECTION_CHANGE_EVENT } from '../../config/sections';

export const OVERLAY_EVENT = {
  opened: 'overlay:opened',
  closed: 'overlay:closed',
} as const;

export function emitOverlayEvent(name: (typeof OVERLAY_EVENT)[keyof typeof OVERLAY_EVENT]) {
  document.dispatchEvent(new Event(name));
}

export function emitSectionChange(id: string) {
  document.dispatchEvent(new CustomEvent(SECTION_CHANGE_EVENT, { detail: { id } }));
}
