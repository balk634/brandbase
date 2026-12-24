// Words for the three pages under /website-solutions. Facts, FAQ, fit, steps, plans and metadata still come from
// `staticSites`, `customWeb` and `ecommerce` in data/pages.ts (also read by the schema, the sitemap and the AI files).
// Kaaj (a tailor), Nine Rooms (a guesthouse) and Jhaag (a soap maker) are made up, and each page says so.

const img = (n: string, width: number, height: number) => ({ src: `/images/websites/${n}.webp`, width, height });

// ---------- Premium static websites: a small shop, and a site that stays right ----------

export const staticPage = {
  hero: {
    title: 'A fast website, without the upfront bill.',
    intro: 'We design it, host it and keep it up to date. You pay by the month or by the year.',
    more: { label: 'See how changes work', href: '#changes' },
    sign: {
      open: { src: '/images/offers/browser-sign-open.webp', width: 1300, height: 1226 },
      closed: { src: '/images/offers/browser-sign-closed.webp', width: 1300, height: 1226 },
    },
    facts: [
      { big: '₹0', line: 'to pay before we start' },
      { big: 'Under 14', line: 'business days until you’re live' },
      { big: 'Every edit', line: 'done for you, as part of the plan' },
    ],
  },
  changes: {
    title: 'Text us. It’s changed.',
    intro: 'No dashboard to learn and no password to lose. Send a message the way you’d send it to a friend, and we change the site for you.',
    pick: 'Send a message',
    from: 'BrandBase',
    hello: 'Your site is live. Tell us whenever something changes.',
    // Already changed, and all four are on the sample site beside the chat.
    before: [
      ['Can it say when we’re open?', 'It’s the first line on the site now.'],
      ['Can people WhatsApp us from the site?', 'Yes. There’s a button by the prices now.'],
      ['Customers keep asking the way', 'There’s a map under Find us now.'],
      ['Trousers are ₹750 from Monday', 'Set for Monday.'],
    ] as [string, string][],
    reply: 'Done. Have a look.',
    again: 'Start again',
    note: 'Kaaj is made up. Small changes usually go live the same day.',
    messages: [
      { id: 'photo', chip: 'A new photo', text: 'New shirts are in. Use this photo on top' },
      { id: 'closed', chip: 'Closed on Thursday', text: 'We’re closed on Thursday. Sister’s wedding!' },
      { id: 'price', chip: 'A new price', text: 'Shirt stitching is ₹650 now' },
    ],
    shop: {
      name: 'Kaaj',
      address: 'kaaj.in',
      links: ['Shirts', 'Alterations', 'Find us'],
      line: 'Shirts cut for you, in Dadar.',
      threads: { ...img('tailor-threads', 1500, 1130), alt: 'Five spools of thread on dark blue cloth' },
      shirt: { ...img('tailor-shirt', 1300, 1300), alt: 'A folded shirt with blue stripes on orange cloth' },
      open: 'Open today, 10 am to 8 pm',
      closed: 'Closed on Thursday. Back on Friday at 10 am',
      prices: [['Shirt, stitched', '₹600'], ['Trousers, stitched', '₹750'], ['A hem or a zip', '₹80']] as [string, string][],
      newPrice: '₹650',
      call: 'WhatsApp the shop',
    },
  },
  visit: {
    title: 'Forty seconds, from Google to your inbox.',
    intro: 'Most people look you up before they step out. This is what they want to know, in the order they want it.',
    steps: [
      { id: 'search', at: '0:00', name: 'She looks you up' },
      { id: 'open', at: '0:04', name: 'Your site opens' },
      { id: 'check', at: '0:09', name: 'She checks the price and the way' },
      { id: 'ask', at: '0:21', name: 'She asks you something' },
      { id: 'inbox', at: '0:40', name: 'It’s in your inbox' },
    ] as const,
    search: { query: 'tailor near dadar', title: 'Kaaj, tailors in Dadar', line: 'Shirts, trousers and alterations.', open: 'Open', hours: 'Closes at 8 pm' },
    check: { place: 'Ranade Road, Dadar West', walk: '4 minutes from the station' },
    ask: { label: 'Your message', text: 'Can you shorten two kurtas by Saturday?', send: 'Send' },
    inbox: { from: 'Your website', subject: 'New message from Farah', text: 'Can you shorten two kurtas by Saturday?', foot: 'Reply to Farah' },
    note: 'An example of one visit.',
  },
  pay: {
    title: 'Nothing on day one. Then one small bill.',
    pick: 'How you pay',
    build: 'We design and build',
    zero: '₹0',
    monthly: { label: 'By the month', line: 'One payment a month. Stop whenever you like.' },
    yearly: { label: 'By the year', line: 'One payment for the year, and it costs you less.' },
    month: 'Month',
    end: 'After month 12',
    endLine: 'you can buy the code at a lower price and own all of it.',
    keys: { src: '/images/objects/keys-ring.webp', width: 1200, height: 1000 },
  },
  real: {
    title: 'This one is open now.',
    name: 'Make My Day Café',
    line: 'A coffee shop with its menu, its hours and the way there on one quick site. When the menu changes, they tell us and we change it.',
    link: 'Open the café’s site',
  },
  weeks: {
    title: 'Two weeks, start to finish.',
    intro: 'The clock starts when we have your logo, your words and your photos. If you don’t have a logo, we make one.',
    names: ['Week one', 'Week two'],
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    /** Which days each step takes: week, first day, how many days. */
    spans: [[0, 0, 2], [0, 2, 3], [1, 0, 4], [1, 4, 1]] as [number, number, number][],
  },
  inside: { title: 'All of this is in the plan.' },
  next: { label: 'Next', name: 'Custom web design', href: '/website-solutions/custom-web-design' },
};

// ---------- Custom web design: a site that does the front desk's work ----------

export const customPage = {
  hero: {
    title: 'A website that does the front desk’s work.',
    intro: 'It takes the booking, knows your regulars and lets your staff change a page. Designed from scratch for you, in two to four weeks.',
    more: { label: 'See it at work', href: '#people' },
    bell: { up: img('desk-bell', 1200, 1200), down: img('desk-bell-pressed', 1200, 1200) },
    ring: 'Ring the bell',
    asks: [
      { who: 'A hotel guest', ask: 'A room for two, Friday to Sunday?', answer: 'Booked. Room 4 is yours.' },
      { who: 'A patient', ask: 'Can I see Tuesday’s report?', answer: 'You’re signed in. Here it is.' },
      { who: 'A gym member', ask: 'Any space in the 7\u00a0am class?', answer: 'Two places left. You’re in.' },
      { who: 'Your manager', ask: 'Checkout is at 11 now.', answer: 'Changed on the site.' },
    ],
    waiting: 'Waiting',
    label: 'Four things people ask a front desk',
  },
  people: {
    title: 'One site. Three people use it.',
    address: 'ninerooms.in',
    guest: { name: 'A new guest', line: 'Sees which nights are free, picks them and books. No phone call, no waiting for a reply.' },
    staff: { name: 'Your staff', line: 'Change the words, the prices and the photos themselves. Nothing on the page breaks.' },
    back: { name: 'A guest who’s been before', line: 'Signs in to find the next stay, the old bills and how they like their tea.' },
    site: {
      name: 'Nine Rooms',
      place: 'Alibag',
      photo: { ...img('guesthouse-door', 1600, 1026), alt: 'A teal door and shuttered window in a sunlit wall, with bougainvillea above' },
      headline: 'Nine rooms by the sea.',
      price: 4200,
      a: 'a night',
      nights: 'Which nights?',
      days: ['Thu 12', 'Fri 13', 'Sat 14', 'Sun 15', 'Mon 16'],
      full: [0],
      start: [1, 2],
      fullLabel: 'Full',
      book: (n: number, total: string) => `Book ${n} ${n === 1 ? 'night' : 'nights'}, ₹${total}`,
      none: 'Pick a night',
      done: 'Booked. Room 4 is yours.',
      change: 'Change the nights',
    },
    edit: {
      title: 'Edit the home page',
      headline: 'Headline',
      price: 'Price a night',
      live: 'Every letter shows on the site as you type.',
      typed: 'Rain on the roof, chai at four.',
    },
    login: {
      hello: 'Welcome back, Farah',
      next: 'Your next stay',
      nothing: 'Nothing booked yet',
      stay: (nights: string) => `${nights}, room 4`,
      rows: [
        ['Last time', 'Ground floor, ginger tea at 6:30'],
        ['Your bills', 'August and January'],
      ] as [string, string][],
    },
    note: 'Nine Rooms is made up. Its site works like the ones we build.',
  },
  keys: {
    title: 'One key per room. No double bookings.',
    intro: 'When a room is booked on the site, its key comes off the hook for everyone. Press one and see.',
    pick: 'Rooms tonight. Press a key to book that room',
    room: 'Room',
    states: { free: 'Free', taken: 'Taken' },
    free: (n: number) => `${n} of 9 ${n === 1 ? 'room' : 'rooms'} free tonight`,
    key: { ...img('room-key-brass', 700, 974) },
    hook: { ...img('hook-brass', 700, 974) },
    taken: [2, 5, 8],
    log: {
      title: (n: number | null) => (n ? `Room ${n} is booked. Four things just happened.` : 'When a room is booked, four things happen.'),
      lines: ['It’s gone from the website', 'It’s on your calendar', 'The guest gets a WhatsApp', 'Your front desk has the name'],
    },
    again: 'Hang the keys back',
    others: 'The same thing works for a doctor’s slots, a table at eight or a place in a class.',
  },
  real: {
    title: 'Four of ours, open now.',
    intro: 'Open one and look around. Each does a front desk’s work of its own.',
    link: 'Open the site',
    items: [
      { work: 'Lumen Clinic', line: 'Patients book a slot and see their records in a login of their own.' },
      { work: 'Baaroq', line: 'Guests reserve a table. The café sees the evening on a dashboard.' },
      { work: 'SunBliss Hotel', line: 'Rooms are booked on the site and managed from one screen.' },
      { work: 'Muscle Fitness Gym', line: 'Members join and book their classes.' },
    ],
  },
  time: {
    title: 'Two to four weeks.',
    intro: 'Mostly it depends on how many pages you need, what the site has to connect to, and how quickly you reply.',
    weeks: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    /** Start and length in weeks, one per step in data/pages.ts. */
    bars: [[0, 0.8], [0.5, 1.3], [1.4, 2.1], [3.3, 0.7]] as [number, number][],
  },
  inside: { title: 'What you get.' },
  next: { label: 'Next', name: 'eCommerce', href: '/website-solutions/ecommerce-development' },
};

// ---------- eCommerce: one order, from the shelf to the next one ----------

export const storePage = {
  hero: {
    title: 'An online store people finish paying in.',
    intro: 'We build it on Shopify, WooCommerce or from scratch, with UPI, stock and shipping labels already working.',
    more: { label: 'See the checkout', href: '#checkout' },
    label: 'A small soap shop. Put bars in the box and pay',
    shelf: 'Put something in the box',
    soaps: [
      { id: 'haldi', name: 'Haldi', price: 180, stock: 12, picture: img('bar-haldi', 800, 600) },
      { id: 'neem', name: 'Neem', price: 160, stock: 9, picture: img('bar-neem', 800, 600) },
      { id: 'rose', name: 'Rose', price: 190, stock: 14, picture: img('bar-rose', 800, 600) },
      { id: 'charcoal', name: 'Charcoal', price: 210, stock: 7, picture: img('bar-charcoal', 800, 600) },
    ],
    left: (n: number) => `${n} left`,
    box: { open: img('carton-open', 1400, 1180), closed: img('carton-closed', 1400, 1180) },
    bill: { empty: 'Nothing in the box yet', ship: 'Delivery', free: 'Free', pay: (t: number) => `Pay ₹${t} by UPI`, off: 'Pick a soap first' },
    done: { title: 'Paid. Order 1042.', line: 'The label is printed, the stock is counted down and Farah has a tracking link.', again: 'Pack another box' },
    note: 'Jhaag is made up. The parts are the ones we build into a real store.',
  },
  checkout: {
    title: 'Where people give up, fixed.',
    pairs: [
      { bad: 'Make an account first', good: 'A phone number is enough' },
      { bad: 'Type out the whole address', good: 'The PIN code fills in the state' },
      { bad: 'Delivery added at the very end', good: 'The full total, from the start' },
      { bad: 'Cards only', good: 'UPI, cards and wallets, through the gateway you use' },
    ],
    phone: {
      shop: 'Jhaag',
      item: 'Haldi soap',
      number: 'Phone',
      sample: '98200 00000',
      pin: 'PIN code',
      start: '682001',
      hint: 'Try your own PIN',
      to: (s: string) => `Delivering to ${s}`,
      wait: 'Six numbers',
      odd: 'Check the PIN code',
      total: 'Total, delivery included',
      price: '₹180',
      pay: 'Pay by UPI',
      paid: 'Paid. Thank you!',
      paidLine: 'Your tracking link is on its way.',
      again: 'Go back',
    },
  },
  packing: {
    title: 'You pack the box. The store does the rest.',
    alt: 'A cardboard box, taped shut, with the shipping label for order 1042 on it',
    steps: [
      { name: 'Paid', line: '₹740 by UPI. The stock drops by four.' },
      { name: 'Packed', line: 'This part is yours.' },
      { name: 'On its way', line: 'Label printed. Tracking link sent.' },
    ],
    still: { src: '/images/websites/packing/still.webp', width: 960, height: 960 },
  },
  stock: {
    title: 'Sell one, and every shelf knows.',
    intro: 'Your website, your shop and Google Shopping all read from one count. Nobody pays for something you don’t have.',
    bar: img('bar-neem', 800, 600),
    start: 10,
    places: [
      { id: 'web', name: 'Your website', sell: 'Sell one online' },
      { id: 'shop', name: 'Your shop', sell: 'Sell one at the counter' },
      { id: 'google', name: 'Google Shopping', self: 'Nothing to press. It follows the shelf.' },
    ] as { id: string; name: string; sell?: string; self?: string }[],
    left: (n: number) => (n === 0 ? 'Sold out' : n <= 3 ? `Only ${n} left` : `${n} left`),
    again: 'Fill the shelf',
    label: (n: number) => `${n} neem soaps on the shelf`,
  },
  platforms: {
    title: 'Which one is yours?',
    items: [
      { id: 'shopify', when: 'You’re starting out and want to sell soon.', answer: 'Shopify', line: 'A theme of your own on top of Shopify’s orders, stock, coupons and shipping labels. Good from ten products to a few hundred.' },
      { id: 'woo', when: 'You already have a WordPress site.', answer: 'WooCommerce', line: 'Your products, categories and checkout rules in the site you know, with backups that run by themselves.' },
      { id: 'headless', when: 'You have thousands of products, or a checkout like nobody else’s.', answer: 'Next.js', line: 'Every screen designed for you, on top of Shopify, Saleor or Medusa. Comfortable with ten thousand products and more.' },
    ],
  },
  month: {
    title: 'A month later, the soap runs out.',
    intro: 'And the store remembers. It asks once, politely, with everything already filled in.',
    days: [
      { day: 'Day 1', picture: img('bar-haldi', 800, 600) },
      { day: 'Day 10', picture: img('bar-day10', 800, 600) },
      { day: 'Day 20', picture: img('bar-day20', 800, 600) },
      { day: 'Day 30', picture: img('bar-day30', 800, 600) },
    ],
    fresh: 'Day 33',
    message: { from: 'Jhaag', text: 'Running low on haldi? Two more bars, same address as last time.', button: 'Order again', done: 'Order 1107 is on its way. Thanks, Farah.', by: 'An email or a WhatsApp from your store' },
  },
  how: { title: 'Four to eight weeks.', intro: 'It depends on the platform and how many products you have. We run full test orders before anyone pays you for real.', },
  inside: { title: 'What’s in the store.' },
  real: { work: 'Caelum', title: 'This restaurant takes its own orders.', line: 'Caelum, in Patna, has ordering on its own site and runs it from its own dashboard.', link: 'Open Caelum’s site' },
  next: { label: 'Next', name: 'Social media', href: '/growth' },
};

/** States by the first two digits of a PIN code (India Post). */
export const PIN_STATES: [number, number, string][] = [
  [11, 11, 'Delhi'], [12, 13, 'Haryana'], [14, 15, 'Punjab'], [16, 16, 'Chandigarh'], [17, 17, 'Himachal Pradesh'], [18, 19, 'Jammu and Kashmir'],
  [20, 28, 'Uttar Pradesh'], [30, 34, 'Rajasthan'], [36, 39, 'Gujarat'], [40, 44, 'Maharashtra'], [45, 48, 'Madhya Pradesh'], [49, 49, 'Chhattisgarh'],
  [50, 50, 'Telangana'], [51, 53, 'Andhra Pradesh'], [56, 59, 'Karnataka'], [60, 64, 'Tamil Nadu'], [67, 69, 'Kerala'], [70, 74, 'West Bengal'],
  [75, 77, 'Odisha'], [78, 78, 'Assam'], [80, 80, 'Bihar'], [81, 82, 'Bihar or Jharkhand'], [83, 83, 'Jharkhand'], [84, 85, 'Bihar'],
];
/** The few three-digit ranges inside those that belong to another state. */
export const PIN_EXCEPTIONS: Record<string, string> = {
  '244': 'Uttar Pradesh or Uttarakhand', '246': 'Uttar Pradesh or Uttarakhand', '247': 'Uttar Pradesh or Uttarakhand', '248': 'Uttarakhand', '249': 'Uttarakhand', '262': 'Uttar Pradesh or Uttarakhand', '263': 'Uttarakhand',
  '403': 'Goa', '194': 'Ladakh', '605': 'Tamil Nadu or Puducherry', '682': 'Kerala', '737': 'Sikkim', '744': 'Andaman and Nicobar',
  '790': 'Arunachal Pradesh', '791': 'Arunachal Pradesh', '792': 'Arunachal Pradesh', '793': 'Meghalaya', '794': 'Meghalaya', '795': 'Manipur', '796': 'Mizoram', '797': 'Nagaland', '798': 'Nagaland', '799': 'Tripura',
};
