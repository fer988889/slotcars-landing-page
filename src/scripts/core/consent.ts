import { enableAnalytics, HAS_TRACKING } from './analytics';

const STORAGE_KEY = 'slotcars-consent';
const SHOW_DELAY_MS = 1200;
const HIDE_MS = 220;

type Choice = 'granted' | 'denied';

// READ
function read(): Choice | null {
  try {
    localStorage.removeItem(STORAGE_KEY);
    const value = sessionStorage.getItem(STORAGE_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

// WRITE
function write(choice: Choice) {
  try {
    sessionStorage.setItem(STORAGE_KEY, choice);
  } catch { }
}

// CLEAR
function cookieDomains(): string[] {
  const labels = location.hostname.split('.');
  const parents = labels.slice(0, -1).map((_, index) => '.' + labels.slice(index).join('.'));
  return ['', location.hostname, ...parents];
}

function clearAnalyticsCookies() {
  const domains = cookieDomains();
  document.cookie.split(';').forEach((cookie) => {
    const name = cookie.split('=')[0].trim();
    if (!/^(_ga|_gid|_clck|_clsk|CLID|ANONCHK|MR|MUID|SM)/.test(name)) return;
    domains.forEach((domain) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain ? `; domain=${domain}` : ''}`;
    });
  });

  [sessionStorage, localStorage].forEach((storage) => {
    try {
      Object.keys(storage)
        .filter((key) => /^(_cl|_ga)/.test(key))
        .forEach((key) => storage.removeItem(key));
    } catch { }
  });
}

export function initConsent({ autoShow = true }: { autoShow?: boolean } = {}) {
  if (!HAS_TRACKING) return;
  const banner = document.querySelector<HTMLElement>('[data-consent]');
  if (!banner) return;

  const previous = read();
  if (previous === 'granted') enableAnalytics();
  else clearAnalyticsCookies();

  let hideTimer: number | undefined;
  let showTimer: number | undefined;

  const show = () => {
    window.clearTimeout(hideTimer);
    banner.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => banner.classList.add('is-visible')));
  };

  const hide = () => {
    banner.classList.remove('is-visible');
    hideTimer = window.setTimeout(() => (banner.hidden = true), HIDE_MS);
  };

  const decide = (choice: Choice) => {
    const wasGranted = read() === 'granted';
    write(choice);
    hide();
    if (choice === 'granted') {
      enableAnalytics();
    } else {
      clearAnalyticsCookies();
      if (wasGranted) window.setTimeout(() => location.reload(), HIDE_MS);
    }
  };

  banner.querySelector('[data-consent-accept]')?.addEventListener('click', () => decide('granted'));
  banner.querySelector('[data-consent-reject]')?.addEventListener('click', () => decide('denied'));

  document.addEventListener('click', (event) => {
    if ((event.target as Element | null)?.closest('[data-consent-open]')) {
      window.clearTimeout(showTimer);
      show();
      banner.querySelector<HTMLElement>('[data-consent-reject]')?.focus({ preventScroll: true });
    }
  });

  banner.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && read()) hide();
  });

  if (!previous && autoShow) {
    const schedule = () => (showTimer = window.setTimeout(show, SHOW_DELAY_MS));
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });
  }
}
