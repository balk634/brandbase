// Words the whole site shares: the studio's details, navigation, the three systems, the client list, the FAQ and the
// footer. Homepage copy is in data/home.ts; every other page has its own file or an object in data/pages.ts.
//
// Assumptions:
// - work[]: taken from the existing Our Work page. Cities are only listed where the project itself states one.
//   Live links point at the published *.vercel.app builds.
// - There are no testimonials on the site: the old ones could not be verified. Add a section when a real one exists.

export type System = {
  id: string;
  name: string;
  forWho: string;
  what: string; // what it is, in one breath
  solves: string; // the problem it takes off your hands
  heardBy: string;
  message: string; // what the customer receives (spoken)
  modules: string[]; // what the staff run (recorded)
  href: string;
  linkLabel: string;
  screen: { src: string; alt: string; width: number; height: number; caption: string };
  demo?: string; // live demo of our own product
};

export type Work = {
  name: string;
  kind: 'Clinics' | 'Food and cafés' | 'Hotels' | 'Schools' | 'Fitness';
  sector: string;
  city?: string;
  built: string[];
  url: string;
  image: string;
  phone?: string; // a tall capture of the site on a phone
};

// What every page's header needs lives in a small file of its own, so the browser is not sent the rest of this one.
export { broken, nav, site, type NavEntry, type NavItem } from './shell';

export const systems = {
  title: 'What each system does.',
  intro:
    'Clinics and restaurants start from our own products. For anything else, we map how your day runs and build for that.',
  items: [
    {
      id: 'clinic',
      name: 'Clinics',
      forWho: 'For doctors, dentists and the people at their front desk.',
      what: 'MedBase, our own system for general, skin, hair and dental clinics. The live queue, visit records, bills, medicine stock and a patient app, all in one place.',
      solves: 'No paper registers, retyped bills or lost case files. Receipts, prescriptions and recalls go out on WhatsApp by themselves, and happy patients are sent to Google.',
      heardBy: 'Sent to the patient, WhatsApp',
      message: 'Your prescription from today’s visit is attached. Take it with you to the chemist.',
      modules: ['Live queue', 'Appointments', 'Visit records', 'Billing and accounts', 'Pharmacy stock', 'WhatsApp and reviews', 'Patient app'],
      href: '/medbase',
      linkLabel: 'The clinic system',
      demo: 'https://medbase.brandbase.in',
      screen: {
        src: '/images/products/medbase/live-queue.png',
        alt: 'MedBase live queue: patients waiting, with the doctor and at checkout',
        width: 1742,
        height: 955,
        caption: 'MedBase / Live queue',
      },
    },
    {
      id: 'restaurant',
      name: 'Restaurants and cafés',
      forWho: 'For kitchens that get busy at eight and tables that turn twice.',
      what: 'Foodbase, our own restaurant system. Table bookings, delivery and pickup orders, the kitchen screen and dine-in billing in one place.',
      solves: 'No commission on your own online orders, and no paper slips between the floor and the kitchen. Dishes sell out on their own, and every new order pings you on Telegram.',
      heardBy: 'Sent to the diner, email',
      message: 'Your table for four is confirmed for Saturday at 8:00 pm. Need to change it? Use the link in this email.',
      modules: ['Table bookings', 'Online orders', 'Kitchen display', 'Dine-in billing', 'Menu and stock', 'Sales reports'],
      href: '/foodbase',
      linkLabel: 'The restaurant system',
      demo: 'https://foodbase.brandbase.in',
      screen: {
        src: '/images/products/foodbase/pos-tables.png',
        alt: 'Foodbase POS and tables: which tables are free, in the kitchen or served, with open bills',
        width: 1380,
        height: 762,
        caption: 'Foodbase / POS and tables',
      },
    },
    {
      id: 'custom',
      name: 'Custom systems',
      forWho: 'For any business. Management systems, CRMs, apps for customers and staff, and B2B software for the businesses you sell to.',
      what: 'Built from a blank page around how your team already works. The deal tracker shown here is one example, with an assistant that answers questions about each deal.',
      solves: 'Work that lives in spreadsheets, WhatsApp groups and one person’s memory moves into one place. Everyone sees what’s next, what’s stuck and who has it.',
      heardBy: 'What the team sees first thing',
      message: 'One thing is left for gate 1. Everything else on the deal is on track.',
      modules: ['Management systems', 'CRM and sales pipeline', 'Customer and staff apps', 'B2B and dealer portals', 'WhatsApp and email alerts', 'Razorpay or Paytm payments'],
      href: '/custom-systems',
      linkLabel: 'How a custom system works',
      screen: {
        src: '/images/products/custom/deal.png',
        alt: 'A custom deal tracker: the gates a deal has passed, what is left for the next one, and the key numbers',
        width: 1381,
        height: 762,
        caption: 'Custom system / Deal tracker',
      },
    },
  ] satisfies System[],
};

export const work: Work[] = [
  { name: 'Lumen Clinic', kind: 'Clinics', sector: 'Dermatology clinic', city: 'Patna', built: ['Website', 'Bookings', 'Patient portal'], url: 'https://lumen-clinic.vercel.app/', image: '/images/work/clinic.jpg', phone: '/images/work/phone/lumen.webp' },
  { name: 'Baaroq', kind: 'Food and cafés', sector: 'Café', city: 'Mumbai', built: ['Website', 'Table reservations', 'Dashboard'], url: 'https://baaroq-mumbai.vercel.app/', image: '/images/work/barooq.jpg', phone: '/images/work/phone/baaroq.webp' },
  { name: 'Caelum', kind: 'Food and cafés', sector: 'Fine dining', city: 'Patna', built: ['Website', 'Order management', 'Dashboard'], url: 'https://caelum-patna.vercel.app/', image: '/images/work/caelum.jpg', phone: '/images/work/phone/caelum.webp' },
  { name: 'SunBliss Hotel', kind: 'Hotels', sector: 'Hotel', city: 'Patna', built: ['Website', 'Room booking', 'Dashboard'], url: 'https://sunblisspatna.vercel.app/', image: '/images/work/sunbliss.jpg', phone: '/images/work/phone/sunbliss.webp' },
  { name: 'Make My Day Café', kind: 'Food and cafés', sector: 'Coffee shop', built: ['Static website', 'Menu updates', 'Local SEO'], url: 'https://make-my-day-cafe.vercel.app/', image: '/images/work/cafe-coffee.jpg', phone: '/images/work/phone/make-my-day.webp' },
  { name: 'Muscle Fitness Gym', kind: 'Fitness', sector: 'Fitness club', built: ['Website', 'Memberships', 'Class bookings'], url: 'https://muscle-fitness-gym.vercel.app/', image: '/images/work/gym.jpg', phone: '/images/work/phone/muscle-fitness.webp' },
  { name: 'St. Karen’s School', kind: 'Schools', sector: 'Secondary school', built: ['Website', 'Gallery and news', 'School dashboard'], url: 'https://stkarens.vercel.app/', image: '/images/work/stkarens.jpg' },
  { name: 'SG International', kind: 'Hotels', sector: 'Hotel', built: ['Website', 'Room booking', 'Dashboard'], url: 'https://sg-international.vercel.app/', image: '/images/work/sg-inter.jpg', phone: '/images/work/phone/sg-international.webp' },
  { name: 'EduRise', kind: 'Schools', sector: 'Coaching centre', built: ['Website', 'Admissions', 'Local SEO'], url: 'https://edurise-neon.vercel.app/', image: '/images/work/edurise.jpg', phone: '/images/work/phone/edurise.webp' },
];

export const compare = {
  title: 'Off-the-shelf software was built for someone else.',
  caption: 'How a generic CRM compares with a BrandBase system',
  them: 'A generic CRM',
  us: 'A BrandBase system',
  rows: [
    { topic: 'Built for', them: 'Sales teams chasing leads', us: 'Your business, the way it actually runs' },
    { topic: 'Pricing', them: 'A fee for every staff login, every month', us: 'Flat hosting. No per-seat fees' },
    { topic: 'Setup', them: 'Someone has to configure it first', us: 'Staff start on day one, roles already set' },
    { topic: 'Every day', them: 'Pipelines and campaigns nobody opens', us: 'Queues, reminders and bills you use daily' },
    { topic: 'Your data', them: 'On their servers, under their terms', us: 'In your own private database' },
    { topic: 'Fit', them: 'You bend to the software', us: 'The software bends to you' },
  ],
};

export const process = {
  title: 'How it goes.',
  steps: [
    { name: 'Talk', line: 'Fifteen minutes on how your day runs now. Who answers, what gets written down, where it gets lost.' },
    { name: 'Plan', line: 'A written scope and a fixed price, agreed before anything gets built.' },
    { name: 'Build', line: 'Built in milestones. You see each one working before we start the next.' },
    { name: 'Launch', line: 'Your staff start on day one, with their roles already set.' },
    { name: 'Grow', line: 'Add the next workflow when you need it. The code and the data stay yours.' },
  ],
};

export const faq = {
  title: 'Before you call.',
  note: 'Something else on your mind? Ask us directly.',
  items: [
    {
      q: 'How do your engagements work?',
      a: 'Brand management runs on a monthly retainer. Websites and systems are built in milestones. We agree the scope and the price before any work starts.',
    },
    {
      q: 'How fast can we launch?',
      a: 'A static website usually goes live in about two weeks. Custom websites and stores take two to four weeks, depending on what they connect to. Systems are scoped on the first call.',
    },
    {
      q: 'Do I own my website and data?',
      a: 'Yes. On a custom project, the domain, the code and every database record are yours from day one. On a monthly plan, they are yours once the contract completes its term.',
    },
    {
      q: 'Can we start small?',
      a: 'Yes. Most people start with a website or one system, then add workflows as the business grows.',
    },
    {
      q: 'We don’t run a clinic or a restaurant. Can you still help?',
      a: 'Yes. That’s what custom systems are for. Tell us how your day runs and we’ll tell you, on the first call, what we’d build and roughly what it costs.',
    },
  ],
};

export const footer = {
  title: 'Tell us how your day runs.',
  line: 'Fifteen minutes, on a call or on WhatsApp. We’ll tell you what we’d build and roughly what it costs.',
  whatsapp: 'WhatsApp us',
};

export const notFound = {
  title: 'This page isn’t here.',
  body: 'It may have moved, or the link may be wrong. These are the ones most people come for.',
  back: 'Go to the homepage',
  more: 'Main pages',
  places: [
    { label: 'MedBase', href: '/medbase', subject: 'medbase' },
    { label: 'Foodbase', href: '/foodbase', subject: 'foodbase' },
    { label: 'Custom systems', href: '/custom-systems', subject: 'custom' },
    { label: 'Websites', href: '/website-solutions/custom-web-design', subject: 'websites' },
    { label: 'Social media', href: '/growth', subject: 'growth' },
  ],
};
