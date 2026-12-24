// Every offer owns one colour, one name and one picture, everywhere on the site: the homepage sentence,
// the header panels, the phone menu, the band at the foot of each page and the contact form.
// Colours live in app/(site)/site.css as [data-subject='…']; this file holds the words and the pictures.

export type SubjectId = 'medbase' | 'foodbase' | 'custom' | 'websites' | 'growth' | 'brand' | 'studio';
export type Picture = { src: string; width: number; height: number };

export const pictures = {
  // Two things in one picture, for the offers where one look is enough to get it.
  clock: { src: '/images/offers/noodle-clock.webp', width: 1200, height: 1200 },
  sign: { src: '/images/offers/browser-sign-open.webp', width: 1300, height: 1226 },
  samosa: { src: '/images/offers/samosa-play.webp', width: 1200, height: 1200 },
  // Everything else is simply the thing itself.
  stethoscope: { src: '/images/medbase/stethoscope-teal.webp', width: 1000, height: 1000 },
  strip: { src: '/images/medbase/capsule-strip.webp', width: 1200, height: 1000 },
  noodles: { src: '/images/foodbase/noodle-bowl.webp', width: 1100, height: 1100 },
  carton: { src: '/images/objects/parcel-kraft.webp', width: 1100, height: 1100 },
  plate: { src: '/images/growth/iron-plate.webp', width: 1200, height: 1200 },
  comb: { src: '/images/medbase/comb-tortoise.webp', width: 1000, height: 1000 },
  tray: { src: '/images/growth/buns-tray.webp', width: 1200, height: 1200 },
  register: { src: '/images/medbase/opd-register.webp', width: 1240, height: 1440 },
  stamp: { src: '/images/objects/stamp-wood.webp', width: 1100, height: 1100 },
  keys: { src: '/images/objects/keys-ring.webp', width: 1200, height: 1000 },
  tape: { src: '/images/objects/tape-measure.webp', width: 1300, height: 1040 },
  badges: { src: '/images/objects/name-badges.webp', width: 1300, height: 1040 },
  stopwatch: { src: '/images/objects/stopwatch-steel.webp', width: 1100, height: 1180 },
  lightswitch: { src: '/images/objects/switch-white.webp', width: 1100, height: 1100 },
  bell: { src: '/images/websites/desk-bell.webp', width: 1200, height: 1200 },
  box: { src: '/images/websites/carton-packed.webp', width: 1400, height: 1180 },
} satisfies Record<string, Picture>;

/** What a link to each page looks like. Keyed by path, so any "next page" band finds its own colour. */
export const subjects: Record<string, { id: SubjectId; picture?: keyof typeof pictures; screen?: string }> = {
  '/medbase': { id: 'medbase', picture: 'stethoscope' },
  '/foodbase': { id: 'foodbase', picture: 'clock' },
  '/custom-systems': { id: 'custom', picture: 'carton' },
  '/website-solutions/premium-static-websites': { id: 'websites', picture: 'sign' },
  '/website-solutions/custom-web-design': { id: 'websites', picture: 'bell' },
  '/website-solutions/ecommerce-development': { id: 'websites', picture: 'box' },
  '/growth': { id: 'growth', picture: 'samosa' },
  '/growth-solutions/brand-management': { id: 'brand', picture: 'stamp' },
  '/pricing': { id: 'studio', picture: 'keys' },
  '/our-work': { id: 'studio', screen: '/images/work/2026-12/phone/lumen.webp' },
};
