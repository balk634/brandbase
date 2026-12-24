// Copy and data for the inner pages. One typed object per page; components never hold copy.
// Same rules as data/site.ts: sentence case, no em or en dashes, no invented metrics or quotes.
import { site, systems } from './site';

// ---------- Shared shapes ----------

/** The top of an inner page: what it is called, where it sits, and what it says first. */
export type PageHero = {
  where: string; // the section name shown beside the logo
  crumb: { label: string; href?: string }[];
  title: string;
  intro: string;
  ledger?: { k: string; v: string }[];
};


type Screen = { src: string; alt: string; width: number; height: number; caption: string };

export type PlanOption = {
  id: string;
  label: string;
  billing: string;
  summary: string;
  details: string[];
};

type PlatformOption = {
  label: string;
  fit: string;
  note: string;
  highlights: string[];
};

/** Every back-office (system) page is one of these. Clinic is the reference; variants adapt per context. */
export type SystemPage = {
  path: string;
  meta: { title: string; description: string };
  hero: PageHero;
  modules: {
    title: string;
    intro: string;
    planOptions?: PlanOption[];
    platforms?: PlatformOption[];
    items: { name: string; line: string; inside: [string, string] }[];
    screen: Screen;
  };
  /** A look at the running product, with a link to its live demo. Placeholder screens show an empty frame until the file is added. */
  demo?: {
    href: string;
    host: string;
    screens: (Screen & { name: string; placeholder?: boolean; strip?: boolean })[]; // strip: drawn full width, cut to its top third
  };
  fit: { title: string; yesTitle: string; yes: string[]; noTitle: string; no: string[] };
  steps: {
    title: string;
    facts: { k: string; v: string }[];
    items: { name: string; line: string }[];
  };
  faq: { title: string; note: string; items: { q: string; a: string }[] };
};

const clinicSystem = systems.items.find((s) => s.id === 'clinic')!;
const restaurantSystem = systems.items.find((s) => s.id === 'restaurant')!;

// ---------- Clinic system (reference page for every system page) ----------

export const clinic: SystemPage = {
  path: '/medbase',
  meta: {
    title: 'MedBase clinic management software for India | BrandBase',
    description:
      'MedBase runs general, skin, hair and dental clinics: live queue, tooth charts, billing, medicine stock, WhatsApp recalls and a patient portal.',
  },
  hero: {
    where: 'Clinic system',
    crumb: [{ label: 'Home', href: '/' }, { label: 'Systems' }, { label: 'Clinic system' }],
    title: 'The front desk, without the register.',
    intro:
      'MedBase runs the clinic from one place: the live queue, visit records, bills, medicine stock and WhatsApp messages. Made for general, skin, hair and dental clinics, and fitted to how yours already works.',
  },
  modules: {
    title: 'What’s inside.',
    intro: 'Nine parts on one database. Start with the ones you need and switch on the rest when the clinic is ready.',
    items: [
      { name: 'Live queue', line: 'Waiting, with the doctor, at billing, done. Every screen in the clinic updates on its own.', inside: ['Live waiting board', 'Status per patient'] },
      { name: 'Appointments', line: 'Patients book online or at the desk. Each doctor’s hours, weekly offs and leave are checked first.', inside: ['No double bookings', 'Follow-up list'] },
      { name: 'Visit records', line: 'Past visits, diagnoses, prescriptions and procedures in one timeline, with vitals and signed consent.', inside: ['Digital prescriptions', 'Consent signatures'] },
      { name: 'Billing and accounts', line: 'The bill is ready when the consult ends. Cash, UPI, card, split or part payments, and an end of day tally.', inside: ['Razorpay online', 'Dues never lost'] },
      { name: 'Pharmacy stock', line: 'Every batch and expiry date tracked. Prescribed medicines come off the oldest batch first.', inside: ['Batch and expiry', 'Automatic deduction'] },
      { name: 'WhatsApp and reviews', line: 'Confirmations, receipts, prescriptions, recalls and birthday offers go out on their own. Unhappy feedback reaches you before Google.', inside: ['Automatic messages', 'Review routing'] },
      { name: 'Patient app', line: 'Patients open it from a link or the QR on their receipt to see visits, pay dues and book.', inside: ['No password', 'English, Hindi, Marathi'] },
      { name: 'Staff and payroll', line: 'Selfie and location check-in, leave that blocks the doctor’s slots, and salaries worked out each month.', inside: ['Doctor is in badge', 'Monthly payroll'] },
      { name: 'Branches and permissions', line: 'Every branch under one account. You decide who can void a bill, export data or edit notes.', inside: ['Audit trail', 'Your accent colour'] },
    ],
    screen: clinicSystem.screen,
  },
  demo: {
    href: 'https://medbase.brandbase.in',
    host: 'medbase.brandbase.in',
    screens: [
      { ...clinicSystem.screen, name: 'Live queue' },
      { src: '/images/products/medbase/consultation.png', alt: 'MedBase consultation screen: patient details, medical history and allergies, prescribed medicines with intake timings, and a dental tooth chart', width: 1751, height: 953, caption: 'MedBase / Consultation', name: 'Consultation' },
      { src: '/images/products/medbase/invoice.png', alt: 'MedBase invoice: medicines and procedures, totals, payment ledger, past bills and a QR code for the patient portal', width: 1743, height: 947, caption: 'MedBase / Invoice', name: 'Invoice' },
      { src: '/images/products/medbase/patient-portal.png', alt: 'MedBase patient portal: past visits with doctor’s notes, prescriptions, services and the paid invoice', width: 1733, height: 952, caption: 'MedBase / Patient portal', name: 'Patient portal' },
    ],
  },
  fit: {
    title: 'Who it’s for.',
    yesTitle: 'Built for',
    yes: [
      'Solo doctors and multi-doctor practices',
      'General, skin, hair and dental clinics, one branch or several',
      'Desks still running on a paper register, Excel and manual WhatsApp',
      'Owners who want to see the day’s collections without asking',
    ],
    noTitle: 'Not built for',
    no: ['Hospitals with wards, admissions and operating theatres', 'Anyone shopping for email marketing software'],
  },
  steps: {
    title: 'From register to system.',
    facts: [
      { k: 'We reply', v: 'Within 24 hours' },
      { k: 'Build time', v: '14 to 28 days' },
      { k: 'Specialities', v: 'General, skin, hair, dental' },
      { k: 'Staff training', v: 'One to one' },
    ],
    items: [
      { name: 'Map', line: 'We sit with your desk and your doctor and write down how a visit really moves: check-in, consult, bill, medicine.' },
      { name: 'Fit', line: 'We set up MedBase with your fees, charts, staff roles and permissions, in your clinic’s colour.' },
      { name: 'Connect', line: 'Your website booking, WhatsApp messages, Razorpay and your Google review link are wired in.' },
      { name: 'Hand over', line: 'We bring your old patient list across, train your staff, and watch a live morning with you.' },
    ],
  },
  faq: {
    title: 'Clinic questions.',
    note: 'Something else? Call us and ask the people who’ll build it.',
    items: [
      { q: 'Can I try it before we talk?', a: 'Yes. Open the demo at medbase.brandbase.in and move a few patients through a sample clinic. Then call us with what yours does differently.' },
      { q: 'Can you move our patient list over from Excel?', a: 'Yes. Send us the sheet. We clean it up and bring your patients and their past visits into MedBase before you go live.' },
      { q: 'Can patients use it themselves?', a: 'Yes. Each patient gets a link or a QR on their receipt. They see their visits and prescriptions, pay dues and book or move appointments, in English, Hindi or Marathi. No password to remember.' },
      { q: 'Do you charge per doctor or per login?', a: 'No. Add a doctor and the bill stays the same.' },
      { q: 'How much does MedBase cost?', a: 'Pricing starts at ₹3,999 a month. Talk to us and we’ll work out the number for your clinic.' },
      { q: 'Is patient data safe?', a: 'Your records sit in their own encrypted database, backed up every day. Each staff member sees only what you allow, and every change is logged with who made it.' },
    ],
  },
};

// ---------- Restaurant system ----------

export const restaurant: SystemPage = {
  path: '/foodbase',
  meta: {
    title: 'Foodbase restaurant POS and management software | BrandBase',
    description:
      'Foodbase runs table bookings, commission-free delivery and pickup orders, a kitchen screen, dine-in billing and sales reports from one place. Built in Mumbai.',
  },
  hero: {
    where: 'Restaurant system',
    crumb: [{ label: 'Home', href: '/' }, { label: 'Systems' }, { label: 'Restaurant system' }],
    title: 'The kitchen, without the paper slips.',
    intro:
      'Foodbase puts table bookings, your own delivery and pickup orders, the kitchen screen and dine-in billing in one place. No commission on orders, and the floor and the pass read from the same board.',
  },
  modules: {
    title: 'What’s inside.',
    intro: 'Six parts on one database. It runs on any tablet, laptop or phone your floor already uses.',
    items: [
      { name: 'Table bookings', line: 'Guests pick a date, time and party size from your real availability, on your site or ours. They change or cancel from the link in their email.', inside: ['Embeddable form', 'Holidays blocked off'] },
      { name: 'Online orders', line: 'Delivery and pickup from your own menu, with no commission. Pay with Razorpay or on arrival, then follow the order live.', inside: ['Delivery radius check', 'Promo codes'] },
      { name: 'Kitchen display', line: 'Orders land on a kitchen screen, dish by dish. Cooks mark each one cooking or ready.', inside: ['Per dish status', 'Any screen'] },
      { name: 'Dine-in billing', line: 'Open a table or a walk-in, add items to the bill and settle at the counter.', inside: ['Floor and tables', 'Walk-ins too'] },
      { name: 'Menu and stock', line: 'Change dishes, prices and photos any time. Set a daily limit and a dish sells out on its own.', inside: ['Daily stock limits', 'Photos and prices'] },
      { name: 'Reports and alerts', line: 'Revenue, orders, bookings and repeat guests, ready to download. Every new order and booking pings you on Telegram.', inside: ['CSV export', 'Telegram alerts'] },
    ],
    screen: restaurantSystem.screen,
  },
  demo: {
    href: 'https://foodbase.brandbase.in',
    host: 'foodbase.brandbase.in',
    screens: [
      { ...restaurantSystem.screen, name: 'POS and tables' },
      { src: '/images/products/foodbase/kitchen-display.png', alt: 'Foodbase kitchen display: tickets in prep with each dish, notes and timers', width: 1381, height: 762, caption: 'Foodbase / Kitchen display', name: 'Kitchen display' },
      { src: '/images/products/foodbase/orders.png', alt: 'Foodbase orders list across dine-in, delivery and pickup, with payment and stage', width: 1382, height: 762, caption: 'Foodbase / Orders', name: 'Orders' },
      { src: '/images/products/foodbase/analytics.png', alt: 'Foodbase analytics: revenue, orders per day, top dishes and bookings', width: 1382, height: 762, caption: 'Foodbase / Analytics', name: 'Analytics' },
    ],
  },
  fit: {
    title: 'Who it’s for.',
    yesTitle: 'Built for',
    yes: [
      'Independent restaurants, cafés, cloud kitchens and bakeries',
      'Owners tired of paying commission on every online order',
      'Kitchens replacing paper tickets with a live screen',
      'Groups running more than one outlet',
    ],
    noTitle: 'Not built for',
    no: [
      'Big chains already bound to Petpooja or POSist',
      'Outlets that need a specific cash register hardware integration',
    ],
  },
  steps: {
    title: 'From tickets to kitchen screen.',
    facts: [
      { k: 'We reply', v: 'Within 24 hours' },
      { k: 'Build time', v: '14 to 28 days' },
      { k: 'Commission', v: 'None on your orders' },
      { k: 'Hardware needed', v: 'Any tablet or phone' },
    ],
    items: [
      { name: 'Map', line: 'We study your kitchen stations, menu, table layout and how orders move from the floor to the pass.' },
      { name: 'Fit', line: 'We load your menu, photos, prices, tables, opening hours and delivery radius.' },
      { name: 'Connect', line: 'Razorpay, booking emails, Telegram alerts and the booking form on your website are wired in.' },
      { name: 'Hand over', line: 'We set up the kitchen screen, run test orders and train your floor and kitchen before service.' },
    ],
  },
  faq: {
    title: 'Restaurant questions.',
    note: 'Running a busy service? Call us and ask how we set up your pass.',
    items: [
      { q: 'How much does Foodbase cost?', a: 'Pricing starts at ₹2,499 a month. Talk to us and we’ll work out the number for your restaurant.' },
      { q: 'Can I try it before we talk?', a: 'Yes. Open the demo at foodbase.brandbase.in, take an order at a table and watch it reach the kitchen screen.' },
      { q: 'Do you take a cut of online orders?', a: 'No. Customers order from your own menu and pay through Razorpay or on delivery. There is no commission per order.' },
      { q: 'Can guests change a booking?', a: 'Yes. Every booking email carries a link to check, move or cancel it. No account or password needed.' },
      { q: 'Do we need specific POS hardware?', a: 'No. Foodbase runs on any tablet, laptop or phone. You don’t need to buy POS terminals.' },
      { q: 'We run more than one outlet. Does that work?', a: 'Yes. Each outlet gets its own data and logins, and you see all of them from one dashboard.' },
    ],
  },
};

// ---------- Custom systems ----------

const customSystem = systems.items.find((s) => s.id === 'custom')!;

/** A deal tracker we built, shown as an example (no client or product names). Used on custom systems. */
const dealTrackerScreens: NonNullable<SystemPage['demo']>['screens'] = [
  { ...customSystem.screen, name: 'One deal' },
  { src: '/images/products/custom/conversation.png', alt: 'Custom deal tracker conversation log, with the assistant answering a question about a warning', width: 1381, height: 762, caption: 'Deal tracker / Conversation', name: 'Conversation, with the assistant' },
  { src: '/images/products/custom/board.png', alt: 'Custom deal tracker board: deals sorted by gate, from pre-deal to post-M&A', width: 1378, height: 766, caption: 'Deal tracker / All deals', name: 'All deals', strip: true },
];

export const customSystems: SystemPage = {
  path: '/custom-systems',
  meta: {
    title: 'Custom software, CRMs and B2B systems | BrandBase',
    description:
      'Management systems, CRMs, customer and staff apps, and B2B software, built from a blank page around how your business works. No per-user fees.',
  },
  hero: {
    where: 'Custom systems',
    crumb: [{ label: 'Home', href: '/' }, { label: 'Systems' }, { label: 'Custom systems' }],
    title: 'Software built around your business.',
    intro:
      'Management systems, CRMs, apps for your customers and staff, and B2B software for the businesses you sell to. Built from a blank page around how you already work, not bent to fit a template. The code and data are yours.',
  },
  modules: {
    title: 'What we build.',
    intro: 'Every system is built for one business, so no two are the same. These are the kinds of software and the parts most of them share.',
    items: [
      { name: 'Management systems', line: 'Operations, stock, orders, dispatch, staff and accounts, in one system instead of five spreadsheets.', inside: ['Your own workflow', 'One database'] },
      { name: 'CRM', line: 'Leads, follow-ups, quotes and the sales pipeline, set up the way your team actually sells.', inside: ['Follow-up reminders', 'Quotes and deals'] },
      { name: 'Customer and staff apps', line: 'Apps your customers use to book, order and track, and your team uses in the field. They open on any phone.', inside: ['Works on any phone', 'Your branding'] },
      { name: 'B2B software', line: 'Portals for your dealers, distributors and clients: their own login, their prices, their orders and invoices.', inside: ['Per-client pricing', 'Orders and invoices'] },
      { name: 'Roles and approvals', line: 'Who can see, change and approve what, with every change logged against the person who made it.', inside: ['Approval rules', 'Audit trail'] },
      { name: 'WhatsApp and email alerts', line: 'Customers, clients and staff hear what they need to, when they need to, without anyone typing it.', inside: ['Automatic messages', 'Reminders when stuck'] },
      { name: 'Payments', line: 'Collect or record payments through Razorpay or Paytm, with receipts sent on their own.', inside: ['Razorpay or Paytm', 'Receipts sent'] },
      { name: 'Dashboards and reports', line: 'What is next, what is stuck and how the business is doing, on any phone or laptop.', inside: ['Live dashboard', 'Monthly reports'] },
      { name: 'Your existing tools', line: 'We connect the tools you already use and bring your old data across, so nothing starts from zero.', inside: ['Stack integrations', 'Data brought across'] },
    ],
    screen: customSystem.screen,
  },
  demo: {
    href: '/contact',
    host: 'A custom system',
    screens: [
      { src: '/images/products/custom/hiring-board.png', alt: 'Custom recruiting system: hiring progress for a role, a chart comparing recruiters, and the candidate messages waiting for approval', width: 1826, height: 952, caption: 'Recruiting system / Overview', name: 'Recruiting desk' },
      ...dealTrackerScreens,
    ],
  },
  fit: {
    title: 'Who it’s for.',
    yesTitle: 'Built for',
    yes: [
      'Businesses running on spreadsheets, WhatsApp groups and email',
      'Teams that have outgrown off-the-shelf software, or never fitted it',
      'Companies selling to other businesses: dealers, distributors and clients',
      'Any business MedBase and Foodbase don’t cover',
    ],
    noTitle: 'Not built for',
    no: ['Teams happy with an off-the-shelf tool that already fits', 'A website with no system behind it (see our websites)'],
  },
  steps: {
    title: 'From idea to working software.',
    facts: [
      { k: 'We reply', v: 'Within 24 hours' },
      { k: 'Price', v: 'Fixed, before work starts' },
      { k: 'Staff logins', v: 'No per-user fees' },
    ],
    items: [
      { name: 'Map', line: 'We sit with the people who will use it and write down how the work really moves today, and where it breaks.' },
      { name: 'Design', line: 'We lay out the screens, roles and steps around that, and you see them before anything is built.' },
      { name: 'Build', line: 'We build it in milestones, then wire in alerts, payments and the tools you already use.' },
      { name: 'Hand over', line: 'We bring your existing data across, train your team and include two rounds of changes once you are using it.' },
    ],
  },
  faq: {
    title: 'Custom system questions.',
    note: 'Not sure if what you need can be built? Call us and describe how your business runs.',
    items: [
      { q: 'What kind of software can you build?', a: 'Management systems, CRMs, apps for customers and staff, and B2B software such as dealer and client portals. If your business runs on it, we can build it around how you work.' },
      { q: 'Can you build B2B software?', a: 'Yes. Portals where your dealers, distributors or clients log in, see their own prices, place orders and download invoices, connected to the system your team uses.' },
      { q: 'How much does it cost?', a: 'It depends on what the software does, the data it holds and what it connects to. Talk to us: after a 15 minute call we give you a fixed price before any work starts.' },
      { q: 'Do you charge per user?', a: 'No. Add as many logins as you need.' },
      { q: 'Who owns the software?', a: 'You do. The code and the data are yours.' },
      { q: 'What if our needs change later?', a: 'Two rounds of changes are included after hand over. After that we keep building with you as the business grows.' },
    ],
  },
};

// ---------- Premium static websites ----------

export const staticSites: SystemPage = {
  path: '/website-solutions/premium-static-websites',
  meta: {
    title: 'Premium static websites on monthly or annual plans | BrandBase',
    description:
      'Fast custom static websites with zero upfront cost, local SEO foundations, managed hosting and ongoing edits on a monthly or annual plan. Built in Mumbai.',
  },
  hero: {
    where: 'Static websites',
    crumb: [{ label: 'Home', href: '/' }, { label: 'Websites' }, { label: 'Static websites' }],
    title: 'A fast website, without the upfront bill.',
    intro:
      'A custom-designed static website on a monthly or annual plan. We design it, host it, set up your local search signals and update it whenever you send a change.',
    ledger: [
      { k: 'Launch', v: 'Under 14 business days' },
      { k: 'Billing', v: 'Monthly or annual' },
      { k: 'Upfront fee', v: 'None' },
    ],
  },
  modules: {
    title: 'What’s inside.',
    intro: 'Everything a local business needs to look right online and stay maintained without touching a dashboard.',
    planOptions: [
      {
        id: 'monthly',
        label: 'Monthly plan',
        billing: 'Pay month to month',
        summary: 'No long-term contract lock-in. Design, managed hosting, SSL and ongoing edits are included.',
        details: ['Cancel anytime', 'Hosting and DNS managed', 'Domain stays in your name'],
      },
      {
        id: 'annual',
        label: 'Annual plan',
        billing: 'Save with annual billing',
        summary: 'Predictable yearly billing covering the static build, search schema, analytics and updates.',
        details: ['Lower annual cost', 'Weekly performance upkeep', 'Two free design revisions'],
      },
      {
        id: 'buyout',
        label: '12-month buyout',
        billing: 'Own the code after a year',
        summary: 'Once you complete 12 months on the subscription, buy out the source code at a discounted rate.',
        details: ['Discounted buyout rate', 'Full code transfer', 'Zero platform lock-in'],
      },
    ],
    items: [
      { name: 'Logo and guidelines', line: 'A logo, colour palette and typography system tailored to your business from day one.', inside: ['Logo included', 'Brand guidelines'] },
      { name: 'Static page build', line: 'Clean static code with no heavy WordPress plugins, built to open quickly on any phone.', inside: ['Mobile responsive', 'Two free revisions'] },
      { name: 'Google and AI search', line: 'Local SEO foundations and structured schema so search tools read your hours and services.', inside: ['Local SEO', 'Monthly analytics'] },
      { name: 'Forms and forwarding', line: 'Newsletter sign-ups and contact forms wired to forward leads straight to your inbox.', inside: ['Contact forms', 'Email forwarding'] },
      { name: 'Managed hosting', line: 'Hosting setup, SSL, DNS and branded business email sorted for you; domain billed at cost.', inside: ['Hosting setup', 'Business email'] },
      { name: 'Ongoing upkeep', line: 'Security patches, maintenance and copy or photo updates handled when you reach out.', inside: ['Security patches', 'Direct support'] },
    ],
    screen: {
      src: '/images/work/2026-12/make-my-day.jpg',
      alt: 'Make My Day Café static website built by BrandBase',
      width: 1920,
      height: 912,
      caption: 'Make My Day Café / Live site',
    },
  },
  fit: {
    title: 'Who it’s for.',
    yesTitle: 'Built for',
    yes: [
      'Local service businesses, consultants and new startups',
      'Owners preserving cash flow on a monthly or annual plan',
      'Solo professionals who want a sharp website live in under two weeks',
      'Teams who prefer sending edits directly over managing a CMS',
    ],
    noTitle: 'Not built for',
    no: [
      'Large stores with thousands of products',
      'Businesses needing custom logins or web applications',
    ],
  },
  steps: {
    title: 'From kickoff to live in two weeks.',
    facts: [
      { k: 'We reply', v: 'Within 24 hours' },
      { k: 'Launch time', v: 'Under 14 business days' },
      { k: 'Revisions', v: '2 rounds included' },
      { k: 'Billing', v: 'Monthly or yearly' },
    ],
    items: [
      { name: 'Discover', line: 'We map your offers, audience and what visitors need to see first.' },
      { name: 'Design', line: 'We set page hierarchy, messaging, colours and logo guidelines.' },
      { name: 'Build', line: 'We write the static site, wire forms and tracking, and check every screen size.' },
      { name: 'Care', line: 'We launch on managed hosting and handle updates, patches and monthly reports.' },
    ],
  },
  faq: {
    title: 'Static website questions.',
    note: 'Want to launch without a large upfront invoice? Call us and ask.',
    items: [
      { q: 'What is the minimum contract length?', a: 'There is no long-term lock-in on the monthly plan. Pay month to month or save with an annual plan, and cancel anytime. Cancelling within the first 12 months does not include source code ownership.' },
      { q: 'Can we switch to a one-time buyout later?', a: 'Yes. After 12 months on the subscription, you can buy out the source code at a discounted rate and own everything outright.' },
      { q: 'Do we own our domain name?', a: 'Yes. We either help you buy it in your name or manage it for you. You remain the sole owner of the domain at all times.' },
      { q: 'How long does it take to go live?', a: 'Under 14 business days from kickoff to launch, depending on how quickly your logo, copy and photos are ready.' },
    ],
  },
};

// ---------- Custom web design ----------

export const customWeb: SystemPage = {
  path: '/website-solutions/custom-web-design',
  meta: {
    title: 'Custom web design with bookings, CMS and portals | BrandBase',
    description:
      'Bespoke Next.js websites built around your business with live bookings, dynamic CMS editing, patient or client portals and search schema. Built in Mumbai.',
  },
  hero: {
    where: 'Custom web design',
    crumb: [{ label: 'Home', href: '/' }, { label: 'Websites' }, { label: 'Custom web design' }],
    title: 'Custom sites wired to how you work.',
    intro:
      'Custom Next.js websites designed from scratch with built-in appointment booking, dynamic CMS pages, lead capture and structured search schema.',
  },
  modules: {
    title: 'What’s inside.',
    intro: 'Custom UI, clean Next.js code and real business plumbing, all owned by you from day one.',
    items: [
      { name: 'Brand and UI design', line: 'Logo, brand guidelines and bespoke interface design built around your goals.', inside: ['Logo and kit', 'Custom UI design'] },
      { name: 'Booking and portals', line: 'Integrated appointment calendars, login portals and dynamic portfolios wired into your flow.', inside: ['Booking engine', 'Client logins'] },
      { name: 'Dynamic CMS', line: 'Edit text, photos and new pages yourself without touching code or breaking layouts.', inside: ['Self-edit CMS', 'Custom fields'] },
      { name: 'Search and analytics', line: 'Structured schema for Google and AI search, paired with weekly and monthly traffic reports.', inside: ['Schema markup', 'Traffic reports'] },
      { name: 'CRM-ready leads', line: 'Contact forms, newsletter capture and automated email forwarding wired from day one.', inside: ['Lead capture', 'Email forwarding'] },
      { name: 'Hosting and care', line: 'Free hosting setup, branded email configuration, two free revisions and monthly support plans.', inside: ['Two free revisions', 'Support plans'] },
    ],
    screen: {
      src: '/images/work/2026-12/lumen.jpg',
      alt: 'Lumen Clinic custom website with online booking and patient portal',
      width: 1920,
      height: 912,
      caption: 'Lumen Clinic / Live site',
    },
  },
  fit: {
    title: 'Who it’s for.',
    yesTitle: 'Built for',
    yes: [
      'Established businesses, clinics and agencies scaling operations',
      'Teams needing custom bookings, portals or dynamic portfolios',
      'Owners wanting full code and domain ownership from day one',
      'Brands looking for one long-term partner across site and systems',
    ],
    noTitle: 'Not built for',
    no: [
      'Anyone shopping for a quick weekend template',
      'Projects with no defined goals or timeline',
    ],
  },
  steps: {
    title: 'From brief to live website.',
    facts: [
      { k: 'We reply', v: 'Within 24 hours' },
      { k: 'Build time', v: '14 to 28 days' },
      { k: 'Revisions', v: '2 rounds included' },
      { k: 'Stack', v: 'Next.js and headless CMS' },
    ],
    items: [
      { name: 'Discover', line: 'We map business logic, user flows, integrations and technical requirements first.' },
      { name: 'Design', line: 'We craft original UI layouts and brand guidelines away from generic templates.' },
      { name: 'Build', line: 'We build in clean Next.js code with your CMS, bookings and lead capture connected.' },
      { name: 'Launch', line: 'We test across phones and desktops, set up analytics and hand over with support.' },
    ],
  },
  faq: {
    title: 'Custom web questions.',
    note: 'Need bookings, logins or a custom integration? Tell us what the site has to do.',
    items: [
      { q: 'How long does a custom website take to build?', a: 'Typically 14 to 28 days from kickoff to launch, depending on page count, integration depth and review turnaround.' },
      { q: 'Do we need to provide copy and photos?', a: 'We can work with what you already have, or add copywriting and photography support onto the scope if you need them.' },
      { q: 'Can our team edit the site after launch?', a: 'Yes. We set up a dynamic CMS tailored to your pages so staff can update copy, images and posts without touching code.' },
      { q: 'What if we need changes after the two free revisions?', a: 'Additional revisions are billed at our standard hourly rate. Most teams settle the design within the two included rounds.' },
    ],
  },
};

// ---------- eCommerce ----------

export const ecommerce: SystemPage = {
  path: '/website-solutions/ecommerce-development',
  meta: {
    title: 'eCommerce development: Shopify and custom stores | BrandBase',
    description:
      'Custom online stores on Shopify, WooCommerce or Next.js with UPI and card checkout, live inventory sync and shipping labels. Built in Mumbai by BrandBase.',
  },
  hero: {
    where: 'eCommerce',
    crumb: [{ label: 'Home', href: '/' }, { label: 'Websites' }, { label: 'eCommerce' }],
    title: 'Online stores built to finish checkout.',
    intro:
      'Custom Shopify, WooCommerce or headless Next.js stores with clean product pages, gateway checkout, live inventory sync and automated shipping labels.',
  },
  modules: {
    title: 'What’s inside.',
    intro: 'From storefront UI to inventory, shipping labels and product CMS, built to run cleanly from ten SKUs upwards.',
    platforms: [
      {
        label: 'Shopify',
        fit: 'Best for fast launches',
        note: 'Clean custom themes paired with Shopify inventory, coupons, automated shipping labels and gateway checkout.',
        highlights: ['10 to 500+ SKUs', 'UPI and cards ready', 'Fast order admin'],
      },
      {
        label: 'WooCommerce',
        fit: 'For WordPress catalogues',
        note: 'Custom category structure, checkout rules and scheduled backups tailored for stores running on WooCommerce.',
        highlights: ['Product CMS included', 'Google Shopping SEO', 'Automated backups'],
      },
      {
        label: 'Headless Next.js',
        fit: 'Up to 10,000+ SKUs',
        note: 'Bespoke Next.js storefronts backed by headless Shopify, Saleor or Medusa when speed and checkout control lead.',
        highlights: ['Full UI freedom', 'Saleor or Medusa core', 'Live channel sync'],
      },
    ],
    items: [
      { name: 'Storefront and logo', line: 'Complete logo, brand rules and custom storefront screens built for mobile shoppers.', inside: ['Brand guidelines', 'Custom store UI'] },
      { name: 'Payment and coupons', line: 'UPI, cards and wallets through Razorpay, Stripe or the gateway you already use, plus discount codes and seasonal offers.', inside: ['UPI and cards', 'Discount rules'] },
      { name: 'Inventory and shipping', line: 'Real-time stock sync across channels with automated shipping rates and label printing.', inside: ['Live stock sync', 'Shipping labels'] },
      { name: 'Product CMS', line: 'Add products, categories and journal posts yourself without touching code.', inside: ['Shopify or headless', 'Category CMS'] },
      { name: 'Search and tracking', line: 'Google Shopping SEO, AI search schema, conversion tracking and monthly reports.', inside: ['Shopping SEO', 'Monthly reports'] },
      { name: 'Security and backups', line: 'PCI-compliant checkout, SSL, automated backups, two free revisions and ongoing care.', inside: ['SSL and backups', 'Two free revisions'] },
    ],
    screen: {
      src: '/images/work/2026-12/caelum.jpg',
      alt: 'Caelum storefront and order management build by BrandBase',
      width: 1920,
      height: 912,
      caption: 'Caelum / Order management',
    },
  },
  fit: {
    title: 'Who it’s for.',
    yesTitle: 'Built for',
    yes: [
      'Brands launching their first store or leaving a marketplace',
      'Retailers with ten products or ten thousand, physical or digital',
      'Founders who want full ownership and control over their store',
      'Teams wanting a mobile checkout without theme clutter',
    ],
    noTitle: 'Not built for',
    no: [
      'Businesses needing a simple brochure site with no checkout',
      'Sellers staying solely on Amazon or Etsy',
    ],
  },
  steps: {
    title: 'From catalogue to live checkout.',
    facts: [
      { k: 'We reply', v: 'Within 24 hours' },
      { k: 'Build time', v: '4 to 8 weeks' },
      { k: 'Platforms', v: 'Shopify, Woo, Next.js' },
      { k: 'Revisions', v: '2 rounds included' },
    ],
    items: [
      { name: 'Discover', line: 'We map your SKU range, margins, shipping rules and how buyers pick products.' },
      { name: 'Prototype', line: 'We design mobile-first product pages and a short, clear checkout flow.' },
      { name: 'Build', line: 'We build on Shopify, WooCommerce or headless Next.js with Saleor or Medusa.' },
      { name: 'Hand over', line: 'We test payments, set up analytics and train your team on managing products and stock.' },
    ],
  },
  faq: {
    title: 'Storefront questions.',
    note: 'Planning an online store or moving off a slow theme? Call us and talk through your catalogue.',
    items: [
      { q: 'Which eCommerce platforms do you build on?', a: 'We build on Shopify, WooCommerce, or custom Next.js storefronts backed by headless engines like Shopify, Saleor or Medusa.' },
      { q: 'How many products can the store handle?', a: 'From 10 products up to 10,000+ SKUs, with fast catalogue pages and live inventory sync.' },
      { q: 'Can we manage products and orders ourselves?', a: 'Yes. We set up a product CMS where your team can add items, adjust prices and handle orders without writing code.' },
      { q: 'Do you set up payment gateways and testing?', a: 'Yes. We connect Razorpay, Stripe, PayPal or the gateway you already use, then run full test orders before launch.' },
    ],
  },
};

// ---------- Brand management ----------

export const brand: SystemPage = {
  path: '/growth-solutions/brand-management',
  meta: {
    title: 'Brand management, reels and social channels | BrandBase',
    description:
      'Visual identity kits in Figma, short-form reels from your phone clips, pre-approved monthly calendars and channel care. Built in Mumbai by BrandBase.',
  },
  hero: {
    where: 'Brand management',
    crumb: [{ label: 'Home', href: '/' }, { label: 'Growth', href: '/growth' }, { label: 'Brand management' }],
    title: 'One look, everywhere people see you.',
    intro:
      'We design a kit for your business and put it on everything, from the signboard to Sunday’s reel. Then we keep it that way, every month.',
    ledger: [
      { k: 'Month one', v: 'Audit and Figma kit' },
      { k: 'Sign-off', v: 'Pre-approved calendars' },
      { k: 'Masters', v: 'Saved in your Drive' },
    ],
  },
  modules: {
    title: 'What’s inside.',
    intro: 'Month one sets the visual kit and 90-day roadmap. Every month after runs on pre-approved calendars.',
    items: [
      { name: 'Figma design kit', line: 'Typography rules, colour palette, grid templates and story highlight covers in Figma.', inside: ['Brand palette', 'Reusable templates'] },
      { name: 'Short-form video', line: 'Raw phone footage edited into reels with human hooks, pacing cuts and clean audio.', inside: ['Phone clips welcome', 'Human scripts'] },
      { name: '90-day calendar', line: 'Monthly visual calendars with scripts, hooks and captions submitted for your sign-off.', inside: ['Pre-approved posts', 'In-app search SEO'] },
      { name: 'Publishing and DMs', line: 'Scheduled posting, comment moderation, DM screening and customer enquiry hand-off.', inside: ['Comment care', 'Enquiry routing'] },
      { name: 'Founder presence', line: 'LinkedIn posts and personal brand copy written in your natural voice alongside social channels.', inside: ['LinkedIn voice', 'Site alignment'] },
      { name: 'Drive asset vault', line: 'All 4K MP4 masters, graphics and Figma files stored permanently in your Google Drive.', inside: ['100% client vault', 'Monthly report'] },
    ],
    screen: {
      src: '/images/work/2026-12/baaroq.jpg',
      alt: 'Baaroq Café visual presence and website built by BrandBase',
      width: 1920,
      height: 912,
      caption: 'Baaroq / Live site',
    },
  },
  fit: {
    title: 'Who it’s for.',
    yesTitle: 'Built for',
    yes: [
      'Clinics, cafés, shops and founders who know what they sell',
      'Owners who want one team to take the whole job off their hands',
      'Businesses that want to be trusted, and are willing to be patient',
      'Anyone whose website or system we already look after',
    ],
    noTitle: 'Not built for',
    no: [
      'Recycled memes that have nothing to do with your business',
      'Anyone who needs to go viral by Friday',
    ],
  },
  steps: {
    title: 'From channel audit to steady publishing.',
    facts: [
      { k: 'We reply', v: 'Within 24 hours' },
      { k: 'Month one', v: 'Foundation and design kit' },
      { k: 'Approvals', v: '100% before publishing' },
      { k: 'Asset ownership', v: 'Yours in Google Drive' },
    ],
    items: [
      { name: 'Audit', line: 'We review your profiles, listen to how you speak with customers and map a 90-day plan.' },
      { name: 'Kit', line: 'We build your Figma visual kit, rewrite profile bios and set up your Google Drive vault.' },
      { name: 'Produce', line: 'We script, cut reels from your clips, design posts and send the calendar for approval.' },
      { name: 'Steward', line: 'We publish, screen comments and DMs, route enquiries and send a monthly summary.' },
    ],
  },
  faq: {
    title: 'Brand questions.',
    note: 'Already running a clinic, café or store and want one team to look after your channels? Call us.',
    items: [
      { q: 'How does content approval work?', a: 'Nothing goes live without your sign-off. Each month we send a full calendar with scripts, hooks, graphics and captions for you to approve or adjust first.' },
      { q: 'Do we need a camera crew or studio?', a: 'No. Clean smartphone clips filmed in your real workspace work well once paired with tight scripting, pacing edits and clear audio.' },
      { q: 'Who owns the videos, graphics and Figma files?', a: 'You do. Every rendered MP4, image export and Figma design kit lives in a dedicated Google Drive folder belonging to you from day one.' },
      { q: 'What happens in Month 1?', a: 'Before regular publishing begins, we audit your channels, build your brand voice rules and Figma kit, tidy profile links and deliver your first 90-day content plan.' },
    ],
  },
};

// ---------- Our work ----------

export const workPage = {
  meta: {
    title: 'Our work: websites and systems we’ve designed | BrandBase',
    description:
      'Some of the websites and business systems BrandBase has designed for clinics, cafés, restaurants, hotels, gyms and schools. Open any of them on your phone.',
  },
  hero: {
    where: 'Our work',
    crumb: [{ label: 'Home', href: '/' }, { label: 'The studio' }, { label: 'Our work' }],
    title: 'Some of the things we’ve designed.',
    intro: 'A few to show you. Try them on your phone, then come back and tell us about yours.',
  } satisfies PageHero,
  index: {
    filter: 'Show',
    all: 'All',
    visit: 'Open the site',
  },
  backOffices: {
    title: 'And some of our systems.',
    intro: 'The screens the staff open every morning.',
    screens: systems.items.map((s) => ({ ...s.screen, name: ({ '/medbase': 'MedBase', '/foodbase': 'Foodbase' } as Record<string, string>)[s.href] ?? s.name, href: s.href })),
  },
  custom: {
    title: 'Built from a blank page.',
    intro: 'One of many: a deal tracker we built this way, for teams running mergers and acquisitions. Every deal moves through five gates, the numbers sit beside their source files, and an assistant answers questions about any deal.',
    href: '/custom-systems',
    cta: 'See custom systems',
  },
};

// ---------- About ----------

export const aboutPage = {
  meta: {
    title: 'About BrandBase: Mumbai business software and web studio',
    description:
      'BrandBase is a small Mumbai studio that builds the software a business runs on and the website its customers find. No per-seat fees. Your code, your data.',
  },
  hero: {
    where: 'About',
    crumb: [{ label: 'Home', href: '/' }, { label: 'The studio' }, { label: 'About' }],
    title: 'We build for the busiest person in the room.',
    intro:
      'BrandBase is a small studio in Mumbai. We make the software a business runs on, the website its customers find and the posts they scroll past, and we keep all of it simple enough for a busy day.',
  } satisfies PageHero,
  story: {
    title: 'Why we started',
    lead: 'Most businesses we meet aren’t short of software. They’re short of software that fits.',
    picture: 'A worn clinic register with a handwritten label',
    body: [
      'A clinic gets a hospital system with ninety screens and uses four. A restaurant pays every month for a CRM built for sales teams. So the real work goes back to the notebook, the spreadsheet and the WhatsApp group, and somebody stays late copying it all across.',
      'We start by watching. How a request comes in, who writes it down, where it gets lost. Then we build that, and nothing more. When the business grows, we add the next piece.',
      'We’ve designed websites for clinics, cafés, restaurants, hotels, gyms and schools.',
    ],
  },
  rules: {
    title: 'House rules.',
    intro: 'Five of them. We hold every job to all five.',
    items: [
      { rule: 'The software fits the business. Never the other way round.', why: 'We map how your day runs before we design a single screen.' },
      { rule: 'No fee for every login.', why: 'Add staff whenever you like. Hosting is one flat fee.' },
      { rule: 'Your code. Your data.', why: 'The code, the domain and every record are yours from day one.' },
      { rule: 'Faster than the register, or it isn’t done.', why: 'If the desk needs more than a few taps to log a visit, they’ll go back to paper. We redesign until they don’t.' },
      { rule: 'You see it working before we move on.', why: 'We build in milestones and show each one live before the next begins.' },
    ],
  },
  stack: {
    title: 'Plain tools, on purpose.',
    intro: 'Proven, well-documented software that any good developer could pick up after us. You’re never locked in to us.',
    rows: [
      { k: 'Databases', v: 'PostgreSQL, Appwrite' },
      { k: 'Websites and apps', v: 'Next.js' },
      { k: 'Messages', v: 'WhatsApp Business API, email' },
      { k: 'Payments', v: 'Razorpay, Paytm' },
      { k: 'Bookings', v: 'Cal.com' },
      { k: 'Hosting', v: 'Your own server, or ours' },
    ],
  },
  team: { title: 'The people you’ll talk to.' },
};

// ---------- Contact ----------

export const contactPage = {
  meta: {
    title: 'Contact BrandBase: book a call or send a message',
    description:
      'Tell BrandBase how your day runs today. Book a 15-minute call, send a message, or WhatsApp us. Based in Mumbai. We reply within 24 hours.',
  },
  hero: {
    where: 'Contact',
    crumb: [{ label: 'Home', href: '/' }, { label: 'Contact' }],
    title: 'Tell us how your day runs.',
    intro: 'And what keeps going wrong in it. We read every message ourselves and reply within 24 hours.',
  } satisfies PageHero,
  form: {
    title: 'Write to us',
    note: 'Three lines is plenty. We’ll ask the rest on the call.',
    name: 'Your name',
    email: 'Email',
    phone: 'Phone or WhatsApp',
    optional: 'optional',
    kindLegend: 'What do you run?',
    /** Each answer turns the page into the colour of what we would build, with its picture */
    kinds: [
      { value: 'A clinic', subject: 'medbase', tone: 'yellow', picture: 'strip' },
      { value: 'A restaurant or café', subject: 'foodbase', tone: 'red', picture: 'clock' },
      { value: 'Something else', subject: 'custom', tone: 'blue', picture: 'carton' },
      { value: 'I only need a website', subject: 'websites', tone: 'mint', picture: 'sign' },
      { value: 'I need help with social media', subject: 'growth', tone: 'pink', picture: 'samosa' },
    ] as const,
    message: 'What keeps going wrong?',
    placeholder: 'We still take bookings in a notebook, and on Saturdays…',
    submit: 'Send it',
    sending: 'Sending',
    doneTitle: 'We’ve got it.',
    done: (name: string) => `Thanks, ${name}. We’ll read it ourselves and reply within 24 hours.`,
    again: 'Send another message',
    error: 'That didn’t go through. Try once more, or WhatsApp us instead.',
  },
  direct: {
    title: 'Or reach us directly.',
    items: [
      { k: 'Call', v: site.phone, href: site.phoneHref },
      { k: 'Email', v: site.email, href: `mailto:${site.email}` },
      { k: 'Studio', v: `${site.city}, India` },
    ],
    whatsapp: 'WhatsApp us',
  },
};

// ---------- Pricing ----------

export const pricingPage = {
  meta: {
    title: 'Pricing from ₹2,499 a month: Foodbase and MedBase | BrandBase',
    description:
      'Foodbase restaurant software starts at ₹2,499 a month and MedBase clinic software at ₹3,999. For custom systems and websites, talk to us.',
  },
  hero: {
    where: 'Pricing',
    crumb: [{ label: 'Home', href: '/' }, { label: 'Pricing' }],
    title: 'Pricing starts at ₹2,499 a month.',
    intro: 'That’s Foodbase. MedBase starts at ₹3,999. For anything else, tell us how your business runs and we’ll talk it through.',
  } satisfies PageHero,
  board: {
    title: 'What do you run?',
    intro: 'Pick the closest one. We’ll go through the rest with you on a 15-minute call.',
    rows: [
      {
        subject: 'medbase',
        name: 'Clinic system (MedBase)',
        price: 'From ₹3,999',
        note: 'A month.',
        inside: ['Live queue and appointments', 'Visit records', 'Billing and accounts', 'Pharmacy stock', 'WhatsApp and reviews'],
        href: '/medbase',
        cta: 'See MedBase',
      },
      {
        subject: 'foodbase',
        name: 'Restaurant and café (Foodbase)',
        price: 'From ₹2,499',
        note: 'A month.',
        inside: ['Table bookings', 'Online orders, no commission', 'Kitchen display', 'Dine-in billing', 'Sales reports'],
        href: '/foodbase',
        cta: 'See Foodbase',
      },
      {
        subject: 'custom',
        name: 'Custom business system',
        price: 'Let’s talk',
        note: 'Built around the way you already work.',
        inside: ['Custom workflow', 'Personalised database', 'Custom statuses and alerts', 'Stack integrations', 'Responsive dashboard'],
        href: '/custom-systems',
        cta: 'See custom systems',
      },
      {
        subject: 'websites',
        name: 'Websites and extras',
        price: 'Let’s talk',
        note: 'It depends on what the site has to do.',
        inside: ['Website design and build', 'Google Maps visibility', 'Initial social content batch'],
        href: '/website-solutions/custom-web-design',
        cta: 'See websites',
      },
    ],
    alwaysTitle: 'Included with every system',
    always: [
      'A backend built for your business type, not a generic template',
      'WhatsApp automation for reminders, invoices and follow-ups',
      'Staff training and complete setup support',
      '2 rounds of revisions on database fields and dashboard layout',
    ],
  },
  faq: {
    title: 'Pricing questions.',
    note: 'In 15 minutes we’ll understand how your business runs and tell you what it would take.',
    items: [
      {
        q: 'How much do MedBase and Foodbase cost?',
        a: 'Foodbase starts at ₹2,499 a month and MedBase at ₹3,999. Talk to us and we’ll work out the number for your business.',
      },
      {
        q: 'How much is a custom system or a website?',
        a: 'It depends on what it has to do. Book a 15-minute call or send us a message on the contact page. We reply within 24 hours.',
      },
      {
        q: 'Are there per-user fees?',
        a: 'No. Add the staff logins you need without paying for each one.',
      },
      {
        q: 'Who owns a custom system once it is built?',
        a: 'You have 100% ownership from day one, along with 2 included rounds of revisions on database fields and dashboard layout.',
      },
    ],
  },
};

// ---------- Legal ----------

export const legalMeta = {
  legalNotice: {
    title: 'Legal notice and company details | BrandBase',
    description: 'Legal notice, registered office, GSTIN and company details for BrandBase in Mumbai, India.',
    hero: {
      where: 'Legal notice',
      crumb: [{ label: 'Home', href: '/' }, { label: 'Legal notice' }],
      title: 'Legal notice and company details.',
      intro: 'Registered entity, contact details, jurisdiction and content liability for BrandBase.',
    } satisfies PageHero,
  },
  privacyPolicy: {
    title: 'Privacy policy and data protection | BrandBase',
    description: 'How BrandBase collects, uses, shares and protects personal data across its website and services.',
    hero: {
      where: 'Privacy policy',
      crumb: [{ label: 'Home', href: '/' }, { label: 'Privacy policy' }],
      title: 'Privacy policy.',
      intro: 'How BrandBase collects, uses and protects personal information under GDPR, CCPA and India’s DPDP Act.',
    } satisfies PageHero,
  },
  terms: {
    title: 'Terms of service and code ownership | BrandBase',
    description: 'Terms and conditions governing the use of the BrandBase website, payment plans and software ownership.',
    hero: {
      where: 'Terms',
      crumb: [{ label: 'Home', href: '/' }, { label: 'Terms of service' }],
      title: 'Terms of service.',
      intro: 'Terms governing access to our website, payment milestones, intellectual property and governing law.',
    } satisfies PageHero,
  },
};
