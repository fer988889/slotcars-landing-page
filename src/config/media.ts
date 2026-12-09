import { assetUrl } from '../lib/assets';

const cdn = (name: string) => assetUrl(name).replace(/ /g, '%20');
export const BAND_IMAGE_WIDTHS = [768, 1024, 1440];

export const MEDIA = {
  heroBackground: cdn('Hero section background.jpeg'),
  howItWorksBackground: cdn('background.jpg'),
  testimonialsBg: cdn('background.jpg'),
  otherSectionBackground: cdn('other section background.jpeg'),
  contactBackgroundImage: cdn('contact background image.jpeg'),
  slotVideo: cdn('slot-web.mp4'),
  introVideo: cdn('intro.mp4'),
} as const;
