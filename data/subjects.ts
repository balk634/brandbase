// Every offer owns one colour, one name and one picture, everywhere on the site: the homepage sentence,
// the header panels, the phone menu, the band at the foot of each page and the contact form.
// Colours live in app/(site)/site.css as [data-subject='…']; this file holds the words and the pictures.

export type SubjectId = 'medbase' | 'foodbase' | 'custom' | 'websites' | 'growth' | 'brand' | 'studio';
export type Picture = { src: string; width: number; height: number };

export const pictures = {
  stethoscope: { src: '/images/medbase/stethoscope.webp', width: 1000, height: 1000 },
  strip: { src: '/images/medbase/strip.webp', width: 1200, height: 1000 },
  noodles: { src: '/images/foodbase/dan-dan-noodles.webp', width: 1100, height: 1100 },
  carton: { src: '/images/objects/parcel-box.webp', width: 1100, height: 1100 },
  plate: { src: '/images/growth/gym-plate.webp', width: 1200, height: 1200 },
  comb: { src: '/images/medbase/comb.webp', width: 1000, height: 1000 },
  tray: { src: '/images/growth/pav-tray.webp', width: 1200, height: 1200 },
  register: { src: '/images/medbase/register.webp', width: 1240, height: 1440 },
  stamp: { src: '/images/objects/rubber-stamp.webp', width: 1100, height: 1100 },
  keys: { src: '/images/objects/keys.webp', width: 1200, height: 1000 },
  tape: { src: '/images/objects/tape.webp', width: 1300, height: 1040 },
  badges: { src: '/images/objects/badges.webp', width: 1300, height: 1040 },
  stopwatch: { src: '/images/objects/stopwatch.webp', width: 1100, height: 1180 },
  lightswitch: { src: '/images/objects/light-switch.webp', width: 1100, height: 1100 },
  sign: { src: '/images/websites/sign-open.webp', width: 1300, height: 1226 },
  bell: { src: '/images/websites/bell.webp', width: 1200, height: 1200 },
  box: { src: '/images/websites/box-packed.webp', width: 1400, height: 1180 },
} satisfies Record<string, Picture>;

/** What a link to each page looks like. Keyed by path, so any "next page" band finds its own colour. */
export const subjects: Record<string, { id: SubjectId; picture?: keyof typeof pictures; screen?: string }> = {
  '/medbase': { id: 'medbase', picture: 'stethoscope' },
  '/foodbase': { id: 'foodbase', picture: 'noodles' },
  '/custom-systems': { id: 'custom', picture: 'carton' },
  '/website-solutions/premium-static-websites': { id: 'websites', picture: 'sign' },
  '/website-solutions/custom-web-design': { id: 'websites', picture: 'bell' },
  '/website-solutions/ecommerce-development': { id: 'websites', picture: 'box' },
  '/growth': { id: 'growth', picture: 'tray' },
  '/growth-solutions/brand-management': { id: 'brand', picture: 'stamp' },
  '/pricing': { id: 'studio', picture: 'keys' },
  '/our-work': { id: 'studio', screen: '/images/work/phone/lumen.webp' },
};
