import { assetUrl } from '../lib/assets';

const cdn = (name: string) => assetUrl(name).replace(/ /g, '%20');
export const BAND_IMAGE_WIDTHS = [768, 1024, 1440];

export const MEDIA = {
  heroBackground: cdn('Hero section background.jpeg'),
  howItWorksBackground: cdn('background.jpg'),
  testimonialsBg: cdn('background.jpg'),
  otherSectionBackground: cdn('other section background.jpeg'),
  eventsBaseBackground: cdn('Background 1 - events.webp'),
  eventsCompaniesBackground: cdn('Background 3 - events.webp'),
  eventsPrivateBackground: cdn('Background 2 - events.webp'),
  contactBackgroundImage: cdn('contact background image.jpeg'),
  slotVideo: cdn('slot-web.mp4'),
  introVideo: cdn('intro.mp4'),
  ogImage: cdn('slotars logo with background 1.jpg'),
  logoSquare: cdn('slotars logo with background 2.jpg'),
} as const;
