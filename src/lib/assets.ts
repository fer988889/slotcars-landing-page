const DEFAULT_ASSETS_URL = 'https://cdn.slotcarsuy.com';
const base = String(import.meta.env.PUBLIC_ASSETS_URL || DEFAULT_ASSETS_URL).replace(/\/+$/, '');
export const assetUrl = (path: string) => `${base}/${path.replace(/^\/+/, '')}`;
