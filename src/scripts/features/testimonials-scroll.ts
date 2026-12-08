import { gsap } from '../core/gsap';
import { reducedMotion } from '../core/motion';
import { SELECTORS } from '../core/selectors';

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
      overwrite: 'auto',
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
      scrub: 1.2,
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
        scrub: 1.2,
        onEnter: () => {
          video.play().catch(() => {});
        },
      },
    })
    .to(box, { width: '90vw', height: '84vh', borderRadius: '0px', ease: 'expo.out', duration: 0.5 }, 0)
    .to(video, { scale: 1.1, ease: 'expo.out', duration: 0.5 }, 0)
    .to(dark, { backgroundColor: 'rgba(0, 0, 0, 0.45)', ease: 'power3.inOut', duration: 0.5 }, 0)
    .to(overlay, { clipPath: 'inset(0% 0 0 0)', backdropFilter: 'blur(8px)', ease: 'expo.out', duration: 0.3 }, 0.4)
    .to(caption, { y: 0, ease: 'expo.out', duration: 0.3 }, 0.45)
    .to(content, { filter: 'blur(0px)', scale: 1, ease: 'expo.out', duration: 0.4 }, 0.45);
}

export function initTestimonialsScroll(scroller: HTMLElement | null) {
  const video = document.querySelector<HTMLVideoElement>(SELECTORS.testimonialsVideo);
  video?.play().catch(() => {});

  if (reducedMotion || !scroller) return;

  initHeaderFold(scroller);
  if (video) initVideoExpand(scroller, video);
}
