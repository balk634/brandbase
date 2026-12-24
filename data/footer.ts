// The footer's words, and the WhatsApp message it writes. This travels to the browser on every page: keep it small.
import type { pictures, SubjectId } from './subjects';

type Look = { subject: SubjectId; picture: keyof typeof pictures };
/** `says` goes into the message as it is, so it has to read like something an owner would type. */
type Fix = { label: string; says: string } & Partial<Look>;
type Kind = { id: string; label: string; says: string; fixes: Fix[] } & Look;

export const footer = {
  title: 'Tell us how your day runs.',
  line: 'Fifteen minutes, on a call or on WhatsApp. We’ll tell you what we’d build and roughly what it costs.',
  index: 'What we make',
  ask: {
    kind: 'What do you run?',
    fix: 'What would you fix first?',
    hello: 'Hello BrandBase, I run',
    end: 'Can you help?',
    send: 'Send on WhatsApp',
    note: 'It opens in WhatsApp. Change anything before you send it.',
    kinds: [
      {
        id: 'clinic', label: 'A clinic', says: 'a clinic', subject: 'medbase', picture: 'stethoscope',
        fixes: [
          { label: 'Phone bookings', says: 'The phone rings all day with bookings.' },
          { label: 'Paper files', says: 'Our patient files are still on paper.' },
          { label: 'Billing', says: 'Billing takes too long at the desk.' },
          { label: 'Follow-ups', says: 'Patients forget their follow-ups.' },
        ],
      },
      {
        id: 'restaurant', label: 'A restaurant', says: 'a restaurant', subject: 'foodbase', picture: 'noodles',
        fixes: [
          { label: 'Table bookings', says: 'We write table bookings in a book.' },
          { label: 'Kitchen orders', says: 'Orders get lost on the way to the kitchen.' },
          { label: 'Billing', says: 'Billing is slow on a busy night.' },
          { label: 'Delivery apps', says: 'Delivery apps take too much commission.' },
        ],
      },
      {
        id: 'shop', label: 'A shop', says: 'a shop', subject: 'websites', picture: 'sign',
        fixes: [
          { label: 'No website', says: 'We don’t have a website yet.' },
          { label: 'An old website', says: 'Our website is old and slow.', picture: 'bell' },
          { label: 'Selling online', says: 'We want to sell online.', picture: 'box' },
          { label: 'Social media', says: 'Nobody has time for our social media.', subject: 'growth', picture: 'tray' },
        ],
      },
      {
        id: 'business', label: 'Something else', says: 'a business', subject: 'custom', picture: 'carton',
        fixes: [
          { label: 'Spreadsheets', says: 'Everything lives in spreadsheets.' },
          { label: 'WhatsApp groups', says: 'Our orders are lost in WhatsApp groups.' },
          { label: 'Leads', says: 'We forget to call leads back.' },
          { label: 'Stock', says: 'We never know what is in stock.' },
        ],
      },
    ] as Kind[],
    /** What the message starts on, by page: [kind, fix]. Anywhere else it starts on the first of each. */
    start: {
      '/foodbase': [1, 0],
      '/website-solutions/premium-static-websites': [2, 0],
      '/website-solutions/custom-web-design': [2, 1],
      '/website-solutions/ecommerce-development': [2, 2],
      '/growth': [2, 3],
      '/growth-solutions/brand-management': [2, 3],
      '/custom-systems': [3, 0],
    } as Record<string, [number, number]>,
  },
};
