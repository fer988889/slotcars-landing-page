/** Estado compartido entre las funcionalidades de la home. */
export const state = {
  /** El panel (Qué hacemos, Testimonios y Contacto) está abierto. */
  isOverlayOpen: false,
  /** Última sección de la página principal que estuvo visible. */
  currentSectionId: 'inicio' as string,
};
