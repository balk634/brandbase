// Every visible string on the redesigned pages lives here, so copy changes never touch markup.
//
// Assumptions and placeholders (mirrored in the handover message):
// - voices[]: all quotes are PLACEHOLDERS and are not rendered while placeholder is true. The old
//   testimonials were unverified, so none are reused. Add a verified quote, name and city, then set
//   placeholder: false and the section appears.
// - work[]: taken from the existing Our Work page. Cities are only listed where the project
//   itself states one. Live links point at the published *.vercel.app builds. The coaching
//   centre and the second hotel are left off the homepage (they stay on /our-work).
// - lane[]: the counter exchanges in the hero are illustrative scenes, not client data.
//   Names and numbers in them are invented and never presented as results.
// - The coaching centre system is retired. The third counter is custom systems.

export type Exchange = {
  kind: 'Clinic' | 'Restaurant' | 'Business';
  said: string; // what the customer says, front of house (Switzer italic)
  via: string; // where they said it
  record: [string, string, string]; // the carbon copy the system keeps, back office (mono)
};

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
};

export type Voice = {
  role: string;
  quote: string;
  placeholder: boolean;
};

export const site = {
  name: 'BrandBase',
  url: 'https://brandbase.in',
  title: 'BrandBase | Clinic, restaurant and custom business software',
  description:
    'BrandBase builds the software clinics, restaurants and growing businesses run on, and the websites their customers find them through. Based in Mumbai.',
  email: 'info@brandbase.in',
  phone: '+91 99391 46979',
  phoneHref: 'tel:+919939146979',
  whatsapp: 'https://wa.me/919939146979',
  city: 'Mumbai',
  cta: { label: 'Book a call', href: '/contact' },
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/brandbase-in/' },
    { label: 'Instagram', href: 'https://www.instagram.com/brandbase.in/' },
  ],
};

export const nav = {
  primary: [
    { label: 'Systems', href: '/#systems' },
    { label: 'Websites', href: '/#front' },
    { label: 'Work', href: '/#work' },
  ],
  groups: [
    {
      title: 'Back office',
      note: 'Software your staff run on',
      links: [
        { label: 'Clinic system', href: '/management-solutions/health' },
        { label: 'Restaurant system', href: '/management-solutions/food-hospitality' },
        { label: 'Custom systems', href: '/contact' },
      ],
    },
    {
      title: 'Front of house',
      note: 'What your customers see',
      links: [
        { label: 'Premium static websites', href: '/website-solutions/premium-static-websites' },
        { label: 'Custom web design', href: '/website-solutions/custom-web-design' },
        { label: 'eCommerce', href: '/website-solutions/ecommerce-development' },
        { label: 'Brand management', href: '/growth-solutions/brand-management' },
      ],
    },
    {
      title: 'The studio',
      note: 'Who we are',
      links: [
        { label: 'Our work', href: '/our-work' },
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '/contact' },
      ],
    },
  ],
  legal: [
    { label: 'Legal notice', href: '/legal-notice' },
    { label: 'Privacy', href: '/privacy-policy' },
    { label: 'Terms', href: '/terms' },
  ],
};

export const hero = {
  kicker: 'Software for clinics, restaurants and any business that has outgrown its notebook.',
  titleLines: ['Both sides', 'of the counter.'],
  intro:
    'Customers ask at the front. Somebody at the back has to remember. We build the software that remembers, and the website that brings the next customer in.',
  secondary: { label: 'See the systems', href: '#systems' },
  signage: { front: 'Front of house', back: 'Back office', serving: 'Now serving' },
  cue: 'Step behind the counter',
};

export const lane: Exchange[] = [
  { kind: 'Clinic', said: 'Is Dr. Kulkarni in today?', via: 'WhatsApp, 10:02', record: ['Token 042', 'Dr Kulkarni', 'Waiting'] },
  { kind: 'Restaurant', said: 'Table for four, around 8:30?', via: 'Phone, 11:15', record: ['T-12, 4 pax', '20:30', 'Held'] },
  { kind: 'Business', said: 'Did the Pune order leave today?', via: 'Phone, 11:40', record: ['Order 2214', '40 cartons', 'Shipped'] },
  { kind: 'Clinic', said: 'Can I move my cleaning to Saturday?', via: 'Reception, 12:05', record: ['Appt 0193', 'Sat 11:00', 'Moved'] },
  { kind: 'Restaurant', said: 'One masala dosa, no onion.', via: 'Table 6, 13:20', record: ['KOT 318, T6', 'Dosa ×1', 'No onion'] },
  { kind: 'Business', said: 'Who signed off the vendor bill?', via: 'Email, 15:48', record: ['Bill 0981', 'R. Mehta', 'Approved'] },
  { kind: 'Clinic', said: 'Please send my prescription again.', via: 'WhatsApp, 17:10', record: ['Rx 2207', 'WhatsApp', 'Sent'] },
  { kind: 'Restaurant', said: 'Any paneer tikka left tonight?', via: 'Counter, 20:05', record: ['Paneer', '4.2 kg', 'In stock'] },
];

export const behind = {
  title: 'Behind most counters, the system is still a notebook.',
  rows: [
    { was: 'A register the evening shift can’t read', now: 'One record for every patient, table and order' },
    { was: 'Three WhatsApp groups and a lot of scrolling', now: 'Reminders that send themselves, on WhatsApp' },
    { was: 'An Excel sheet only one person understands', now: 'Bills and GST that add up without a second look' },
    { was: 'A morning of calls nobody picks up', now: 'Follow-ups that go out while you serve the next person' },
    { was: 'A diary of who still owes money', now: 'A list of what’s pending, reminder already attached' },
  ],
  close: 'Keep the way your counter works. Change what it’s written in.',
};

export const systems = {
  title: 'Whatever your counter, we build the system behind it.',
  intro:
    'Every business runs its own way, so we build around yours. Clinics and restaurants start from two products of our own. For anything else, we map how your day runs and build for that. Either way, the code and the data are yours.',
  items: [
    {
      id: 'clinic',
      name: 'Clinics',
      forWho: 'For doctors, dentists and the people at their front desk.',
      what: 'MedBase, our own system for general, dental and skin clinics. The live queue, visit records, bills, medicine stock and a patient app, all in one place.',
      solves: 'No paper registers, retyped bills or lost case files. Receipts, prescriptions and recalls go out on WhatsApp by themselves, and happy patients are sent to Google.',
      heardBy: 'Sent to the patient, WhatsApp',
      message: 'Your prescription from today’s visit is attached. Take it with you to the chemist.',
      modules: ['Live queue', 'Appointments', 'Visit records', 'Billing and accounts', 'Pharmacy stock', 'WhatsApp and reviews', 'Patient app'],
      href: '/management-solutions/health',
      linkLabel: 'The clinic system',
      demo: 'https://clinic.brandbase.in',
      screen: {
        src: '/medbase/live-queue.png',
        alt: 'MedBase live queue: patients waiting, with the doctor and at checkout',
        width: 1381,
        height: 762,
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
      href: '/management-solutions/food-hospitality',
      linkLabel: 'The restaurant system',
      demo: 'https://table.brandbase.in',
      screen: {
        src: '/foodbase/pos-tables.png',
        alt: 'Foodbase POS and tables: which tables are free, in the kitchen or served, with open bills',
        width: 1380,
        height: 762,
        caption: 'Foodbase / POS and tables',
      },
    },
    {
      id: 'custom',
      name: 'Custom systems',
      forWho: 'For any business, any workflow. Approvals, dispatch, inventory, admissions: if your team runs it, we can build it.',
      what: 'Built from a blank page around how your team already works. DealPulse, shown here, is a deal tracker we made this way, with an assistant that answers questions about each deal.',
      solves: 'Work that lives in spreadsheets, WhatsApp groups and one person’s memory moves into one place. Everyone sees what’s next, what’s stuck and who has it.',
      heardBy: 'What the team sees first thing',
      message: 'One thing is left for gate 1. Everything else on the deal is on track.',
      modules: ['Your workflow, step by step', 'Roles and approvals', 'Files and sign-offs in one place', 'WhatsApp and email alerts', 'Razorpay or Paytm payments'],
      href: '/contact',
      linkLabel: 'Tell us what you run',
      screen: {
        src: '/custom/deal.png',
        alt: 'DealPulse, a custom deal tracker: the gates a deal has passed, what is left for the next one, and the key numbers',
        width: 1381,
        height: 762,
        caption: 'DealPulse / Deal tracker',
      },
    },
  ] satisfies System[],
};

export const turn = {
  up: 'Back office',
  down: 'Front of house',
  line: 'That was the back office. Now step round to the front.',
};

export const front = {
  title: 'The side your customers see.',
  intro:
    'People look you up on their phone before they walk in. We build what they find: sites, stores and channels that look like you and open fast on any phone.',
  offers: [
    { name: 'Premium static websites', line: 'A fast, good-looking site we host and keep up to date. For places that simply need to look right.', href: '/website-solutions/premium-static-websites' },
    { name: 'Custom web design', line: 'Bookings, patient logins and dashboards, built into the site itself.', href: '/website-solutions/custom-web-design' },
    { name: 'eCommerce', line: 'Shopify or custom stores, with payments, stock and a checkout that doesn’t lose people.', href: '/website-solutions/ecommerce-development' },
    { name: 'Brand management', line: 'Reels, visuals and your social channels, looked after every month.', href: '/growth-solutions/brand-management' },
  ],
  workTitle: 'Some shopfronts we’ve built.',
  workNote: 'Every one of these is live. Open any of them on your phone.',
};

export const work: Work[] = [
  { name: 'Lumen Clinic', kind: 'Clinics', sector: 'Dermatology clinic', city: 'Patna', built: ['Website', 'Bookings', 'Patient portal'], url: 'https://lumen-clinic.vercel.app/', image: '/portfolio/clinic.jpg' },
  { name: 'Baaroq', kind: 'Food and cafés', sector: 'Café', city: 'Mumbai', built: ['Website', 'Table reservations', 'Dashboard'], url: 'https://baaroq-mumbai.vercel.app/', image: '/portfolio/barooq.jpg' },
  { name: 'Caelum', kind: 'Food and cafés', sector: 'Fine dining', city: 'Patna', built: ['Website', 'Order management', 'Dashboard'], url: 'https://caelum-patna.vercel.app/', image: '/portfolio/caelum.jpg' },
  { name: 'SunBliss Hotel', kind: 'Hotels', sector: 'Hotel', city: 'Patna', built: ['Website', 'Room booking', 'Dashboard'], url: 'https://sunblisspatna.vercel.app/', image: '/portfolio/sunbliss.jpg' },
  { name: 'Make My Day Café', kind: 'Food and cafés', sector: 'Coffee shop', built: ['Static website', 'Menu updates', 'Local SEO'], url: 'https://make-my-day-cafe.vercel.app/', image: '/portfolio/cafe coffee.jpg' },
  { name: 'Muscle Fitness Gym', kind: 'Fitness', sector: 'Fitness club', built: ['Website', 'Memberships', 'Class bookings'], url: 'https://muscle-fitness-gym.vercel.app/', image: '/portfolio/gym.jpg' },
  { name: 'St. Karen’s School', kind: 'Schools', sector: 'Secondary school', built: ['Website', 'Gallery and news', 'School dashboard'], url: 'https://stkarens.vercel.app/', image: '/portfolio/stkarens.jpg' },
  { name: 'SG International', kind: 'Hotels', sector: 'Hotel', built: ['Website', 'Room booking', 'Dashboard'], url: 'https://sg-international.vercel.app/', image: '/portfolio/sg inter.jpg' },
  { name: 'EduRise', kind: 'Schools', sector: 'Coaching centre', built: ['Website', 'Admissions', 'Local SEO'], url: 'https://edurise-neon.vercel.app/', image: '/portfolio/edurise.jpg' },
];

export const compare = {
  title: 'Off-the-shelf software was built for someone else’s counter.',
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
    { name: 'Talk', line: 'Fifteen minutes on how your counter runs today. Who answers, what gets written down, where it gets lost.' },
    { name: 'Plan', line: 'A written scope and a fixed price, agreed before anything gets built.' },
    { name: 'Build', line: 'Built in milestones. You see each one working before we start the next.' },
    { name: 'Launch', line: 'Your staff start on day one, with their roles already set.' },
    { name: 'Grow', line: 'Add the next workflow when you need it. The code and the data stay yours.' },
  ],
};

export const voices = {
  title: 'Heard at the counter.',
  note: 'Placeholder, awaiting a verified quote',
  items: [
    { role: 'Clinic owner', quote: 'A verified quote from a clinic client goes here: what changed in the first month without the paper register.', placeholder: true },
    { role: 'Business owner', quote: 'A verified quote from a custom system client goes here: what the team stopped chasing.', placeholder: true },
    { role: 'Restaurant owner', quote: 'A verified quote from a restaurant goes here: a Saturday night with the kitchen screen.', placeholder: true },
  ] satisfies Voice[],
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
      a: 'Yes. Once the project is paid for, or your monthly contract completes its term, the domain, the code and every database record are yours.',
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

export const shutter = {
  line: 'The shutter’s down. The calendar isn’t.',
  sub: 'Fifteen minutes, on a call or on WhatsApp. Tell us how your counter runs today and we’ll tell you what we’d build.',
  whatsapp: 'WhatsApp us',
  colophon: 'Set in Chubbo, Switzer and JetBrains Mono. Built in Mumbai.',
};

export const notFound = {
  title: 'This shutter’s down.',
  body: 'The page you wanted isn’t here, or it moved. The main counter is open.',
  back: 'Back to the main counter',
  more: 'Or go straight to a system',
};
