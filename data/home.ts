// Words for the homepage. Half of it is the software a business runs on (MedBase, Foodbase, custom systems),
// a quarter is websites and a quarter is growth. Same rules as data/site.ts: sentence case, Indian English,
// no em or en dashes, no invented numbers or quotes. Names, prices and bookings inside the demos are samples,
// and each demo says so. The FAQ, the client list, the systems and the comparison live in data/site.ts.
import type { pictures } from './subjects';

type Part = string | { word: string; href: string; id: 'medbase' | 'foodbase' | 'custom' | 'websites' | 'growth' };

export const home = {
  hero: {
    /** One sentence that is also the menu: every coloured word is a link to its page. */
    parts: [
      'We make the software that runs ',
      { word: 'clinics', href: '/medbase', id: 'medbase' },
      ', ',
      { word: 'restaurants', href: '/foodbase', id: 'foodbase' },
      ' and ',
      { word: 'any other business', href: '/custom-systems', id: 'custom' },
      ', and the ',
      { word: 'websites', href: '#websites', id: 'websites' },
      ' and ',
      { word: 'posts', href: '#growth', id: 'growth' },
      ' that bring people in.',
    ] as Part[],
    note: 'BrandBase is a small studio in Mumbai. The code and the data stay yours.',
    whatsapp: 'WhatsApp us',
  },

  clinics: {
    name: 'MedBase, for clinics',
    title: 'Nobody asks how long it will take.',
    line: 'MedBase runs the queue, the visit records, the bills and the medicine stock in general, skin, hair and dental clinics. When it’s almost your turn, it tells you on WhatsApp.',
    more: 'See MedBase',
    demo: { label: 'Try the live demo', href: 'https://medbase.brandbase.in' },
    queue: {
      label: 'A sample clinic’s queue',
      doctor: 'With the doctor',
      waiting: 'Waiting',
      action: 'Send in the next patient',
      next: 'Next',
      message: (name: string) => `${name}, you’re next. Please come to the front desk.`,
      from: 'Your clinic, on WhatsApp',
      note: 'Sent by itself. The names are samples.',
      people: [
        { name: 'Ananya Verma', why: 'Throat infection' },
        { name: 'Rahul Jain', why: 'Skin review' },
        { name: 'Harsh Patel', why: 'Hair treatment' },
        { name: 'Meera Kulkarni', why: 'Dental cleaning' },
        { name: 'Farida Shaikh', why: 'Blood pressure' },
        { name: 'Joseph D’Souza', why: 'Stitches out' },
        { name: 'Kavya Nair', why: 'Acne follow-up' },
      ],
    },
    register: 'An old OPD register, no longer needed',
  },

  restaurants: {
    name: 'Foodbase, for restaurants and cafés',
    title: 'Order it once. The kitchen and the bill both have it.',
    line: 'Foodbase takes the order at the table, on your website or for delivery, shows it on the kitchen screen and adds it to the bill. No paper slips, and no commission on your own online orders.',
    more: 'See Foodbase',
    demo: { label: 'Try the live demo', href: 'https://foodbase.brandbase.in' },
    table: {
      label: 'Table 6 at a sample restaurant',
      hint: 'You’re at table 6. Order something.',
      bill: 'Table 6',
      total: 'Total',
      kitchen: 'In the kitchen',
      remove: 'take it off',
      note: 'Sample dishes and prices.',
    },
  },

  office: {
    name: 'Custom systems, for everyone else',
    title: 'What do you run?',
    line: 'If there’s no ready software for your kind of business, we build it. Pick the closest one and see what yours could look after.',
    more: 'See custom systems',
    note: 'These are examples. Yours starts from how your day runs.',
    kinds: [
      {
        id: 'wholesale', name: 'A wholesale business', picture: 'carton',
        holds: [
          ['Dealers place their own orders', 'Mehta Traders, 40 cartons'],
          ['Every dealer sees their own rate', '₹1,560 a carton'],
          ['Stock in each godown', 'Bhiwandi, 212 left'],
          ['Deliveries, with proof', 'Signed at 2:41 pm'],
          ['Who owes you, and since when', '₹94,000, 6 days late'],
        ],
      },
      {
        id: 'gym', name: 'A gym', picture: 'plate',
        holds: [
          ['Members and their plans', 'Sana, 6 months'],
          ['Fees due, reminded on WhatsApp', '14 this week'],
          ['Classes and who has booked', 'Spin at 7 am, 3 places left'],
          ['Trainers’ hours', 'Imran, 6 am to 2 pm'],
          ['Check-in at the door', '61 people today'],
        ],
      },
      {
        id: 'property', name: 'Flats on rent', picture: 'keys',
        holds: [
          ['Every flat and who lives in it', 'B-402, the Raos'],
          ['Rent due and rent received', '₹38,000, paid on the 3rd'],
          ['Repairs, from message to done', 'Kitchen tap, plumber at 5'],
          ['Agreements and end dates', 'Ends on 31 March'],
          ['Which key is with whom', 'Spare set, at the gate'],
        ],
      },
      {
        id: 'salon', name: 'A salon', picture: 'comb',
        holds: [
          ['Appointments, stylist by stylist', 'Ritu, 4 today'],
          ['What each client had last time', 'Same colour, 20 minutes'],
          ['Products running low', 'Developer, 2 bottles'],
          ['Commission, worked out daily', 'Ritu, ₹1,240'],
          ['A reminder the day before', 'Sent at 6 pm'],
        ],
      },
      {
        id: 'bakery', name: 'A bakery', picture: 'tray',
        holds: [
          ['Cake orders, with the photo', 'Blue dinosaur, Saturday'],
          ['Shop and wholesale in one book', 'Café order, 60 pav'],
          ['What to buy for tomorrow', '18 kg flour'],
          ['The delivery round', '9 stops, starts at 5 am'],
          ['Cash and UPI, tallied', 'Matches'],
        ],
      },
    ] satisfies { id: string; name: string; picture: keyof typeof pictures; holds: [string, string][] }[],
  },

  logins: {
    title: 'Hire ten people. The bill doesn’t change.',
    line: 'Most business software charges you for every person who signs in, every month. Ours has one flat hosting fee, so you never have to think twice about giving someone a login.',
    people: 'People using it',
    fewer: 'One person fewer',
    more: 'One person more',
    rented: 'Software you rent',
    rentedLine: (n: number) => `${n} ${n === 1 ? 'fee' : 'fees'}, every month`,
    ours: 'A BrandBase system',
    oursLine: '1 hosting fee, every month',
    facts: [
      { name: 'Your data', line: 'It sits in your own private database. Nobody else can sell it, lock it or lose it.' },
      { name: 'Your code', line: 'Once it’s paid for, it belongs to you. Any good developer can pick it up after us.' },
      { name: 'Your first day', line: 'We train your staff and set up their logins, so they start on the day it goes live.' },
    ],
  },

  websites: {
    name: 'Websites',
    title: 'They look you up before they walk in.',
    line: 'We build what they find: a site that opens fast on any phone and feeds straight into the system behind it. Book the table and see.',
    booking: {
      label: 'A booking on a sample restaurant’s website, and the restaurant’s own list',
      place: 'Kokum Kitchen',
      ask: 'A table for two tonight?',
      times: ['7:30', '8:00', '8:30', '9:00'],
      full: 'Full',
      action: (time: string) => `Book ${time} pm`,
      done: 'You’re booked.',
      doneLine: (time: string) => `See you at ${time} pm.`,
      again: 'Book another',
      list: 'Tonight at the restaurant',
      by: 'from the website, just now',
      guest: 'You',
      rows: [
        { time: '7:30', name: 'Deepa Rao', how: 'phoned' },
        { time: '8:00', name: 'The Fernandes family', how: 'from the website' },
        { time: '9:00', name: 'Arjun Shetty', how: 'walked in to ask' },
      ],
      note: 'Kokum Kitchen is made up. Baaroq, below, takes real bookings like this.',
    },
    shopsTitle: 'Some of ours. All of them are live.',
    shopsNote: 'Open any of them on your phone.',
    all: 'See all our work',
    kinds: [
      { name: 'Premium static websites', line: 'A fast, good-looking site that we host and keep up to date.', href: '/website-solutions/premium-static-websites' },
      { name: 'Custom web design', line: 'Bookings, patient logins and dashboards, built into the site.', href: '/website-solutions/custom-web-design' },
      { name: 'eCommerce', line: 'Shopify or custom stores, with payments, stock and a quick checkout.', href: '/website-solutions/ecommerce-development' },
    ],
  },

  growth: {
    name: 'Growth',
    title: 'You run the business. We run its social media.',
    line: 'We plan the month, design the posts, publish them and answer the comments. Nothing goes out until you’ve said yes. Try it.',
    week: {
      label: 'Three posts waiting for your approval',
      posts: [
        { id: 'bakery', day: 'Monday, 7 am', name: 'Subah Bakery' },
        { id: 'dental', day: 'Wednesday, 9 am', name: 'Tara Dental' },
        { id: 'gym', day: 'Friday, 6 pm', name: 'Loha Gym' },
      ],
      action: 'Approve',
      stamp: 'Yes',
      waiting: 'Waiting for your yes',
      done: 'Approved. It goes out by itself.',
      note: 'The businesses are made up. The posts are ours.',
    },
    ways: [
      { name: 'Social media', line: 'A separate plan for each channel, posts people stop for, and replies to the ones who write in.', href: '/growth' },
      { name: 'Brand management', line: 'A design kit in Figma, reels cut from your phone clips and a calendar you approve, every month.', href: '/growth-solutions/brand-management' },
    ],
  },
};
