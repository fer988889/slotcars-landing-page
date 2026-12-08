/** Se evalúa una sola vez al cargar, igual que el resto de los criterios de la página. */
export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
