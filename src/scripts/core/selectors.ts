/** Selectores del DOM que usan los scripts. Cada uno corresponde a un componente. */
export const SELECTORS = {
  // layout/PageContent.astro
  pageContent: '.page-content',
  pageSections: '.page-content [data-section]',

  // ui/ParallaxBand.astro
  band: '.band',
  parallaxBg: '[data-parallax-bg]',
  parallaxFg: '[data-parallax-fg]',

  // sections/Hero.astro
  heroLine1: '[data-hero-line="1"]',
  heroLine2: '[data-hero-line="2"]',
  heroSwoosh: '[data-hero-swoosh]',
  heroSub: '[data-hero-sub]',
  heroBottom: '[data-hero-bottom]',
  heroImage: '.bg-img--hero',

  // sections/HowItWorksSection.astro
  howItWorksReveal: '[data-how-it-works-reveal]',

  // sections/ServicesOverlay.astro
  overlay: '.menu-overlay',
  overlayContent: '.overlay-scroll-content',
  overlayToggle: '#menu-toggle',
  overlayToggleTop: '.toggle-line-top',
  overlayToggleBottom: '.toggle-line-bottom',
  overlayItems: '.menu-overlay__main ul li',
  overlayBgWrap: '.menu-overlay__bg-img',
  overlayBgImages: '.menu-overlay__bg-img img',
  overlayLinkText: '[data-text-anim]',

  // sections/TestimonialsSection.astro
  testimonialsHeader: '.s4-header',
  testimonialsHeaderItems: '.s4-header-content > *',
  testimonialsScroll: '.s4-scroll-container',
  testimonialsVideoBox: '#s4-video-container',
  testimonialsVideo: '#s4-video',
  testimonialsDarkOverlay: '.s4-dark-overlay',
  testimonialsVideoOverlay: '.s4-video-overlay',
  testimonialsCaption: '.s4-caption',
  testimonialsOverlayContent: '.s4-overlay-content',
} as const;
