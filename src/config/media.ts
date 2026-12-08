import { assetUrl } from '../lib/assets';

const cdn = (name: string) => assetUrl(name).replace(/ /g, '%20');
export const MEDIA = {
  heroBackground: cdn('Hero section background.jpeg'),
  howItWorksBackground: cdn('background.jpg'),
  otherSectionBackground: cdn('other section background.jpeg'),
  slotVideo: cdn('slot web.mp4'),
} as const;
