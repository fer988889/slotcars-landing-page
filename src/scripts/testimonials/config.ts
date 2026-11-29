export const HOVER_QUERY = '(hover: hover) and (pointer: fine)';
export const TOUCH_QUERY = 'not all and (hover: hover) and (pointer: fine)';
export const MOBILE_QUERY = '(max-width: 768px)';
export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export const MARQUEE_CONFIG = {
  speed: { left: 42, right: 36 },
  mobileSpeedScale: 0.7,
  slowTimeScale: { hover: 0.40, touch: 0.2 },
  slowDuration: 0.6,
  slowEase: 'power2.out',
};

export const RATING_CONFIG = {
  enter: { from: { y: 8, scale: 0.85 }, duration: 0.3, ease: 'back.out(1.7)' },
  stars: { from: { scale: 0.5, rotation: -30 }, duration: 0.3, stagger: 0.05, ease: 'back.out(2)' },
  leave: { y: 6, scale: 0.9, duration: 0.2, ease: 'power2.out' },
  reducedFade: 0.15,
  touchVisibleRatio: 0.9,
  touchHideRatio: 0.35,
};
