// Copy and data for the inner pages. One typed object per page; components never hold copy.
// Same rules as data/site.ts: sentence case, no em or en dashes, no invented metrics or quotes.
import type { PlanOption, PlatformOption } from '@/components/site/SystemVariations';
import { site, systems } from './site';

export const SITE_OG_IMAGES = [
  { url: '/og-counter.png', width: 1200, height: 630, alt: 'BrandBase: both sides of the counter' },
];

// ---------- Shared shapes ----------

/** The inner-page header: a small counter. Said above the line, kept below it. */
export type PageHero = {
  where: string; // the section name shown beside the logo
  crumb: { label: string; href?: string }[];
  title: string;
  intro: string;
  slip: { said: string; kind: string; via: string }; // what someone says, front of house
  record: { kind: string; row: [string, string, string] }; // the carbon copy, back office
  token: { label: string; value: string }; // the right end of the countertop
  ctas?: { label: string; href: string; arrow?: '→' | '↗' | '↓' }[];
  variant?: 'default' | 'flipped' | 'wide' | 'ledger' | 'pipeline' | 'calendar' | 'compact' | 'document';
  ledger?: { k: string; v: string }[];
  stages?: string[];
};

export type Moment = {
  time: string; // 24h clock or a short phrase ("6 months on")
  clock: string; // what the sticky clock shows (5 characters fit best)
  dayNumber?: number; // calendar day mark (1..30) for monthly cycle views
  title: string;
  heard: { text: string; by: string }; // spoken, front of house
  record: { kind: string; row: [string, string, string] }; // recorded, back office
};

export type Screen = { src: string; alt: string; width: number; height: number; caption: string };

/** Every back-office (system) page is one of these. Clinic is the reference; variants adapt per context. */
export type SystemPage = {
  path: string;
  meta: { title: string; description: string };
  hero: PageHero;
  day: {
    title: string;
    intro: string;
    clockLabel: string;
    where?: string;
    variant?: 'clock' | 'pass' | 'sprint' | 'wiring' | 'pipeline' | 'calendar';
    moments: Moment[];
  };
  modules: {
    title: string;
    intro: string;
    variant?: 'grid' | 'split' | 'plans' | 'anatomy' | 'catalog' | 'editorial';
    planOptions?: PlanOption[];
    platforms?: PlatformOption[];
    cadence?: { title: string; rows: { k: string; v: string }[] };
    items: { name: string; line: string; inside: [string, string] }[];
    screen: Screen;
    fitted: { title: string; items: { name: string; line: string }[] };
  };
  fit: { title: string; yesTitle: string; yes: string[]; noTitle: string; no: string[] };
  steps: {
    title: string;
    variant?: 'default' | 'weeks' | 'cycle';
    brackets?: [string, string];
    facts: { k: string; v: string }[];
    items: { name: string; line: string }[];
  };
  faq: { title: string; note: string; items: { q: string; a: string }[] };
  next: { label: string; name: string; href: string };
};

const clinicSystem = systems.items.find((s) => s.id === 'clinic')!;
const restaurantSystem = systems.items.find((s) => s.id === 'restaurant')!;

// ---------- Clinic system (reference page for every system page) ----------

export const clinic: SystemPage = {
  path: '/management-solutions/health',
  meta: {
    title: 'Clinic management system: records, queue and billing | BrandBase',
    description:
      'Patient records, a live queue, GST bills and WhatsApp recalls in one system fitted to your clinic. Built in Mumbai by BrandBase. No fee per doctor or login.',
  },
  hero: {
    where: 'Clinic system',
    crumb: [{ label: 'Home', href: '/' }, { label: 'Back office' }, { label: 'Clinic system' }],
    title: 'The front desk, without the register.',
    intro:
      'Patient records, a live queue, bills and recalls on WhatsApp, in one system fitted to how your clinic already works. Your desk keeps its routine. It just stops writing everything twice.',
    slip: { said: 'Is the doctor in today?', kind: 'Patient', via: 'WhatsApp, 09:41' },
    record: { kind: 'Queue', row: ['Token 014', '09:41', 'Waiting'] },
    token: { label: 'Now serving', value: '014' },
    ctas: [
      { label: 'Book a call', href: '/contact', arrow: '→' },
      { label: 'Follow one visit', href: '#day', arrow: '↓' },
    ],
  },
  day: {
    title: 'One patient, one morning. Nothing written twice.',
    intro:
      'Follow a single visit through the clinic. Above the line is what the patient hears. Below it is what the system keeps, without anyone copying it across.',
    clockLabel: 'Clinic time',
    moments: [
      {
        time: '09:41',
        clock: '09:41',
        title: 'She books from your website.',
        heard: { text: 'You’re booked with Dr. Kulkarni tomorrow at 10:30. Reply 2 to change the time.', by: 'Sent to the patient, WhatsApp' },
        record: { kind: 'Appointments', row: ['Appt 0193', 'Wed 10:30', 'Confirmed'] },
      },
      {
        time: '10:24',
        clock: '10:24',
        title: 'She walks in. Nobody searches a register.',
        heard: { text: 'Your token is 14. There are two patients ahead of you.', by: 'Sent to the patient, WhatsApp' },
        record: { kind: 'Queue', row: ['Token 014', 'Waiting', '2 ahead'] },
      },
      {
        time: '10:52',
        clock: '10:52',
        title: 'The doctor has her history before she sits down.',
        heard: { text: 'Your prescription from today’s visit is attached. Take it with you to the chemist.', by: 'Sent to the patient, WhatsApp' },
        record: { kind: 'Visit', row: ['Rx 3 items', 'Notes saved', 'Recall 6 mo'] },
      },
      {
        time: '11:05',
        clock: '11:05',
        title: 'She pays. The bill is already on her phone.',
        heard: { text: 'Thank you for visiting. Your invoice INV-2214 is attached.', by: 'Sent to the patient, WhatsApp' },
        record: { kind: 'Billing', row: ['Inv 2214', 'GST invoice', 'Paid'] },
      },
      {
        time: '11:05',
        clock: '11:06',
        title: 'The shelf count moves on its own.',
        heard: { text: 'Amoxicillin 500 is down to 12 strips. Reorder from the usual supplier?', by: 'Sent to the desk' },
        record: { kind: 'Stock', row: ['Amox 500', '−2 strips', '12 left'] },
      },
      {
        time: 'Six months on',
        clock: '+6 mo',
        title: 'She’s due. The system remembers, so the desk doesn’t have to.',
        heard: { text: 'It’s been six months since your last check-up. Reply 1 to book a slot this week.', by: 'Sent to the patient, WhatsApp' },
        record: { kind: 'Recall', row: ['Check-up', 'Due today', 'Sent'] },
      },
    ],
  },
  modules: {
    title: 'What’s inside.',
    intro: 'Six parts on one database. Start with the ones you need and add the rest when the clinic is ready.',
    items: [
      { name: 'Patient records', line: 'Every visit, diagnosis and prescription on one page. Search by name or phone number.', inside: ['Visit history', 'Report and X-ray uploads'] },
      { name: 'Live queue', line: 'The desk, the doctor and the waiting room see the same list, from arrival to billing.', inside: ['Tokens', 'Waiting, in, billing'] },
      { name: 'WhatsApp recalls', line: 'Set a recall once during the visit. The reminder goes out on the day, on its own.', inside: ['Check-up reminders', 'Rules per treatment'] },
      { name: 'Billing with GST', line: 'Invoices made at checkout and sent straight to the patient’s WhatsApp.', inside: ['GST invoices', 'Receipts on WhatsApp'] },
      { name: 'Stock', line: 'Medicines and consumables come off the shelf count with every prescription.', inside: ['Automatic deduction', 'Low stock alerts'] },
      { name: 'Patient portal', line: 'Patients log in for their prescriptions and reports, and book slots from the doctor’s real calendar.', inside: ['Secure logins', 'Self booking'] },
    ],
    screen: clinicSystem.screen,
    fitted: {
      title: 'Fitted to your speciality',
      items: [
        { name: 'Dental', line: 'Tooth charts' },
        { name: 'Skin', line: 'Photos per visit' },
        { name: 'Ortho', line: 'X-ray uploads' },
        { name: 'General', line: 'History at a glance' },
      ],
    },
  },
  fit: {
    title: 'Who it’s for.',
    yesTitle: 'Built for',
    yes: [
      'Solo doctors and multi-doctor practices',
      'Dental, skin, ortho and general clinics',
      'Clinics still running on a paper register or Excel',
      'Desks that answer patients on WhatsApp all day',
    ],
    noTitle: 'Not built for',
    no: ['Hospital chains with many branches', 'Anyone shopping for email marketing software'],
  },
  steps: {
    title: 'From register to system.',
    facts: [
      { k: 'We reply', v: 'Within 24 hours' },
      { k: 'Build time', v: '14 to 28 days' },
      { k: 'Speciality charts', v: 'Included' },
      { k: 'Staff training', v: 'One to one' },
    ],
    items: [
      { name: 'Map', line: 'We sit with your desk and your doctor and write down how a visit really moves: intake, consult, bill, prescription.' },
      { name: 'Fit', line: 'We set up the core system with your charts, fees and staff roles.' },
      { name: 'Connect', line: 'Your website’s booking form and WhatsApp messages are wired in, recalls included.' },
      { name: 'Hand over', line: 'We bring your old patient list across, train your staff, and watch a live morning with you.' },
    ],
  },
  faq: {
    title: 'Clinic questions.',
    note: 'Something else? Call us and ask the people who’ll build it.',
    items: [
      { q: 'Can you move our patient list over from Excel?', a: 'Yes. Send us the sheet. We clean it up and bring your patients and their past visits into the new system before you go live.' },
      { q: 'How does a WhatsApp recall get sent?', a: 'The doctor picks a recall during the visit, say a six-month check-up. The system holds it and sends the reminder on the day. Nobody has to remember.' },
      { q: 'Do you charge per doctor or per login?', a: 'No. You pay for the build, then a flat fee for hosting and WhatsApp messages. Add a doctor and the bill stays the same.' },
      { q: 'Is patient data safe?', a: 'Your records sit in their own encrypted database, backed up every day. Each staff member only sees what their role allows.' },
    ],
  },
  next: { label: 'Next counter', name: 'Restaurants and cafés', href: '/management-solutions/food-hospitality' },
};

// ---------- Restaurant system ----------

export const restaurant: SystemPage = {
  path: '/management-solutions/food-hospitality',
  meta: {
    title: 'Restaurant system: orders, kitchen screen and tables | BrandBase',
    description:
      'Live orders, kitchen display, QR menu updates, table reservations and stock alerts in one system for restaurants and cafés. Built in Mumbai by BrandBase.',
  },
  hero: {
    where: 'Restaurant system',
    crumb: [{ label: 'Home', href: '/' }, { label: 'Back office' }, { label: 'Restaurant system' }],
    title: 'The kitchen, without the paper slips.',
    intro:
      'Live orders, kitchen display screens, QR menus, ingredient stock and table reservations in one system fitted to your restaurant. Your floor and pass read from the same board.',
    slip: { said: 'Is there a table for four at 8?', kind: 'Guest', via: 'WhatsApp, 19:12' },
    record: { kind: 'Reservations', row: ['Table 6', 'Sat 20:00', 'Held'] },
    token: { label: 'Now serving', value: 'T6' },
    variant: 'flipped',
    ctas: [
      { label: 'Book a call', href: '/contact', arrow: '→' },
      { label: 'Follow one table', href: '#day', arrow: '↓' },
    ],
  },
  day: {
    title: 'One table of four, one Saturday night.',
    intro:
      'Follow a single table from booking to bill. Above the line is what the guest or floor sees. Below it is what the system keeps, without anyone shouting across the pass.',
    clockLabel: 'Service pass',
    where: 'One table',
    variant: 'pass',
    moments: [
      {
        time: '19:12',
        clock: '19:12',
        title: 'They reserve a table for four on WhatsApp.',
        heard: { text: 'Your table for four is held until 8:45 pm. Reply 1 if you’re running late.', by: 'Sent to the guest, WhatsApp' },
        record: { kind: 'Reservations', row: ['Table 6', 'Sat 20:00', 'Held'] },
      },
      {
        time: '20:04',
        clock: '20:04',
        title: 'They walk in. The host already has Table 6 ready.',
        heard: { text: 'Welcome in. You’re seated at Table 6, and tonight’s menu is on the table QR.', by: 'Sent to the guest, WhatsApp' },
        record: { kind: 'Floor', row: ['Table 6', '4 seated', '20:04'] },
      },
      {
        time: '20:18',
        clock: '20:18',
        title: 'They order from the QR menu. The KOT hits the kitchen screen.',
        heard: { text: 'Order 318 is in for Table 6. Four items are now with the kitchen.', by: 'Shown on the guest’s phone' },
        record: { kind: 'Kitchen KOT', row: ['KOT 318', 'Table 6', 'In kitchen'] },
      },
      {
        time: '20:22',
        clock: '20:22',
        title: 'The chef marks paneer sold out. Every menu updates.',
        heard: { text: 'Paneer tikka is sold out for tonight. Hidden from the QR menu and table screen.', by: 'Shown on the floor and QR menu' },
        record: { kind: 'Menu sync', row: ['Paneer', 'Sold out', 'QR synced'] },
      },
      {
        time: '21:35',
        clock: '21:35',
        title: 'They pay at the table. The GST bill lands on WhatsApp.',
        heard: { text: 'Thanks for dining with us tonight. Your GST invoice INV-409 is attached.', by: 'Sent to the guest, WhatsApp' },
        record: { kind: 'Billing', row: ['Inv 409', 'GST bill', 'Paid'] },
      },
      {
        time: 'One week on',
        clock: '+7 d',
        title: 'Next weekend, the reservation reminder goes out on its own.',
        heard: { text: 'Planning dinner this Saturday? Reply 1 to hold Table 6 for four at 8:00 pm.', by: 'Sent to the guest, WhatsApp' },
        record: { kind: 'Follow-up', row: ['Table 6', 'Sat 20:00', 'Offered'] },
      },
    ],
  },
  modules: {
    title: 'What’s inside.',
    intro: 'Six parts on one database. Built to run on any standard tablet, phone or screen your floor already uses.',
    variant: 'split',
    items: [
      { name: 'Live order dashboard', line: 'View dine-in, takeaway and phone orders in one place from prep to dispatch.', inside: ['All order types', 'Prep and dispatch'] },
      { name: 'Kitchen display', line: 'Orders go straight onto a kitchen tablet so paper tickets stay off the pass.', inside: ['Any standard tablet', 'Station routing'] },
      { name: 'Dynamic QR menu', line: 'Change a price or mark an item sold out in one tap, synced straight to QR stands.', inside: ['One-tap sold out', 'QR menu sync'] },
      { name: 'Ingredient stock', line: 'Map recipes so raw ingredients deduct per order, with low-stock warnings to the chef.', inside: ['Recipe deduction', 'Low-stock alerts'] },
      { name: 'Table reservations', line: 'Track seat availability, booking timings and guest check-ins, with WhatsApp confirmations.', inside: ['Floor availability', 'WhatsApp alerts'] },
      { name: 'Offline order support', line: 'Log phone and walk-in orders locally if the internet drops; records sync once it returns.', inside: ['Phone and takeaway', 'Local caching'] },
    ],
    screen: restaurantSystem.screen,
    fitted: {
      title: 'Fitted to your kitchen',
      items: [
        { name: 'Cafés', line: 'Counter orders and QR menus' },
        { name: 'Fine dining', line: 'Table holds and course KOTs' },
        { name: 'Cloud kitchens', line: 'Multi-brand dispatch boards' },
        { name: 'Bakeries', line: 'Daily batch and shelf counts' },
      ],
    },
  },
  fit: {
    title: 'Who it’s for.',
    yesTitle: 'Built for',
    yes: [
      'Independent restaurants, cafés, cloud kitchens and bakeries',
      'Kitchens replacing paper ticket queues with a live screen',
      'Floor teams wanting instant sold-out updates across every menu',
      'Places taking table reservations and takeaway orders on WhatsApp',
    ],
    noTitle: 'Not built for',
    no: [
      'Big chains already bound to Petpooja or POSist',
      'Outlets requiring physical cash-register hardware integration',
    ],
  },
  steps: {
    title: 'From tickets to kitchen screen.',
    facts: [
      { k: 'We reply', v: 'Within 24 hours' },
      { k: 'Build time', v: '14 to 28 days' },
      { k: 'QR menu sync', v: 'Instant updates' },
      { k: 'Hardware needed', v: 'Any tablet or phone' },
    ],
    items: [
      { name: 'Map', line: 'We study your kitchen stations, menu structure, table layout and order flow.' },
      { name: 'Fit', line: 'We configure categories, recipes, stock alerts and kitchen display screens.' },
      { name: 'Connect', line: 'Table QR stands and WhatsApp booking and receipt messages are wired in.' },
      { name: 'Hand over', line: 'We mount your screens, run test orders and train your chef and staff before service.' },
    ],
  },
  faq: {
    title: 'Restaurant questions.',
    note: 'Running a busy service? Call us and ask how we set up your pass.',
    items: [
      { q: 'Do we need specific POS hardware?', a: 'No. The system runs on any standard tablet, iPad, computer or phone screen. You don’t need to buy proprietary POS terminals.' },
      { q: 'How do guests use the digital menu?', a: 'Guests scan QR stands on the table with their phone to browse your live menu, with prices and sold-out dishes synced from your kitchen.' },
      { q: 'Can it track raw ingredients?', a: 'Yes. Map dishes to raw ingredients and the system deducts stock as orders finish, warning the chef before an item runs low.' },
      { q: 'What happens if our internet drops?', a: 'Offline caching keeps tables and orders logging locally during an outage and syncs everything once the connection returns.' },
    ],
  },
  next: { label: 'Now step round to the front', name: 'Websites', href: '/website-solutions/premium-static-websites' },
};

// ---------- Premium static websites ----------

export const staticSites: SystemPage = {
  path: '/website-solutions/premium-static-websites',
  meta: {
    title: 'Premium static websites on a monthly or annual plan | BrandBase',
    description:
      'Fast custom static websites with zero upfront cost, local SEO foundations, managed hosting and ongoing edits on a monthly or annual plan. Built in Mumbai.',
  },
  hero: {
    where: 'Static websites',
    crumb: [{ label: 'Home', href: '/' }, { label: 'Front of house' }, { label: 'Static websites' }],
    title: 'A fast website, without the upfront bill.',
    intro:
      'A custom-designed static website on a monthly or annual plan. We design it, host it, set up your local search signals and update it whenever you send a change.',
    slip: { said: 'Are you open on Sundays?', kind: 'Visitor', via: 'Google, 09:14' },
    record: { kind: 'Website', row: ['Home page', 'Open Sun', 'Enquiry'] },
    token: { label: 'Live in', value: '14 d' },
    variant: 'ledger',
    ledger: [
      { k: 'Launch', v: 'Under 14 business days' },
      { k: 'Billing', v: 'Monthly or annual' },
      { k: 'Upfront fee', v: 'None' },
    ],
    ctas: [
      { label: 'Book a call', href: '/contact', arrow: '→' },
      { label: 'Follow one visit', href: '#day', arrow: '↓' },
    ],
  },
  day: {
    title: 'One visitor on her phone. Forty seconds to your desk.',
    intro:
      'Follow someone looking you up before they step out. Above the line is what they see on their screen. Below it is what the site logs and sends to you.',
    clockLabel: 'Elapsed time',
    variant: 'sprint',
    moments: [
      {
        time: '0:00',
        clock: '0:00',
        title: 'She searches your business name on her phone.',
        heard: { text: 'Make My Day Café · Coffee and bakery · Open until 10:00 pm', by: 'Shown on Google Search' },
        record: { kind: 'Search', row: ['Local query', 'Schema hit', 'Opened'] },
      },
      {
        time: '0:04',
        clock: '0:04',
        title: 'Your site opens fast on mobile data.',
        heard: { text: 'Single-origin coffee and house bakes, five minutes from the station.', by: 'Shown on the opening screen' },
        record: { kind: 'Visit', row: ['Static page', 'Mobile view', 'Loaded'] },
      },
      {
        time: '0:09',
        clock: '0:09',
        title: 'She checks today’s hours, menu and directions.',
        heard: { text: 'Open daily, 8:00 am to 10:00 pm. Tap for the map or full menu.', by: 'Shown on the site' },
        record: { kind: 'Page view', row: ['Menu + map', 'Phone view', 'Read'] },
      },
      {
        time: '0:21',
        clock: '0:21',
        title: 'She sends an enquiry from the page.',
        heard: { text: 'Hi, do you take pastry box pre-orders for 15 people on Friday morning?', by: 'Sent by the visitor, form' },
        record: { kind: 'Enquiry', row: ['Web form', 'Fri order', 'Forwarded'] },
      },
      {
        time: '0:40',
        clock: '0:40',
        title: 'The enquiry lands straight in your business inbox.',
        heard: { text: 'New website enquiry: Friday pastry box for 15. Reply directly to the customer.', by: 'Forwarded to your desk' },
        record: { kind: 'Inbox', row: ['Lead logged', 'Email sent', '0:40'] },
      },
      {
        time: 'Next day',
        clock: '+1 d',
        title: 'You send a new menu price, and it goes live.',
        heard: { text: 'Updated your weekend hours and pastry list on the live site.', by: 'Sent by BrandBase, WhatsApp' },
        record: { kind: 'Update', row: ['Menu edit', 'Deployed', 'Same day'] },
      },
    ],
  },
  modules: {
    title: 'What’s inside.',
    intro: 'Everything a local business needs to look right online and stay maintained without touching a dashboard.',
    variant: 'plans',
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
      src: '/portfolio/cafe coffee.jpg',
      alt: 'Make My Day Café static website built by BrandBase',
      width: 1920,
      height: 912,
      caption: 'Make My Day Café / Live site',
    },
    fitted: {
      title: 'Fitted to your trade',
      items: [
        { name: 'Clinics', line: 'Hours, treatments and call link' },
        { name: 'Cafés', line: 'Live menu and map directions' },
        { name: 'Hotels', line: 'Rooms, tariff and enquiry form' },
        { name: 'Schools', line: 'Admissions info and notice page' },
      ],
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
    variant: 'weeks',
    brackets: ['Week 01 · Plan and design', 'Week 02 · Build and care'],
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
  next: { label: 'Next counter', name: 'Custom web design', href: '/website-solutions/custom-web-design' },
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
    crumb: [{ label: 'Home', href: '/' }, { label: 'Front of house' }, { label: 'Custom web design' }],
    title: 'Custom sites wired to how you work.',
    intro:
      'Custom Next.js websites designed from scratch with built-in appointment booking, dynamic CMS pages, lead capture and structured search schema.',
    slip: { said: 'Can I book Tuesday morning online?', kind: 'Client', via: 'Website, 10:08' },
    record: { kind: 'Bookings', row: ['Tue 11:30', 'Confirmed', 'Portal'] },
    token: { label: 'Build time', value: '28 d' },
    variant: 'wide',
    ctas: [
      { label: 'Book a call', href: '/contact', arrow: '→' },
      { label: 'Follow one booking', href: '#day', arrow: '↓' },
    ],
  },
  day: {
    title: 'One booking on the site. Inside your system.',
    intro:
      'Follow a visitor booking an appointment through a custom clinic site. Above the line is what they see on their phone. Below it is what updates inside your office.',
    clockLabel: 'On their phone',
    variant: 'wiring',
    moments: [
      {
        time: '10:08',
        clock: '10:08',
        title: 'She opens the treatment page and picks a slot.',
        heard: { text: 'Skin consultation, 20 minutes. Choose an open morning slot.', by: 'Shown on the booking page' },
        record: { kind: 'Booking', row: ['Consult', 'Slot picked', 'Pending'] },
      },
      {
        time: '10:09',
        clock: '10:09',
        title: 'She confirms Tuesday at 11:30 from your real calendar.',
        heard: { text: 'Booked for Tuesday at 11:30. Complete your intake form before you arrive.', by: 'Sent to the patient, WhatsApp' },
        record: { kind: 'Calendar', row: ['Tue 11:30', 'Slot locked', 'Confirmed'] },
      },
      {
        time: '10:10',
        clock: '10:10',
        title: 'Her booking lands straight in your staff dashboard.',
        heard: { text: 'New online booking: Tuesday 11:30 consult. Intake form attached.', by: 'Shown on the desk screen' },
        record: { kind: 'Dashboard', row: ['Lead 408', 'Front desk', 'Assigned'] },
      },
      {
        time: '10:12',
        clock: '10:12',
        title: 'She signs in to the portal and uploads a past report.',
        heard: { text: 'Report uploaded. Your doctor can review it before Tuesday’s visit.', by: 'Shown in the patient portal' },
        record: { kind: 'Portal', row: ['Report PDF', 'Patient ID', 'Attached'] },
      },
      {
        time: '14:30',
        clock: '14:30',
        title: 'Your staff update a service page in the CMS without code.',
        heard: { text: 'Updated clinic hours and added two treatment guides to the live site.', by: 'Published from the CMS' },
        record: { kind: 'CMS update', row: ['Service page', 'Text + media', 'Live'] },
      },
      {
        time: 'Two days on',
        clock: '+2 d',
        title: 'After the visit, she logs back in for her follow-up notes.',
        heard: { text: 'Your visit summary and care plan are ready in your portal.', by: 'Sent to the patient, email' },
        record: { kind: 'Follow-up', row: ['Portal login', 'Notes shared', 'Viewed'] },
      },
    ],
  },
  modules: {
    title: 'What’s inside.',
    intro: 'Custom UI, clean Next.js code and real business plumbing, all owned by you once the final invoice is cleared.',
    variant: 'anatomy',
    items: [
      { name: 'Brand and UI design', line: 'Logo, brand guidelines and bespoke interface design built around your goals.', inside: ['Logo and kit', 'Custom UI design'] },
      { name: 'Booking and portals', line: 'Integrated appointment calendars, login portals and dynamic portfolios wired into your flow.', inside: ['Booking engine', 'Client logins'] },
      { name: 'Dynamic CMS', line: 'Edit text, photos and new pages yourself without touching code or breaking layouts.', inside: ['Self-edit CMS', 'Custom fields'] },
      { name: 'Search and analytics', line: 'Structured schema for Google and AI search, paired with weekly and monthly traffic reports.', inside: ['Schema markup', 'Traffic reports'] },
      { name: 'CRM-ready leads', line: 'Contact forms, newsletter capture and automated email forwarding wired from day one.', inside: ['Lead capture', 'Email forwarding'] },
      { name: 'Hosting and care', line: 'Free hosting setup, branded email configuration, two free revisions and monthly support plans.', inside: ['Two free revisions', 'Support plans'] },
    ],
    screen: {
      src: '/portfolio/clinic.jpg',
      alt: 'Lumen Clinic custom website with online booking and patient portal',
      width: 1920,
      height: 912,
      caption: 'Lumen Clinic / Live site',
    },
    fitted: {
      title: 'Fitted to your trade',
      items: [
        { name: 'Clinics', line: 'Doctor slots and patient portal' },
        { name: 'Restaurants', line: 'Table holds and floor dashboard' },
        { name: 'Hotels', line: 'Room booking and guest admin' },
        { name: 'Schools', line: 'News, galleries and parent portal' },
      ],
    },
  },
  fit: {
    title: 'Who it’s for.',
    yesTitle: 'Built for',
    yes: [
      'Established businesses, clinics and agencies scaling operations',
      'Teams needing custom bookings, portals or dynamic portfolios',
      'Owners wanting full code and domain ownership once paid',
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
  next: { label: 'Next counter', name: 'eCommerce', href: '/website-solutions/ecommerce-development' },
};

// ---------- eCommerce ----------

export const ecommerce: SystemPage = {
  path: '/website-solutions/ecommerce-development',
  meta: {
    title: 'eCommerce development: Shopify and custom online stores | BrandBase',
    description:
      'Custom online stores on Shopify, WooCommerce or Next.js with Stripe or PayPal checkout, live inventory sync and shipping labels. Built in Mumbai by BrandBase.',
  },
  hero: {
    where: 'eCommerce',
    crumb: [{ label: 'Home', href: '/' }, { label: 'Front of house' }, { label: 'eCommerce' }],
    title: 'Online stores built to finish checkout.',
    intro:
      'Custom Shopify, WooCommerce or headless Next.js stores with clean product pages, gateway checkout, live inventory sync and automated shipping labels.',
    slip: { said: 'Is the medium pack in stock?', kind: 'Shopper', via: 'Storefront, 15:02' },
    record: { kind: 'Stock', row: ['Medium', 'In stock', 'Reserved'] },
    token: { label: 'Built for', value: 'SHOP' },
    variant: 'pipeline',
    stages: ['Google Shopping', 'Cart + coupon', 'Stripe or PayPal', 'Shipped'],
    ctas: [
      { label: 'Book a call', href: '/contact', arrow: '→' },
      { label: 'Follow one order', href: '#day', arrow: '↓' },
    ],
  },
  day: {
    title: 'One product found. Packed and reordered.',
    intro:
      'Follow a single order from catalogue search to dispatch. Above the line is what the buyer sees. Below it is what your store updates on its own.',
    clockLabel: 'Order stage',
    where: 'One order',
    variant: 'pipeline',
    moments: [
      {
        time: '15:02',
        clock: '15:02',
        title: 'She finds the product from Google Shopping on her phone.',
        heard: { text: 'House Roast Espresso, 500 g whole bean. In stock and ready to ship.', by: 'Shown on the product page' },
        record: { kind: 'Catalogue', row: ['SKU 104', '500 g pack', 'Viewed'] },
      },
      {
        time: '15:04',
        clock: '15:04',
        title: 'She adds two packs to her bag and enters a coupon.',
        heard: { text: 'Two packs in bag. Discount code applied; shipping calculated at checkout.', by: 'Shown in the cart drawer' },
        record: { kind: 'Cart', row: ['Qty 2', 'Promo used', 'Checkout'] },
      },
      {
        time: '15:06',
        clock: '15:06',
        title: 'She pays cleanly through Stripe or PayPal.',
        heard: { text: 'Order 882 confirmed. We’re packing your two bags now.', by: 'Sent to the buyer, email' },
        record: { kind: 'Payment', row: ['Order 882', 'Stripe paid', 'Confirmed'] },
      },
      {
        time: '15:07',
        clock: '15:07',
        title: 'Inventory drops across every channel without manual edits.',
        heard: { text: 'Order 882 queued for packing. Shipping label generated for dispatch.', by: 'Shown in the store admin' },
        record: { kind: 'Inventory', row: ['SKU 104', '−2 units', 'Label ready'] },
      },
      {
        time: 'Next day',
        clock: '+1 d',
        title: 'The parcel leaves with a tracking link sent to her phone.',
        heard: { text: 'Order 882 has shipped. Track your parcel with the link below.', by: 'Sent to the buyer, update' },
        record: { kind: 'Dispatch', row: ['Order 882', 'Shipped', 'Tracking on'] },
      },
      {
        time: 'Thirty days on',
        clock: '+30 d',
        title: 'A month later, the store brings her back to reorder.',
        heard: { text: 'Running low on House Roast? Reorder your two 500 g packs in two taps.', by: 'Sent to the buyer, email' },
        record: { kind: 'Reorder', row: ['SKU 104', 'Repeat link', 'Sent'] },
      },
    ],
  },
  modules: {
    title: 'What’s inside.',
    intro: 'From storefront UI to inventory, shipping labels and product CMS, built to run cleanly from ten SKUs upwards.',
    variant: 'catalog',
    platforms: [
      {
        id: 'shopify',
        label: 'Shopify',
        fit: 'Best for fast launches',
        note: 'Clean custom themes paired with Shopify inventory, coupons, automated shipping labels and gateway checkout.',
        highlights: ['10 to 500+ SKUs', 'Stripe and PayPal ready', 'Fast order admin'],
      },
      {
        id: 'woo',
        label: 'WooCommerce',
        fit: 'For WordPress catalogues',
        note: 'Custom category structure, checkout rules and scheduled backups tailored for stores running on WooCommerce.',
        highlights: ['Product CMS included', 'Google Shopping SEO', 'Automated backups'],
      },
      {
        id: 'headless',
        label: 'Headless Next.js',
        fit: 'Up to 10,000+ SKUs',
        note: 'Bespoke Next.js storefronts backed by headless Shopify, Saleor or Medusa when speed and checkout control lead.',
        highlights: ['Full UI freedom', 'Saleor or Medusa core', 'Live channel sync'],
      },
    ],
    items: [
      { name: 'Storefront and logo', line: 'Complete logo, brand rules and custom storefront screens built for mobile shoppers.', inside: ['Brand guidelines', 'Custom store UI'] },
      { name: 'Payment and coupons', line: 'Stripe, PayPal or your preferred gateway wired in, plus discount codes and seasonal offers.', inside: ['Stripe and PayPal', 'Discount rules'] },
      { name: 'Inventory and shipping', line: 'Real-time stock sync across channels with automated shipping rates and label printing.', inside: ['Live stock sync', 'Shipping labels'] },
      { name: 'Product CMS', line: 'Add products, categories and journal posts yourself without touching code.', inside: ['Shopify or headless', 'Category CMS'] },
      { name: 'Search and tracking', line: 'Google Shopping SEO, AI search schema, conversion tracking and monthly reports.', inside: ['Shopping SEO', 'Monthly reports'] },
      { name: 'Security and backups', line: 'PCI-compliant checkout, SSL, automated backups, two free revisions and ongoing care.', inside: ['SSL and backups', 'Two free revisions'] },
    ],
    screen: {
      src: '/portfolio/caelum.jpg',
      alt: 'Caelum storefront and order management build by BrandBase',
      width: 1920,
      height: 912,
      caption: 'Caelum / Order management',
    },
    fitted: {
      title: 'Fitted to your catalogue',
      items: [
        { name: 'D2C brands', line: 'Headless Next.js storefronts' },
        { name: 'Food and cafés', line: 'Fresh packs and local dispatch' },
        { name: 'Retail shops', line: 'Synced stock across 500+ SKUs' },
        { name: 'Digital goods', line: 'Instant checkout and delivery' },
      ],
    },
  },
  fit: {
    title: 'Who it’s for.',
    yesTitle: 'Built for',
    yes: [
      'Brands launching their first store or leaving a marketplace',
      'Retailers selling physical or digital goods up to 500+ SKUs',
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
      { q: 'Do you set up payment gateways and testing?', a: 'Yes. We integrate Stripe, PayPal or your preferred gateway and run full test orders before launch.' },
    ],
  },
  next: { label: 'Next counter', name: 'Brand management', href: '/growth-solutions/brand-management' },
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
    crumb: [{ label: 'Home', href: '/' }, { label: 'Front of house' }, { label: 'Brand management' }],
    title: 'Your brand looked after, every month.',
    intro:
      'We build your visual kit in Figma, turn raw phone clips into edited reels, publish pre-approved monthly calendars and route customer DMs to your desk.',
    slip: { said: 'Are you open for brunch this Sunday?', kind: 'Follower', via: 'Instagram DM, 11:20' },
    record: { kind: 'DM routed', row: ['Brunch ask', 'Replied', 'Desk linked'] },
    token: { label: 'Cycle', value: '30 d' },
    variant: 'calendar',
    ledger: [
      { k: 'Month one', v: 'Audit and Figma kit' },
      { k: 'Sign-off', v: 'Pre-approved calendars' },
      { k: 'Masters', v: 'Saved in your Drive' },
    ],
    ctas: [
      { label: 'Book a call', href: '/contact', arrow: '→' },
      { label: 'Follow one month', href: '#day', arrow: '↓' },
    ],
  },
  day: {
    title: 'One café, one month on Instagram.',
    intro:
      'Follow thirty days from shoot list to monthly wrap. Above the line is what followers ask or read on your feed. Below it is the calendar and asset vault kept behind the scenes.',
    clockLabel: '30-day schedule',
    where: 'One month',
    variant: 'calendar',
    moments: [
      {
        time: 'Day 2 · Audit',
        clock: 'Day 2',
        dayNumber: 2,
        title: 'Your profile bio, links and visual kit are aligned.',
        heard: { text: 'Specialty coffee and all-day kitchen in Bandra. Menu and table bookings below.', by: 'Shown on your Instagram profile' },
        record: { kind: 'Visual kit', row: ['Figma kit', 'Bio + links', 'Approved'] },
      },
      {
        time: 'Day 5 · Shoot',
        clock: 'Day 5',
        dayNumber: 5,
        title: 'A customer question on the counter becomes this week’s shoot brief.',
        heard: { text: 'Do you bake your sourdough in house every morning?', by: 'Asked by a guest, turned into a reel' },
        record: { kind: 'Shot list', row: ['Raw clips', 'Phone video', 'Received'] },
      },
      {
        time: 'Day 10 · Edit',
        clock: 'Day 10',
        dayNumber: 10,
        title: 'Your raw phone clips are cut, captioned and approved in advance.',
        heard: { text: 'Three hours of morning fermentation, baked at 7 am sharp.', by: 'Script and hook approved for Reel 02' },
        record: { kind: 'Calendar', row: ['Reel 02', 'Captions OK', 'Scheduled'] },
      },
      {
        time: 'Day 14 · Post',
        clock: 'Day 14',
        dayNumber: 14,
        title: 'The reel goes live when your regulars are scrolling.',
        heard: { text: 'Fresh trays hit the counter at 7:30 am. Save this for Sunday morning.', by: 'Seen by followers, Instagram' },
        record: { kind: 'Published', row: ['Reel 02', 'Fri 18:30', 'Live'] },
      },
      {
        time: 'Day 14 · DM',
        clock: '19:05',
        dayNumber: 14,
        title: 'A follower replies to the reel and gets routed to your table desk.',
        heard: { text: 'Can we book a table for six tomorrow at 11:00 am?', by: 'Sent by a follower, Instagram DM' },
        record: { kind: 'Enquiry', row: ['DM screened', 'Table desk', 'Handed off'] },
      },
      {
        time: 'Month end',
        clock: 'Day 30',
        dayNumber: 30,
        title: 'Your monthly summary and every master file stay in your Drive.',
        heard: { text: 'All 4K video masters, post graphics and next month’s calendar are ready for review.', by: 'Monthly wrap sent to the owner' },
        record: { kind: 'Asset vault', row: ['Month 01', 'Drive saved', 'Report sent'] },
      },
    ],
  },
  modules: {
    title: 'What’s inside.',
    intro: 'Month one sets the visual kit and 90-day roadmap. Every month after runs on pre-approved calendars.',
    variant: 'editorial',
    cadence: {
      title: 'Monthly rhythm',
      rows: [
        { k: 'Month 01', v: 'Channel audit, voice guide and reusable Figma templates' },
        { k: 'Weekly edit', v: 'Phone footage turned into captioned reels with pre-approval' },
        { k: 'Drive archive', v: 'All 4K video masters, graphics and monthly wraps stored in your folder' },
      ],
    },
    items: [
      { name: 'Figma design kit', line: 'Typography rules, colour palette, grid templates and story highlight covers in Figma.', inside: ['Brand palette', 'Reusable templates'] },
      { name: 'Short-form video', line: 'Raw phone footage edited into reels with human hooks, pacing cuts and clean audio.', inside: ['Phone clips welcome', 'Human scripts'] },
      { name: '90-day calendar', line: 'Monthly visual calendars with scripts, hooks and captions submitted for your sign-off.', inside: ['Pre-approved posts', 'In-app search SEO'] },
      { name: 'Publishing and DMs', line: 'Scheduled posting, comment moderation, DM screening and customer enquiry hand-off.', inside: ['Comment care', 'Enquiry routing'] },
      { name: 'Founder presence', line: 'LinkedIn posts and personal brand copy written in your natural voice alongside social channels.', inside: ['LinkedIn voice', 'Site alignment'] },
      { name: 'Drive asset vault', line: 'All 4K MP4 masters, graphics and Figma files stored permanently in your Google Drive.', inside: ['100% client vault', 'Monthly report'] },
    ],
    screen: {
      src: '/portfolio/barooq.jpg',
      alt: 'Baaroq Café visual presence and website built by BrandBase',
      width: 1920,
      height: 912,
      caption: 'Baaroq / Live site',
    },
    fitted: {
      title: 'Fitted to your business',
      items: [
        { name: 'Clinics', line: 'Doctor explainers and patient trust' },
        { name: 'Cafés', line: 'Kitchen reels and weekend menus' },
        { name: 'Founders', line: 'LinkedIn notes in your own voice' },
        { name: 'Retail brands', line: 'Launches aligned with your store' },
      ],
    },
  },
  fit: {
    title: 'Who it’s for.',
    yesTitle: 'Built for',
    yes: [
      'Established businesses, clinics and founders with a clear offer',
      'Owners ready to hand off monthly execution to one creative team',
      'Teams building lasting trust rather than one-off disconnected posts',
      'Businesses pairing social channels with a BrandBase site or system',
    ],
    noTitle: 'Not built for',
    no: [
      'Cheap viral meme recycling with no link to your business',
      'Teams expecting overnight viral shortcuts without a foundation',
    ],
  },
  steps: {
    title: 'From channel audit to steady publishing.',
    variant: 'cycle',
    brackets: ['Month 01 · Kit & 90-day map', 'Monthly loop · Approve & publish'],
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
  next: { label: 'See it live', name: 'Our work', href: '/our-work' },
};

// ---------- Our work ----------

export const workPage = {
  meta: {
    title: 'Our work: live websites and systems | BrandBase',
    description:
      'Live websites and business systems by BrandBase for clinics, cafés, restaurants, hotels, gyms and schools. Every one is running. Open any of them on your phone.',
  },
  hero: {
    where: 'Our work',
    crumb: [{ label: 'Home', href: '/' }, { label: 'The studio' }, { label: 'Our work' }],
    title: 'Shopfronts we’ve opened.',
    intro:
      'Every site here is live and run by a real business. Open any of them on your phone, then come back and tell us about yours.',
    slip: { said: 'Can I see something you’ve actually built?', kind: 'Visitor', via: 'Website, 16:20' },
    record: { kind: 'Portfolio', row: ['9 sites', 'All live', 'Open any'] },
    token: { label: 'Shopfronts', value: '09' },
    variant: 'wide',
  } satisfies PageHero,
  index: {
    title: 'Every shopfront',
    all: 'All',
    visit: 'Open the live site',
    showing: (n: number) => `${n} live ${n === 1 ? 'site' : 'sites'}`,
  },
  backOffices: {
    title: 'And the back offices behind them.',
    intro: 'Some of these businesses run on systems we built too. These are the screens their staff open every morning.',
    screens: systems.items.map((s) => ({ ...s.screen, name: s.name, href: s.href })),
  },
};

// ---------- About ----------

export const aboutPage = {
  meta: {
    title: 'About BrandBase: a Mumbai studio for business software and websites',
    description:
      'BrandBase is a small Mumbai studio that builds the software a business runs on and the website its customers find. No per-seat fees. Your code, your data.',
  },
  hero: {
    where: 'About',
    crumb: [{ label: 'Home', href: '/' }, { label: 'The studio' }, { label: 'About' }],
    title: 'We build for the people behind the counter.',
    intro:
      'BrandBase is a small studio in Mumbai. We make the software a business runs on and the website its customers find, and we keep both simple enough to use on a busy day.',
    slip: { said: 'Who are we actually talking to?', kind: 'Visitor', via: 'Phone, 11:02' },
    record: { kind: 'Studio', row: ['BrandBase', site.city, 'We build it'] },
    token: { label: 'Studio', value: 'MUM' },
    variant: 'wide',
    ctas: [{ label: 'Book a call', href: '/contact', arrow: '→' }, { label: 'See our work', href: '/our-work', arrow: '→' }],
  } satisfies PageHero,
  story: {
    title: 'Why we started',
    lead: 'Most businesses we meet aren’t short of software. They’re short of software that fits.',
    body: [
      'A clinic gets a hospital system with ninety screens and uses four. A restaurant pays every month for a CRM built for sales teams. So the real work goes back to the notebook, the spreadsheet and the WhatsApp group, and somebody stays late copying it all across.',
      'We start at the counter instead. We watch how a request comes in, who writes it down and where it gets lost. Then we build that, and nothing more. When the business grows, we add the next piece.',
      'Our shopfronts are open for clinics, cafés, restaurants, hotels, a gym and schools, from Mumbai to Patna.',
    ],
  },
  rules: {
    title: 'House rules.',
    intro: 'Pinned behind our counter. We hold every job to them.',
    items: [
      { rule: 'The software fits the business. Never the other way round.', why: 'We map how your day runs before we design a single screen.' },
      { rule: 'No fee for every login.', why: 'Add staff whenever you like. Hosting is one flat fee.' },
      { rule: 'Your code. Your data.', why: 'Once the work is paid for, the code, the domain and every record are yours to keep.' },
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
  team: { title: 'Behind our counter.' },
};

// ---------- Contact ----------

export const contactPage = {
  meta: {
    title: 'Contact BrandBase: book a call or send a message',
    description:
      'Tell BrandBase how your counter runs today. Book a 30 minute call, send a message, or WhatsApp us. Based in Mumbai. We reply within 24 hours.',
  },
  hero: {
    where: 'Contact',
    crumb: [{ label: 'Home', href: '/' }, { label: 'Contact' }],
    title: 'Take a token.',
    intro:
      'Tell us how your counter runs today and what keeps going wrong. We read every message ourselves and reply within 24 hours.',
    slip: { said: 'Can we talk this week?', kind: 'You', via: 'Right now' },
    record: { kind: 'Token', row: ['Logged', 'Studio', '< 24 h'] },
    token: { label: 'We reply within', value: '24 h' },
    variant: 'compact',
    ctas: [{ label: 'Write to us', href: '#slip', arrow: '↓' }],
  } satisfies PageHero,
  form: {
    title: 'Write it on the slip.',
    note: 'Three lines is plenty. We’ll ask the rest on the call.',
    name: 'Your name',
    email: 'Email',
    phone: 'Phone or WhatsApp',
    optional: 'optional',
    kindLegend: 'What do you run?',
    kinds: ['A clinic', 'A restaurant or café', 'Something else', 'I only need a website'],
    message: 'What keeps going wrong at the counter?',
    placeholder: 'We still take bookings in a notebook, and on Saturdays…',
    submit: 'Hand it over',
    sending: 'Handing it over',
    doneTitle: 'Copy kept.',
    done: (name: string) => `Thanks, ${name}. Your slip is with us and we’ll reply within 24 hours.`,
    again: 'Write another slip',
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
    title: 'Pricing: system build ranges and what is included | BrandBase',
    description:
      'Custom business management systems start at ₹15,000. See typical build ranges for clinics, restaurants and custom workflows, with zero per-user fees.',
  },
  hero: {
    where: 'Pricing',
    crumb: [{ label: 'Home', href: '/' }, { label: 'Pricing' }],
    title: 'Custom systems start at ₹15,000.',
    intro:
      'There are no published tier packages here on purpose. Every system is scoped around how your business actually works, then given a fixed price before anything starts.',
    slip: { said: 'What will this cost me?', kind: 'Visitor', via: 'Phone, 12:30' },
    record: { kind: 'Quote', row: ['Fixed price', 'No fee', 'Agreed'] },
    token: { label: 'Exact quote', value: '24 h' },
    variant: 'ledger',
    ledger: [
      { k: 'Custom builds', v: 'Start at ₹15,000' },
      { k: 'Staff logins', v: 'Zero per-user fees' },
      { k: 'Scoping', v: '15-minute call' },
    ],
    ctas: [
      { label: 'Book a call', href: '/contact', arrow: '→' },
      { label: 'See the ranges', href: '#rates', arrow: '↓' },
    ],
  } satisfies PageHero,
  board: {
    title: 'Typical build ranges.',
    intro: 'Your industry, features and whether a website is included set the final price. Exact figures are confirmed on a 15-minute call.',
    rows: [
      {
        name: 'Clinic system',
        price: '₹18,000 to ₹32,000',
        note: 'Depending on number of doctors, speciality fields such as dental charts, and whether WhatsApp recall automation is included.',
        inside: ['Patient records', 'Live consultation queue', 'WhatsApp recalls', 'GST billing', 'Stock inventory'],
        href: '/contact',
        cta: 'Book a call',
      },
      {
        name: 'Restaurant and café',
        price: '₹18,000 to ₹30,000',
        note: 'Depending on kitchen stations, whether a KDS tablet setup is needed, and QR menu integration.',
        inside: ['Live order dashboard', 'Kitchen display (KDS)', 'Dynamic QR menu', 'Table reservations', 'Stock deduction'],
        href: '/contact',
        cta: 'Book a call',
      },
      {
        name: 'Custom business system',
        price: '₹15,000+',
        note: 'Depending on your custom workflow, database complexity, integrations and whether a frontend website is included.',
        inside: ['Custom workflow', 'Personalised database', 'Custom statuses and alerts', 'Stack integrations', 'Responsive dashboard'],
        href: '/contact',
        cta: 'Book a call',
      },
      {
        name: 'Websites and extras',
        price: 'Priced on scope',
        note: 'Add-on pricing is discussed during your scoping call, with no surprises.',
        inside: ['Website design and build', 'Google Maps visibility', 'Initial social content batch'],
        href: '/contact',
        cta: 'Book a call',
      },
    ],
    alwaysTitle: 'Included with every system build',
    always: [
      'Custom backend system built for your business type, not a generic template',
      'WhatsApp automation for reminders, invoices and follow-ups',
      'Staff training and complete setup support',
      'Ongoing hosting and technical support on a separate monthly fee',
      '2 rounds of revisions on database fields and dashboard layout',
    ],
  },
  faq: {
    title: 'Pricing questions.',
    note: 'In 15 minutes we’ll understand how your business runs and give you a clear number.',
    items: [
      {
        q: 'What affects the final price?',
        a: 'Your industry type, required features, speciality fields or kitchen displays, and whether you need a website included. Every system is scoped around how your business runs rather than a fixed tier.',
      },
      {
        q: 'How do we get an exact quote instead of a range?',
        a: 'Book a 15-minute scoping call or send us a message on the contact page. We reply within 24 hours with a clear scope and exact price before you commit to anything.',
      },
      {
        q: 'Are there per-user fees or monthly hosting charges?',
        a: 'There are zero per-user seat licensing fees. Ongoing hosting and technical support are billed separately as a monthly fee.',
      },
      {
        q: 'Who owns the system once it is built?',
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
      slip: { said: 'Who operates this studio?', kind: 'Visitor', via: 'Website' },
      record: { kind: 'Document', row: ['Legal', 'Updated', '6 Dec 2026'] },
      token: { label: 'Document', value: 'LAW' },
      variant: 'document',
      ctas: [],
    } satisfies PageHero,
  },
  privacyPolicy: {
    title: 'Privacy policy | BrandBase',
    description: 'How BrandBase collects, uses, shares and protects personal data across its website and services.',
    hero: {
      where: 'Privacy policy',
      crumb: [{ label: 'Home', href: '/' }, { label: 'Privacy policy' }],
      title: 'Privacy policy.',
      intro: 'How BrandBase collects, uses and protects personal information under GDPR, CCPA and India’s DPDP Act.',
      slip: { said: 'What happens to form data?', kind: 'Visitor', via: 'Website' },
      record: { kind: 'Document', row: ['Privacy', 'Updated', '6 Dec 2026'] },
      token: { label: 'Document', value: 'PRIV' },
      variant: 'document',
      ctas: [],
    } satisfies PageHero,
  },
  terms: {
    title: 'Terms of service | BrandBase',
    description: 'Terms and conditions governing the use of the BrandBase website, payment plans and software ownership.',
    hero: {
      where: 'Terms',
      crumb: [{ label: 'Home', href: '/' }, { label: 'Terms of service' }],
      title: 'Terms of service.',
      intro: 'Terms governing access to our website, payment milestones, intellectual property and governing law.',
      slip: { said: 'Who owns the code once paid?', kind: 'Visitor', via: 'Website' },
      record: { kind: 'Document', row: ['Terms', 'Updated', '6 Dec 2026'] },
      token: { label: 'Document', value: 'TERM' },
      variant: 'document',
      ctas: [],
    } satisfies PageHero,
  },
};
