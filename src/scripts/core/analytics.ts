type GtagArgs = [string, ...unknown[]];

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: GtagArgs) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

export const GA_ID = String(import.meta.env.PUBLIC_GA_ID || '').trim();
export const CLARITY_ID = String(import.meta.env.PUBLIC_CLARITY_ID || '').trim();
export const HAS_TRACKING = Boolean(GA_ID || CLARITY_ID);

let gaLoaded = false;
let clarityLoaded = false;

function loadGa() {
  if (!GA_ID || gaLoaded) return;
  gaLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(script);
}

function loadClarity() {
  if (!CLARITY_ID || clarityLoaded) return;
  clarityLoaded = true;
  window.clarity =
    window.clarity ||
    function () {
      // eslint-disable-next-line prefer-rest-params
      const queue = ((window.clarity as unknown as { q?: unknown[] }).q ||= []);
      // eslint-disable-next-line prefer-rest-params
      queue.push(arguments);
    };
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_ID)}`;
  document.head.appendChild(script);
}

/**
 * Load GA4 and Clarity, only after user consentment, each service omit own logic if ID doesnt configured
 */
export function enableAnalytics() {
  loadGa();
  loadClarity();
}

export function trackEvent(name: string, params: Record<string, string> = {}) {
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', name, params);
}

export function initClickTracking() {
  document.addEventListener('click', (event) => {
    const el = (event.target as Element | null)?.closest<HTMLElement>('[data-track]');
    const name = el?.dataset.track;
    if (!el || !name) return;
    const location = el.dataset.trackLocation;
    trackEvent(name, location ? { location } : {});
  });
}
