import { gsap } from '../core/gsap';
import { reducedMotion } from '../core/motion';
import { SELECTORS } from '../core/selectors';
import { state } from '../core/state';
import { SECTION_CHANGE_EVENT } from '../../config/sections';

const VIDEO_PRELOAD_MARGIN = '100% 0px';
const VIDEO_PAUSE_DELAY_MS = 900;
const SCRUB = window.matchMedia('(pointer: coarse)').matches ? 0.3 : 1.2;

export function playTestimonialsHeaderEntrance() {
  if (reducedMotion) return;

  gsap.fromTo(
    SELECTORS.testimonialsHeaderItems,
    { opacity: 0, y: 24, filter: 'blur(6px)' },
    {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      duration: 0.55,
      stagger: 0.06,
      ease: 'power3.out',
      delay: 0.25,
    },
  );
}

function initHeaderFold(scroller: HTMLElement) {
  const items = gsap.utils.toArray<HTMLElement>(SELECTORS.testimonialsHeaderItems);
  if (items.length === 0) return;

  const timeline = gsap.timeline({
    scrollTrigger: {
      scroller,
      trigger: SELECTORS.testimonialsHeader,
      start: 'top top',
      end: 'top+=400 top',
      scrub: SCRUB,
    },
  });

  items.forEach((item, index) => {
    timeline.to(
      item,
      {
        rotationX: 90,
        y: -30,
        scale: 0.7,
        opacity: 0,
        filter: 'blur(4px)',
        ease: 'power3.inOut',
        transformOrigin: 'center top',
      },
      index * 0.08,
    );
  });
}

function initVideoExpand(scroller: HTMLElement, video: HTMLVideoElement) {
  const box = document.querySelector<HTMLElement>(SELECTORS.testimonialsVideoBox);
  const dark = document.querySelector<HTMLElement>(SELECTORS.testimonialsDarkOverlay);
  const overlay = document.querySelector<HTMLElement>(SELECTORS.testimonialsVideoOverlay);
  const caption = document.querySelector<HTMLElement>(SELECTORS.testimonialsCaption);
  const content = document.querySelector<HTMLElement>(SELECTORS.testimonialsOverlayContent);
  if (!box || !dark || !overlay || !caption || !content) return;

  gsap
    .timeline({
      scrollTrigger: {
        scroller,
        trigger: SELECTORS.testimonialsScroll,
        start: 'top top',
        end: 'bottom bottom',
        scrub: SCRUB,
      },
    })
    .to(box, { width: '90vw', height: '84svh', borderRadius: '0px', ease: 'expo.out', duration: 0.5 }, 0)
    .to(video, { scale: 1.1, ease: 'expo.out', duration: 0.5 }, 0)
    .to(dark, { backgroundColor: 'rgba(0, 0, 0, 0.45)', ease: 'power3.inOut', duration: 0.5 }, 0)
    .to(overlay, { clipPath: 'inset(0% 0 0 0)', backdropFilter: 'blur(8px)', ease: 'expo.out', duration: 0.3 }, 0.4)
    .to(caption, { y: 0, ease: 'expo.out', duration: 0.3 }, 0.45)
    .to(content, { filter: 'blur(0px)', scale: 1, ease: 'expo.out', duration: 0.4 }, 0.45);
}

function initVideoLifecycle(scroller: HTMLElement, video: HTMLVideoElement) {
  const target = document.querySelector<HTMLElement>(SELECTORS.testimonialsScroll);
  if (!target) return;
  let nearViewport = false;
  let pauseTimer = 0;

  const shouldPlay = () => nearViewport && state.isOverlayOpen && !document.hidden;
  const sync = () => {
    window.clearTimeout(pauseTimer);
    if (shouldPlay()) {
      if (!video.src && video.dataset.src) video.src = video.dataset.src;
      if (video.paused) video.play().catch(() => {});
    } else if (!video.paused) {
      pauseTimer = window.setTimeout(() => {
        if (!shouldPlay()) video.pause();
      }, VIDEO_PAUSE_DELAY_MS);
    }
  };

  new IntersectionObserver(
    ([entry]) => {
      nearViewport = entry?.isIntersecting ?? false;
      sync();
    },
    { root: scroller, rootMargin: VIDEO_PRELOAD_MARGIN },
  ).observe(target);
  document.addEventListener(SECTION_CHANGE_EVENT, sync);
  document.addEventListener('visibilitychange', sync);
}

export function initTestimonialsScroll(scroller: HTMLElement | null) {
  const video = document.querySelector<HTMLVideoElement>(SELECTORS.testimonialsVideo);
  if (video && scroller) initVideoLifecycle(scroller, video);
  if (reducedMotion || !scroller) return;

  initHeaderFold(scroller);
  if (video) initVideoExpand(scroller, video);
}
