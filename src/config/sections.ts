export const SECTION = {
  hero: 'inicio',
  howItWorks: 'como-funciona',
  services: 'que-hacemos',
  testimonials: 'testimonios',
  contactForm: 'contacto',
} as const;

export type SectionId = (typeof SECTION)[keyof typeof SECTION];

export const NAV_SECTIONS: { id: SectionId; label: string }[] = [
  { id: SECTION.hero, label: 'Inicio' },
  { id: SECTION.howItWorks, label: 'Cómo funciona' },
  { id: SECTION.services, label: 'Qué hacemos' },
  { id: SECTION.testimonials, label: 'Testimonios' },
];

export const SECTION_CHANGE_EVENT = 'section:change';
