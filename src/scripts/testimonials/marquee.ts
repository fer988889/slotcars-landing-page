import gsap from 'gsap';
import type { MarqueeDirection } from '../../types/testimonials';
import { prefersReducedMotion } from '../video-story/motion';
import { HOVER_QUERY, MARQUEE_CONFIG as CONFIG, MOBILE_QUERY } from './config';

let cleanup: (() => void) | null = null;

export function initMarquee() {
  cleanup?.();
  cleanup = null;
  const root = document.querySelector<HTMLElement>('[data-marquee]');
  if (!root || prefersReducedMotion()) return;

  const canHover = window.matchMedia(HOVER_QUERY).matches;
  const mobile = window.matchMedia(MOBILE_QUERY);
  const panel = root.closest<HTMLElement>('[data-panel]');
  const rows = gsap.utils.toArray<HTMLElement>('[data-marquee-row]', root);
  const abort = new AbortController();
  const on = (el: EventTarget, type: string, fn: () => void) => el.addEventListener(type, fn, { signal: abort.signal });
  const isVisible = () => !panel || getComputedStyle(panel).visibility !== 'hidden';
  let tweens: gsap.core.Tween[] = [];

  function build() {
    const progress = tweens.map((tween) => tween.progress());
    tweens.forEach((tween) => tween.kill());
    tweens = rows.flatMap((row, i) => {
      const tween = createRowTween(row, mobile.matches, !isVisible());
      tween?.progress(progress[i] ?? 0);
      return tween ? [tween] : [];
    });
  }

  function bindSlowdown(row: HTMLElement, i: number) {
    const slowTo = (timeScale: number) => {
      const tween = tweens[i];
      if (tween) gsap.to(tween, { timeScale, duration: CONFIG.slowDuration, ease: CONFIG.slowEase, overwrite: true });
    };
    const slow = () => slowTo(canHover ? CONFIG.slowTimeScale.hover : CONFIG.slowTimeScale.touch);
    const resume = () => slowTo(1);
    if (canHover) {
      on(row, 'mouseenter', slow);
      on(row, 'mouseleave', resume);
    } else {
      on(row, 'pointerdown', slow);
      on(row, 'pointerup', resume);
      on(row, 'pointercancel', resume);
    }
  }

  build();
  rows.forEach(bindSlowdown);
  const observer = new MutationObserver(() => tweens.forEach((tween) => tween.paused(!isVisible())));
  if (panel) observer.observe(panel, { attributes: true, attributeFilter: ['style'] });
  on(mobile, 'change', build);

  cleanup = () => {
    abort.abort();
    observer.disconnect();
    tweens.forEach((tween) => tween.kill());
  };
}

function createRowTween(row: HTMLElement, isMobile: boolean, paused: boolean) {
  const track = row.querySelector<HTMLElement>('[data-marquee-track]');
  if (!track) return null;
  const direction: MarqueeDirection = row.dataset.direction === 'right' ? 'right' : 'left';
  const [from, to] = direction === 'left' ? [0, -50] : [-50, 0];
  const speed = CONFIG.speed[direction] * (isMobile ? CONFIG.mobileSpeedScale : 1);
  const duration = track.scrollWidth / 2 / speed;
  return gsap.fromTo(track, { xPercent: from }, { xPercent: to, ease: 'none', duration, repeat: -1, paused });
}
