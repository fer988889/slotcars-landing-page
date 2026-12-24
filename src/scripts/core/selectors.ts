export const SELECTORS = {
  // layout/PageContent.astro
  pageContent: '.page-content',
  pageSections: '.page-content [data-section]',

  // ui/ParallaxBand.astro
  band: '.band',
  parallaxSection: '.band, [data-parallax-section]',
  parallaxBg: '[data-parallax-bg]',
  parallaxFg: '[data-parallax-fg]',

  // sections/Hero.astro
  heroLine1: '[data-hero-line="1"]',
  heroLine2: '[data-hero-line="2"]',
  heroSwoosh: '[data-hero-swoosh]',
  heroSub: '[data-hero-sub]',
  heroBottom: '[data-hero-bottom]',
  heroGlow: '[data-hero-glow]',
  heroImage: '.bg-img--hero',
  heroTop: '.hero-top',

  // sections/HowItWorksSection.astro
  howItWorksReveal: '[data-how-it-works-reveal]',
  timeline: '[data-timeline]',
  timelineStep: '[data-timeline-step]',
  timelineNum: '[data-timeline-num]',
  timelineFill: '[data-timeline-fill]',

  // sections/ServicesOverlay.astro
  overlay: '.menu-overlay',
  overlayContent: '.overlay-scroll-content',
  overlayToggle: '#menu-toggle',
  overlayToggleTop: '.toggle-line-top',
  overlayToggleBottom: '.toggle-line-bottom',
  overlayItems: '.menu-overlay__main ul li',
  overlayBgWrap: '.menu-overlay__bg-img',
  overlayBgImages: '.menu-overlay__bg-img img',
  overlayDetails: '.menu-overlay__detail',
  overlayLinkText: '[data-text-anim]',
  overlayAccordion: '.menu-overlay__accordion',
  overlayNavLinkText: '.menu-overlay__nav [data-text-anim]',
  overlayEyebrow: '.menu-overlay__links > .eyebrow',
  overlayIntro: '.menu-overlay__intro',
  overlayAccordionItems: '.menu-overlay__accordion [data-accordion-item]',
  overlayAccordionIcon: '.accordion__icon',
  overlayCta: '.menu-overlay__cta',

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
