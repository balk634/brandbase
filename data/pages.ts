// Copy and data for the inner pages. One typed object per page; components never hold copy.
// Same rules as data/site.ts: sentence case, no em or en dashes, no invented metrics or quotes.
import type { PlanOption, PlatformOption } from '@/components/site/SystemVariations';
import { site, systems } from './site';

export const SITE_OG_IMAGES = [
  { url: '/images/og/home.png', width: 1200, height: 630, alt: 'BrandBase: software for clinics, restaurants and growing businesses, built in Mumbai' },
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
  ctas?: { label: string; href: string; arrow?: '→' | '↗' | '↓' }[]; // an http(s) href opens in a new tab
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
  /** A look at the running product, with a link to its live demo. Placeholder screens show an empty frame until the file is added. */
  demo?: {
    title: string;
    intro: string;
    href: string;
    cta?: string; // button label, "View demo" by default; external hrefs open in a new tab
    host: string;
    screens: (Screen & { name: string; placeholder?: boolean })[];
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
  path: '/medbase',
  meta: {
    title: 'MedBase clinic management software for India | BrandBase',
    description:
      'MedBase runs a general, dental or skin clinic: live queue, consultations with tooth charts, invoices, medicine stock, WhatsApp recalls and a patient portal.',
  },
  hero: {
    where: 'Clinic system',
    crumb: [{ label: 'Home', href: '/' }, { label: 'Systems' }, { label: 'Clinic system' }],
    title: 'The front desk, without the register.',
    intro:
      'MedBase runs the clinic from one place: the live queue, visit records, bills, medicine stock and WhatsApp messages. Made for general, dental and skin clinics, and fitted to how yours already works.',
    slip: { said: 'Is the doctor in today?', kind: 'Patient', via: 'WhatsApp, 09:41' },
    record: { kind: 'Live queue', row: ['Visit 014', '09:41', 'Waiting'] },
    token: { label: 'Now serving', value: '014' },
    ctas: [
      { label: 'Book a call', href: '/contact', arrow: '→' },
      { label: 'View demo', href: 'https://medbase.brandbase.in', arrow: '↗' },
      { label: 'Follow one visit', href: '#day', arrow: '↓' },
    ],
  },
  day: {
    title: 'One patient, one morning. Nothing written twice.',
    intro:
      'Follow a single visit through the clinic. Above the line is what the patient hears. Below it is what MedBase keeps, without anyone copying it across.',
    clockLabel: 'Clinic time',
    moments: [
      {
        time: '09:41',
        clock: '09:41',
        title: 'She books online. The slot already knows the doctor’s leave.',
        heard: { text: 'You’re booked with Dr. Kulkarni tomorrow at 10:30. Need another time? Change it from your patient link.', by: 'Sent to the patient, WhatsApp' },
        record: { kind: 'Appointments', row: ['Appt 0193', 'Wed 10:30', 'Confirmed'] },
      },
      {
        time: '10:24',
        clock: '10:24',
        title: 'She checks in. Every screen in the clinic sees her.',
        heard: { text: 'You’re checked in. Two patients are ahead of you.', by: 'Told at the desk, from the live board' },
        record: { kind: 'Live queue', row: ['Visit 014', 'Waiting', '2 ahead'] },
      },
      {
        time: '10:52',
        clock: '10:52',
        title: 'The doctor has every past visit before she sits down.',
        heard: { text: 'Your prescription from today’s visit is attached. Take it with you to the chemist.', by: 'Sent to the patient, WhatsApp' },
        record: { kind: 'Visit', row: ['Rx 3 items', 'Vitals saved', 'Recall 6 mo'] },
      },
      {
        time: '11:05',
        clock: '11:05',
        title: 'The bill is waiting at the desk. Nobody types it again.',
        heard: { text: 'Payment received, thank you. Your receipt is attached.', by: 'Sent to the patient, WhatsApp' },
        record: { kind: 'Billing', row: ['Bill 2214', 'UPI and cash', 'Paid'] },
      },
      {
        time: '11:06',
        clock: '11:06',
        title: 'The medicine comes off the oldest batch first.',
        heard: { text: 'Amoxicillin 500 is down to 12 strips. Batch B12 expires next month.', by: 'Shown in pharmacy stock' },
        record: { kind: 'Pharmacy', row: ['Amox 500', '−2 strips', 'Batch B12'] },
      },
      {
        time: 'That evening',
        clock: '18:30',
        title: 'She rates the visit. Happy patients are sent to Google.',
        heard: { text: 'Glad today went well. Would you share it in a Google review?', by: 'Asked after a five star rating' },
        record: { kind: 'Feedback', row: ['5 stars', 'To Google', 'Done'] },
      },
      {
        time: 'Six months on',
        clock: '+6 mo',
        title: 'She’s due. MedBase remembers, so the desk doesn’t have to.',
        heard: { text: 'It’s been six months since your last check-up. Book a slot from your patient link.', by: 'Sent to the patient, WhatsApp' },
        record: { kind: 'Recall', row: ['Check-up', 'Due today', 'Sent'] },
      },
    ],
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
    fitted: {
      title: 'Fitted to your speciality',
      items: [
        { name: 'Dental', line: '32 tooth chart and lab tracking' },
        { name: 'Skin', line: 'Treatment plans in phases' },
        { name: 'General', line: 'Recalls and follow-ups' },
        { name: 'Groups', line: 'Every branch, one login' },
      ],
    },
  },
  demo: {
    title: 'Open it and look around.',
    intro: 'A sample clinic, set up the way yours would be. Move a patient through the queue, open a record, raise a bill.',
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
      'General, dental and skin clinics, one branch or several',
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
      { k: 'Specialities', v: 'General, dental, skin' },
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
      { q: 'Do you charge per doctor or per login?', a: 'No. You pay for the build, then a flat fee for hosting and WhatsApp messages. Add a doctor and the bill stays the same.' },
      { q: 'Is patient data safe?', a: 'Your records sit in their own encrypted database, backed up every day. Each staff member sees only what you allow, and every change is logged with who made it.' },
    ],
  },
  next: { label: 'Next counter', name: 'Restaurants and cafés', href: '/foodbase' },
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
    slip: { said: 'Is there a table for four at 8?', kind: 'Guest', via: 'Booking form, 19:12' },
    record: { kind: 'Reservations', row: ['Table 6', 'Sat 20:00', 'Confirmed'] },
    token: { label: 'Now serving', value: 'T6' },
    variant: 'flipped',
    ctas: [
      { label: 'Book a call', href: '/contact', arrow: '→' },
      { label: 'View demo', href: 'https://foodbase.brandbase.in', arrow: '↗' },
      { label: 'Follow one night', href: '#day', arrow: '↓' },
    ],
  },
  day: {
    title: 'One Saturday night at the pass.',
    intro:
      'Follow a booked table and a delivery order through one service. Above the line is what the guest or the floor sees. Below it is what Foodbase keeps, without anyone shouting across the pass.',
    clockLabel: 'Service pass',
    where: 'One night',
    variant: 'pass',
    moments: [
      {
        time: '19:12',
        clock: '19:12',
        title: 'A table for four, booked from your website.',
        heard: { text: 'Your table for four is confirmed for Saturday at 8:00 pm. Need to change it? Use the link in this email.', by: 'Sent to the guest, email' },
        record: { kind: 'Reservations', row: ['Table 6', 'Sat 20:00', 'Confirmed'] },
      },
      {
        time: '19:12',
        clock: '19:13',
        title: 'You hear about it before the guest closes the tab.',
        heard: { text: 'New booking: Table 6, four guests, Saturday 8:00 pm.', by: 'Sent to the owner, Telegram' },
        record: { kind: 'Alerts', row: ['Booking', 'Telegram', 'Sent'] },
      },
      {
        time: '20:18',
        clock: '20:18',
        title: 'Their order goes onto the kitchen screen, dish by dish.',
        heard: { text: 'Table 6: two dan dan noodles, one gyoza, one crispy chicken. Extra chilli on the side.', by: 'Shown on the kitchen display' },
        record: { kind: 'Kitchen', row: ['Ticket 6589', '4 items', 'Cooking'] },
      },
      {
        time: '20:26',
        clock: '20:26',
        title: 'A delivery order comes in. The address is checked first.',
        heard: { text: 'Order 9412 is confirmed. Follow it here while it’s cooked and sent out.', by: 'Sent to the customer, email' },
        record: { kind: 'Delivery', row: ['Order 9412', '4.2 km', 'In range'] },
      },
      {
        time: '20:40',
        clock: '20:40',
        title: 'The last gyoza of the day sells. It leaves the menu by itself.',
        heard: { text: 'Shiitake gyoza is sold out for today.', by: 'Shown on the online menu' },
        record: { kind: 'Stock', row: ['Gyoza', 'Limit 40', 'Sold out'] },
      },
      {
        time: '21:35',
        clock: '21:35',
        title: 'They settle at the counter. Table 6 is free again.',
        heard: { text: 'Table 6 settled by UPI. Ready for the next guests.', by: 'Shown on POS and tables' },
        record: { kind: 'Billing', row: ['Table 6', 'Paid', 'Free'] },
      },
      {
        time: 'Monday morning',
        clock: 'Mon',
        title: 'The weekend is already counted.',
        heard: { text: 'Saturday: orders, bookings, top dishes and repeat guests, ready to download.', by: 'Shown in sales reports' },
        record: { kind: 'Reports', row: ['Saturday', 'Revenue', 'CSV ready'] },
      },
    ],
  },
  modules: {
    title: 'What’s inside.',
    intro: 'Six parts on one database. It runs on any tablet, laptop or phone your floor already uses.',
    variant: 'split',
    items: [
      { name: 'Table bookings', line: 'Guests pick a date, time and party size from your real availability, on your site or ours. They change or cancel from the link in their email.', inside: ['Embeddable form', 'Holidays blocked off'] },
      { name: 'Online orders', line: 'Delivery and pickup from your own menu, with no commission. Pay with Razorpay or on arrival, then follow the order live.', inside: ['Delivery radius check', 'Promo codes'] },
      { name: 'Kitchen display', line: 'Orders land on a kitchen screen, dish by dish. Cooks mark each one cooking or ready.', inside: ['Per dish status', 'Any screen'] },
      { name: 'Dine-in billing', line: 'Open a table or a walk-in, add items to the bill and settle at the counter.', inside: ['Floor and tables', 'Walk-ins too'] },
      { name: 'Menu and stock', line: 'Change dishes, prices and photos any time. Set a daily limit and a dish sells out on its own.', inside: ['Daily stock limits', 'Photos and prices'] },
      { name: 'Reports and alerts', line: 'Revenue, orders, bookings and repeat guests, ready to download. Every new order and booking pings you on Telegram.', inside: ['CSV export', 'Telegram alerts'] },
    ],
    screen: restaurantSystem.screen,
    fitted: {
      title: 'Fitted to your kitchen',
      items: [
        { name: 'Cafés', line: 'Pickup orders and walk-in bills' },
        { name: 'Fine dining', line: 'Bookings and floor tables' },
        { name: 'Cloud kitchens', line: 'Delivery with a radius check' },
        { name: 'Groups', line: 'Every outlet, one dashboard' },
      ],
    },
  },
  demo: {
    title: 'Open it and look around.',
    intro: 'A sample restaurant with a full menu and a busy floor. Open a table, send an order to the kitchen, check the night’s numbers.',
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
      { q: 'Can I try it before we talk?', a: 'Yes. Open the demo at foodbase.brandbase.in, take an order at a table and watch it reach the kitchen screen.' },
      { q: 'Do you take a cut of online orders?', a: 'No. Customers order from your own menu and pay through Razorpay or on delivery. There is no commission per order.' },
      { q: 'Can guests change a booking?', a: 'Yes. Every booking email carries a link to check, move or cancel it. No account or password needed.' },
      { q: 'Do we need specific POS hardware?', a: 'No. Foodbase runs on any tablet, laptop or phone. You don’t need to buy POS terminals.' },
      { q: 'We run more than one outlet. Does that work?', a: 'Yes. Each outlet gets its own data and logins, and you see all of them from one dashboard.' },
    ],
  },
  next: { label: 'Next counter', name: 'Custom systems', href: '/custom-systems' },
};

// ---------- Custom systems ----------

const customSystem = systems.items.find((s) => s.id === 'custom')!;

/** A deal tracker we built, shown as an example (no client or product names). Used on custom systems and Our work. */
const dealTrackerScreens: NonNullable<SystemPage['demo']>['screens'] = [
  { ...customSystem.screen, name: 'One deal' },
  { src: '/images/products/custom/board.png', alt: 'Custom deal tracker board: deals sorted by gate, from pre-deal to post-M&A', width: 1378, height: 766, caption: 'Deal tracker / All deals', name: 'All deals' },
  { src: '/images/products/custom/conversation.png', alt: 'Custom deal tracker conversation log, with the assistant answering a question about a warning', width: 1381, height: 762, caption: 'Deal tracker / Conversation', name: 'Conversation' },
  { src: '/images/products/custom/assistant.png', alt: 'Custom deal tracker messages, where the assistant answers the CFO', width: 1382, height: 763, caption: 'Deal tracker / Assistant', name: 'Assistant' },
];

export const customSystems: SystemPage = {
  path: '/custom-systems',
  meta: {
    title: 'Custom software, CRMs and B2B systems | BrandBase',
    description:
      'Management systems, CRMs, customer and staff apps, and B2B software, built from a blank page around how your business works. From ₹15,000, no per-user fees.',
  },
  hero: {
    where: 'Custom systems',
    crumb: [{ label: 'Home', href: '/' }, { label: 'Systems' }, { label: 'Custom systems' }],
    title: 'Software built around your business.',
    intro:
      'Management systems, CRMs, apps for your customers and staff, and B2B software for the businesses you sell to. Built from a blank page around how you already work, not bent to fit a template. The code and data are yours.',
    slip: { said: 'Can you build something just for how we work?', kind: 'Owner', via: 'Phone, 11:20' },
    record: { kind: 'Scope', row: ['Your workflow', 'Fixed price', 'Agreed'] },
    token: { label: 'Starts at', value: '₹15k' },
    variant: 'pipeline',
    stages: ['Management', 'CRM', 'Apps', 'B2B'],
    ctas: [
      { label: 'Book a call', href: '/contact', arrow: '→' },
      { label: 'See what we build', href: '#day', arrow: '↓' },
    ],
  },
  day: {
    title: 'Whatever your business runs on.',
    intro:
      'A few of the kinds of software we build. Above the line is what people see and hear. Below it is what the system keeps. Yours is built around your own work, whatever that is.',
    clockLabel: 'Kind of system',
    where: 'What we build',
    variant: 'pipeline',
    moments: [
      {
        time: 'Management system',
        clock: 'OPS',
        title: 'Run the whole operation from one place.',
        heard: { text: 'Order 5521 is packed and assigned to Ravi for delivery this afternoon.', by: 'Shown to the operations team' },
        record: { kind: 'Operations', row: ['Order 5521', 'Packed', 'Assigned'] },
      },
      {
        time: 'CRM',
        clock: 'CRM',
        title: 'Every lead followed up, nobody forgotten.',
        heard: { text: 'Follow up with Mehta Traders today. Their quote expires on Friday.', by: 'Reminder to the sales team, WhatsApp' },
        record: { kind: 'Pipeline', row: ['Lead 218', 'Quote sent', 'Follow up'] },
      },
      {
        time: 'Customer app',
        clock: 'APP',
        title: 'Your customers book, order and track on their phone.',
        heard: { text: 'Your service visit is booked for Thursday at 11:00. Track the technician from this link.', by: 'Sent to the customer, from your app' },
        record: { kind: 'Bookings', row: ['Visit 0907', 'Thu 11:00', 'Confirmed'] },
      },
      {
        time: 'B2B software',
        clock: 'B2B',
        title: 'Dealers and clients order from their own login.',
        heard: { text: 'Your reorder of 40 cartons is confirmed at your agreed rate. Dispatch is tomorrow.', by: 'Sent to the dealer, from the portal' },
        record: { kind: 'Dealer orders', row: ['Dealer 044', '40 cartons', 'Confirmed'] },
      },
      {
        time: 'Staff app',
        clock: 'TEAM',
        title: 'Your team works from their phones, not a group chat.',
        heard: { text: 'Site 12 installation is done. Photos and the customer’s sign-off are uploaded.', by: 'Sent from the field team’s app' },
        record: { kind: 'Field jobs', row: ['Site 12', 'Installed', 'Signed off'] },
      },
      {
        time: 'Owner’s view',
        clock: 'DASH',
        title: 'You see how the business is doing without asking.',
        heard: { text: 'Three deliveries are running late today. Two quotes are waiting on your approval.', by: 'Sent to the owner, every evening' },
        record: { kind: 'Dashboard', row: ['Today', '3 late', '2 to approve'] },
      },
    ],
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
    fitted: {
      title: 'Built for your kind of business',
      items: [
        { name: 'Sales teams', line: 'CRM, quotes and follow-ups' },
        { name: 'Operations', line: 'Stock, orders and dispatch' },
        { name: 'B2B sellers', line: 'Dealer and client portals' },
        { name: 'Service businesses', line: 'Bookings and field teams' },
      ],
    },
  },
  demo: {
    title: 'Examples, not a menu.',
    intro:
      'A recruiting desk where an assistant drafts candidate messages for a recruiter to approve, and a deal tracker that answers questions about any deal. They show the kind of work we do. Yours starts from how your business runs, whatever that is.',
    href: '/contact',
    cta: 'Tell us what you run',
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
      { k: 'Builds start at', v: '₹15,000' },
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
      { q: 'How much does it cost?', a: 'Builds start at ₹15,000. The price depends on what the software does, the data it holds and what it connects to. After a 15 minute call we give you a fixed price before any work starts.' },
      { q: 'Do you charge per user?', a: 'No. Add as many logins as you need. Hosting and support are a separate monthly fee.' },
      { q: 'Who owns the software?', a: 'You do. The code and the data are yours.' },
      { q: 'What if our needs change later?', a: 'Two rounds of changes are included after hand over. After that we keep building with you as the business grows.' },
    ],
  },
  next: { label: 'Now step round to the front', name: 'Websites', href: '/website-solutions/premium-static-websites' },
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
      src: '/images/work/cafe-coffee.jpg',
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
    crumb: [{ label: 'Home', href: '/' }, { label: 'Websites' }, { label: 'Custom web design' }],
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
      src: '/images/work/clinic.jpg',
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
    slip: { said: 'Is the medium pack in stock?', kind: 'Shopper', via: 'Storefront, 15:02' },
    record: { kind: 'Stock', row: ['Medium', 'In stock', 'Reserved'] },
    token: { label: 'Built for', value: 'SHOP' },
    variant: 'pipeline',
    stages: ['Google Shopping', 'Cart + coupon', 'UPI or card', 'Shipped'],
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
        title: 'She pays by UPI in two taps.',
        heard: { text: 'Order 882 confirmed. We’re packing your two packs now.', by: 'Sent to the buyer, WhatsApp' },
        record: { kind: 'Payment', row: ['Order 882', 'UPI paid', 'Confirmed'] },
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
        highlights: ['10 to 500+ SKUs', 'UPI and cards ready', 'Fast order admin'],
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
      { name: 'Payment and coupons', line: 'UPI, cards and wallets through Razorpay, Stripe or the gateway you already use, plus discount codes and seasonal offers.', inside: ['UPI and cards', 'Discount rules'] },
      { name: 'Inventory and shipping', line: 'Real-time stock sync across channels with automated shipping rates and label printing.', inside: ['Live stock sync', 'Shipping labels'] },
      { name: 'Product CMS', line: 'Add products, categories and journal posts yourself without touching code.', inside: ['Shopify or headless', 'Category CMS'] },
      { name: 'Search and tracking', line: 'Google Shopping SEO, AI search schema, conversion tracking and monthly reports.', inside: ['Shopping SEO', 'Monthly reports'] },
      { name: 'Security and backups', line: 'PCI-compliant checkout, SSL, automated backups, two free revisions and ongoing care.', inside: ['SSL and backups', 'Two free revisions'] },
    ],
    screen: {
      src: '/images/work/caelum.jpg',
      alt: 'Caelum storefront and order management build by BrandBase',
      width: 1920,
      height: 912,
      caption: 'Caelum / Order management',
    },
    fitted: {
      title: 'Fitted to your catalogue',
      items: [
        { name: 'D2C brands', line: 'Headless Next.js storefronts' },
        { name: 'Food brands', line: 'Fresh packs and local dispatch' },
        { name: 'Retail shops', line: 'One stock count for shop and site' },
        { name: 'Digital goods', line: 'Instant checkout and delivery' },
      ],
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
    crumb: [{ label: 'Home', href: '/' }, { label: 'Websites' }, { label: 'Brand management' }],
    title: 'Your brand looked after, every month.',
    intro:
      'We build your visual kit in Figma, turn raw phone clips into edited reels, publish pre-approved monthly calendars and route customer DMs to your desk.',
    slip: { said: 'Are you open for brunch this Sunday?', kind: 'Follower', via: 'Instagram DM, 11:20' },
    record: { kind: 'DM routed', row: ['Brunch', 'Replied', 'Desk linked'] },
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
      src: '/images/work/barooq.jpg',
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
  custom: {
    title: 'Built from a blank page.',
    intro: 'One example: a deal tracker we built this way, for teams running mergers and acquisitions. Every deal moves through five gates, the numbers sit beside their source files, and an assistant answers questions about any deal.',
    href: '/custom-systems',
    cta: 'See custom systems',
    host: 'A custom system',
    screens: dealTrackerScreens,
  } satisfies NonNullable<SystemPage['demo']>,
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
      'No packages to pick from. We scope each system around how your business works, then give you a fixed price before any work starts.',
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
        name: 'Clinic system (MedBase)',
        price: '₹18,000 to ₹32,000',
        note: 'Depending on the number of doctors and branches, speciality charts such as dental, and which parts you switch on.',
        inside: ['Live queue and appointments', 'Visit records', 'Billing and accounts', 'Pharmacy stock', 'WhatsApp and reviews'],
        href: '/contact',
        cta: 'Book a call',
      },
      {
        name: 'Restaurant and café (Foodbase)',
        price: '₹18,000 to ₹30,000',
        note: 'Depending on the number of outlets, kitchen stations, and whether you take delivery and pickup orders online.',
        inside: ['Table bookings', 'Online orders, no commission', 'Kitchen display', 'Dine-in billing', 'Sales reports'],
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
    title: 'Privacy policy and data protection | BrandBase',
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
    title: 'Terms of service and code ownership | BrandBase',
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
