import Lenis from 'lenis';
import { initVideoStory } from './video-story/story';
import { prefersReducedMotion } from './video-story/motion';

history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

const scroll = new Lenis({ autoRaf: true, smoothWheel: !prefersReducedMotion() });

initVideoStory({ scroll }).finally(() => {
  document.documentElement.classList.remove('is-loading');
  const page = window as Window & { __pendingLink?: HTMLAnchorElement };
  const link = page.__pendingLink;
  page.__pendingLink = undefined;
  link?.click();
});
