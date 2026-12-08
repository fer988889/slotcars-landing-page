const WHEEL_THRESHOLD = 10;
const TOUCH_THRESHOLD = 32;
const BOTTOM_TOLERANCE = 12;

interface GestureOptions {
  isBusy: () => boolean;
  isOpen: () => boolean;
  canExitUpward: () => boolean;
  open: () => void;
  close: () => void;
}

const isAtPageBottom = () =>
  window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - BOTTOM_TOLERANCE;

export function initOverlayGestures({ isBusy, isOpen, canExitUpward, open, close }: GestureOptions) {
  function handle(delta: number, threshold: number, event: Event) {
    if (isBusy()) return;

    if (!isOpen() && delta > threshold && isAtPageBottom()) {
      if (event.type === 'wheel') event.preventDefault();
      open();
    } else if (canExitUpward() && delta < -threshold) {
      if (event.type === 'wheel') event.preventDefault();
      close();
    }
  }

  window.addEventListener('wheel', (event) => handle(event.deltaY, WHEEL_THRESHOLD, event), { passive: false });

  let touchStartY = 0;
  window.addEventListener(
    'touchstart',
    (event) => {
      touchStartY = event.touches[0]?.clientY ?? 0;
    },
    { passive: true },
  );

  window.addEventListener(
    'touchmove',
    (event) => {
      const currentY = event.touches[0]?.clientY ?? touchStartY;
      handle(touchStartY - currentY, TOUCH_THRESHOLD, event);
    },
    { passive: true },
  );
}
