// Words for /custom-systems. The page starts in the spreadsheet a business runs on today and ends in the tool that
// replaces it. Facts, FAQ, fit, steps, demo screens and metadata still come from `customSystems` in data/pages.ts
// (also read by the schema, the sitemap and the AI files). Every name and amount in the drawings is a sample.

export type Order = {
  id: string;
  /** As typed in the sheet: party, quantity, amount, paid?, remarks. */
  sheet: [string, string, string, string, string];
  /** The same order in the finished system. */
  name: string;
  group: 'you' | 'today' | 'done';
  line: string;
  when: string;
  action?: string;
};

export const custom = {
  hero: {
    title: 'Your business has outgrown this sheet.',
    intro:
      'We build the software that replaces it: management systems, CRMs, apps and B2B portals, made around the way you already work. From ₹15,000, with a fixed price before we start.',
    more: { label: 'See what we build', href: '#build' },
    columns: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
    /** Row by row, A to H. An empty string is an empty cell. */
    rows: [
      ['Party name', 'Qty', 'Amount', 'Paid?', 'Sent?', 'Who', 'Remarks', 'DO NOT DELETE'],
      ['Mehta Traders', '40 ctn', '62400', 'paid??', '', 'Ravi', 'ask Ravi', ''],
      ['Shree Stores', '12 ctn', '18,900', 'PAID', 'tue', 'Ravi', 'ok', '=C2-D2'],
      ['new bharat mart', '25', '37500/-', 'half', 'no', '', 'call back FRI', '#REF!'],
      ['', '', '', '', '', '', 'same as last time', '#REF!'],
      ['', '', '', '', '', '', 'urgent!!', ''],
      ['', '', '', '', '', '', 'see WhatsApp', 'old rate'],
      ['', '', '', '', '', '', 'Sunil knows', ''],
      ['', '', '', '', '', '', '', 'check with CA'],
      ['', '', '', '', '', '', 'cheque in drawer', ''],
      ['', '', '', '', '', '', 'dont call before 11', '94000'],
      ['', '', '', '', '', '', '', '94000 (new)'],
      ['', '', '', '', '', '', 'in the other file', ''],
      ['Patel & Sons', '60 ctn', '94,000', 'not paid', 'yes?', 'Sunil', 'urgent!!', 'who changed this'],
      ['laxmi general', '8', '12400', 'paid', 'sent', '', 'ok', ''],
      ['Royal Provision', '30 ctn', '45000', 'cheque?', '', 'Sunil', 'Sunil knows', ''],
      ['Mehta Traders', '40', '62,400', 'paid', '', '', 'duplicate?', ''],
    ],
    /** Two people in the same file. Row and column count from 0. */
    edits: [
      { who: 'Ravi', at: [13, 3], text: 'paid' },
      { who: 'Accounts', at: [13, 3], text: 'NOT paid' },
      { who: 'Ravi', at: [6, 6], text: 'see WhatsApp group 2' },
      { who: 'Accounts', at: [3, 7], text: 'pls dont touch' },
    ] as { who: string; at: [number, number]; text: string }[],
    tabs: ['Orders', 'Orders (2)', 'Orders FINAL', 'Orders FINAL new', 'Ravi copy'],
  },
  sorted: {
    title: ['The same six orders,', 'sorted for you.'] as [string, string],
    intro: 'Nothing new was typed. The system knows who owes you, what’s leaving today and what’s finished.',
    sheet: 'In the sheet',
    system: 'In your system',
    pick: 'Show the orders',
    head: ['Party name', 'Qty', 'Amount', 'Paid?', 'Remarks'],
    groups: { you: 'Needs you today', today: 'Going out today', done: 'Finished' },
    sent: 'Reminder sent',
    note: 'A sample wholesaler. Yours would be set up for what you do.',
    orders: [
      { id: 'mehta', sheet: ['Mehta Traders', '40 ctn', '62400', 'paid??', 'ask Ravi'], name: 'Mehta Traders', group: 'today', line: '40 cartons, with Ravi', when: '2:30 pm' },
      { id: 'shree', sheet: ['Shree Stores', '12 ctn', '18,900', 'PAID', 'sent tue'], name: 'Shree Stores', group: 'done', line: '12 cartons, delivered and paid', when: 'Tuesday' },
      { id: 'bharat', sheet: ['new bharat mart', '25', '37500/-', 'half', 'call back FRI'], name: 'New Bharat Mart', group: 'you', line: 'Half is paid. ₹18,750 is due on Friday.', when: '₹18,750', action: 'Send a reminder' },
      { id: 'patel', sheet: ['Patel & Sons', '60 ctn', '94,000', 'not paid', 'urgent!!'], name: 'Patel & Sons', group: 'you', line: '60 cartons delivered. Payment was due yesterday.', when: '₹94,000', action: 'Send a reminder' },
      { id: 'laxmi', sheet: ['laxmi general', '8', '12400', 'paid', 'ok'], name: 'Laxmi General', group: 'done', line: '8 cartons, delivered and paid', when: 'Monday' },
      { id: 'royal', sheet: ['Royal Provision', '30 ctn', '45000', 'cheque?', 'Sunil knows'], name: 'Royal Provision', group: 'today', line: '30 cartons, with Sunil', when: '4:00 pm' },
    ] satisfies Order[],
  },
  build: {
    title: 'What we build.',
    was: 'Instead of',
    kinds: [
      {
        id: 'ops', name: 'Management systems', was: 'stock_final_v7.xlsx',
        line: 'Stock, orders, dispatch, staff and accounts in one place. Nobody has to ask for the latest file.',
      },
      {
        id: 'crm', name: 'CRMs', was: 'a diary on someone’s desk',
        line: 'Every lead has a next step, a date and a name against it. The system chases, so you don’t have to.',
      },
      {
        id: 'apps', name: 'Customer and staff apps', was: 'a group chat with 143 unread',
        line: 'Customers book and track on their phone. Your team gets the job, the address and the sign-off on theirs.',
      },
      {
        id: 'b2b', name: 'B2B portals', was: 'rate_list_old.pdf',
        line: 'Dealers log in, see their own rates and order again in a minute. Their invoices are there too.',
      },
    ],
    ops: {
      title: 'Stock',
      items: [
        { name: 'Sunflower oil, 1 L', left: 320, of: 400 },
        { name: 'Basmati rice, 5 kg', left: 186, of: 300 },
        { name: 'Toor dal, 1 kg', left: 24, of: 250, low: 'Reorder today' },
        { name: 'Sugar, 1 kg', left: 410, of: 500 },
      ],
      unit: 'left',
    },
    crm: {
      title: 'Call today',
      who: 'Kavita, Sunrise Hotels',
      why: 'Their quote for ₹1,20,000 ends on Friday.',
      last: 'Last spoke 6 days ago, about delivery dates',
      go: 'Log the call',
      done: 'Logged. Next: Friday, 11 am',
      steps: [{ name: 'Asked', n: 14 }, { name: 'Quoted', n: 6 }, { name: 'Won', n: 3 }],
    },
    apps: { title: 'Your technician is on the way', eta: '11:10 am', who: 'Imran, AC service', call: 'Call Imran' },
    b2b: {
      hello: 'Welcome back, Gupta Agencies',
      item: 'Sunflower oil, 1 L',
      rate: 142, mrp: 175, pack: 12, qty: 40,
      packed: '12 in a carton', your: 'Your rate', printed: 'MRP', cartons: 'cartons', order: 'Order again', done: 'Ordered. It leaves tomorrow.',
    },
  },
  parts: {
    title: 'Most of them also have',
    items: [
      { name: 'Approvals', line: 'Who can see, change and approve what. Every change carries a name.' },
      { name: 'Messages', line: 'WhatsApp and email alerts that send themselves.' },
      { name: 'Payments', line: 'Razorpay or Paytm, with receipts.' },
      { name: 'Reports', line: 'What’s next, what’s stuck and how the month is going.' },
      { name: 'Your old data', line: 'We bring it across and connect the tools you want to keep.' },
    ],
  },
  examples: {
    title: 'Some of what we’ve built.',
    intro: 'We’ve built many more, each for a different business. No two look alike, because no two businesses work alike.',
    items: [
      { name: 'A recruiting desk', line: 'An assistant drafts the messages to candidates. A recruiter approves each one before it goes.', shots: [0] },
      { name: 'A deal tracker', line: 'The team sees what’s left before a deal can move on, and can ask it questions about any of them.', shots: [1, 2, 3] },
    ],
  },
  start: {
    title: 'You see it before we build it.',
    price: 'From ₹15,000',
    points: ['A fixed price before work starts.', 'No charge per login. Hosting and support are a separate monthly fee.', 'The code and the data are yours.'],
    priceLink: { label: 'See pricing', href: '/pricing' },
    notes: ['Order comes on WhatsApp', 'Ravi writes it in the diary', 'Nobody tells accounts'],
    breaks: 'It breaks here',
    comment: 'Can the amount be bigger?',
    card: { name: 'Mehta Traders', amount: '₹62,400', button: 'Mark delivered', done: 'Delivered by Ravi, 4:10 pm' },
  },
  next: { label: 'Need a website too?', name: 'See websites', href: '/website-solutions/premium-static-websites' },
};
