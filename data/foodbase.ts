// Words for /foodbase. The page goes through one Saturday evening in a sample restaurant and keeps an eye on table 6.
// Facts, FAQ, fit, steps, demo screens and metadata still come from `restaurant` in data/pages.ts (also read by the
// schema, the sitemap and the AI files). Names, dishes and prices in the demos are samples.

export type DishId = 'noodles' | 'gyoza' | 'chicken' | 'edamame';
export type Dish = { id: DishId; name: string; price: number; veg: boolean; src: string; alt: string };

export type TableState = { is: 'free' } | { is: 'booked'; at: string; who: string } | { is: 'kitchen' } | { is: 'served'; bill: number };
export type RoomTable = { n: number; seats: 2 | 4 | 6 | 8; evening: [TableState, TableState, TableState, TableState] };

const free: TableState = { is: 'free' };
const kitchen: TableState = { is: 'kitchen' };
const served = (bill: number): TableState => ({ is: 'served', bill });
const booked = (at: string, who: string): TableState => ({ is: 'booked', at, who });

export const foodbase = {
  hero: {
    title: ['Take the', 'order once.'] as [string, string],
    intro:
      'Foodbase puts it on the kitchen screen and on the bill. Table bookings and your own delivery orders come to the same place, with no commission.',
  },
  dishes: [
    { id: 'noodles', name: 'Dan dan noodles', price: 380, veg: false, src: '/images/foodbase/noodle-bowl.webp', alt: 'Dan dan noodles with minced topping, spring onion and half an egg' },
    { id: 'gyoza', name: 'Shiitake gyoza', price: 320, veg: true, src: '/images/foodbase/gyoza-basket.webp', alt: 'Five shiitake gyoza in a bamboo steamer' },
    { id: 'chicken', name: 'Sesame chicken', price: 420, veg: false, src: '/images/foodbase/chicken-plate.webp', alt: 'Crispy sesame chicken on a white plate' },
    { id: 'edamame', name: 'Salted edamame', price: 260, veg: true, src: '/images/foodbase/edamame-bowl.webp', alt: 'A bowl of salted edamame' },
  ] satisfies Dish[],
  room: {
    title: '“Is there a table for four at 8?”',
    intro:
      'You can answer before they finish asking. Guests can also book on your website, where they only see the times you really have.',
    pick: 'Saturday evening',
    hint: 'Pick a time and watch the room change.',
    times: ['6:30 pm', '8:00 pm', '9:30 pm', '10:30 pm'] as const,
    states: { free: 'Free', kitchen: 'In the kitchen', served: 'Served' },
    freeNow: { none: 'Every table is taken.', one: 'is free.', many: 'are free.' },
    tables: [
      { n: 1, seats: 2, evening: [served(610), free, served(940), free] },
      { n: 2, seats: 2, evening: [free, kitchen, served(1180), free] },
      { n: 3, seats: 4, evening: [kitchen, served(2140), free, free] },
      { n: 4, seats: 4, evening: [free, booked('9:00', 'Sana'), kitchen, served(1870)] },
      { n: 5, seats: 6, evening: [booked('7:30', 'Devika'), kitchen, served(3260), free] },
      { n: 6, seats: 4, evening: [booked('8:00', 'Rohan'), kitchen, served(1500), free] },
      { n: 7, seats: 8, evening: [free, booked('8:30', 'Vikram'), kitchen, served(5480)] },
    ] satisfies RoomTable[],
    email: {
      from: 'Your Restaurant',
      subject: 'Your table is booked',
      text: 'Rohan, we’ll see you on Saturday at 8:00 pm, table for four. Plans changed? Move or cancel it here.',
      link: 'Change my booking',
      note: 'Emailed to the guest by itself',
    },
  },
  order: {
    title: 'The waiter taps. The kitchen sees it.',
    intro: 'Nobody carries a slip across the room, and nobody types the order again for the bill.',
    waiter: { title: 'On the waiter’s phone', table: 'Table 6', hint: 'Add a dish.' },
    kitchen: {
      title: 'On the kitchen screen',
      hint: 'Mark one ready.',
      table: 'Table 6',
      kind: 'Dine-in, 4 guests',
      note: 'Extra chilli on the side',
      ready: 'Mark ready',
      done: 'Ready',
      empty: 'Nothing ordered yet',
      others: [
        { who: 'Aarav', kind: 'Delivery', note: 'No spring onion', items: ['1 × Sesame chicken', '1 × Salted edamame'] },
        { who: 'Kabir', kind: 'Pickup, 8:40 pm', note: 'Pack sauces apart', items: ['2 × Shiitake gyoza'] },
      ],
    },
    bill: { title: 'On the bill', table: 'Table 6', empty: 'Dishes land here as they are ordered.', total: 'Total', pay: ['UPI', 'Cash', 'Card'] as const, settle: 'Settle', paid: 'Paid by', free: 'Table 6 is free again.', again: 'Start again', note: 'Sample restaurant, sample prices.' },
    carry: 'Ready to serve',
    start: [{ id: 'noodles', qty: 2, ready: false }, { id: 'gyoza', qty: 1, ready: false }] as { id: DishId; qty: number; ready: boolean }[],
  },
  soldOut: {
    title: 'Forty gyoza tonight, and not one more.',
    intro:
      'Tell Foodbase how many you’ve made. It counts every plate sold, at the tables and online, and takes the dish off the menu when it’s gone.',
    left: 'left',
    done: 'Sold out today',
    after: 'It’s back on the menu tomorrow.',
    alt: 'Forty gyoza laid out in rows. They go one by one until the dish is sold out.',
  },
  delivery: {
    title: 'Your own delivery orders. No commission.',
    intro: 'People order from your menu, on your website, and pay you.',
    bag: 'A paper delivery bag closed with a red sticker',
    sums: {
      title: 'What would that keep?',
      sales: 'Your delivery orders in a month',
      cut: 'What the delivery app takes',
      keep: 'stays with you every month, if those orders came to you directly.',
      note: 'Your numbers and simple maths. Payment gateway charges still apply.',
    },
    facts: [
      { name: 'You decide how far', line: 'Set your delivery distance. The address is checked before the order goes through.' },
      { name: 'Paid online or at the door', line: 'Razorpay on your site, or cash and UPI on arrival.' },
      { name: 'They can follow it', line: 'A live page shows when it’s cooking, ready and on the way.' },
    ],
  },
  owner: {
    title: 'You can take Saturday off.',
    intro: 'Every new booking and order reaches you on Telegram. On Monday the weekend is already added up.',
    pings: [
      { time: '7:12 pm', title: 'New booking', text: 'Rohan, table for four, Saturday 8:00 pm' },
      { time: '8:26 pm', title: 'New delivery order', text: 'Aarav, two dishes, ₹680, paid online' },
      { time: '9:41 pm', title: 'New pickup order', text: 'Kabir, two dishes, ₹640, pays on arrival' },
    ],
    rest: [
      { name: 'Menu', line: 'Change a dish, a price or a photo and it’s live at once.' },
      { name: 'Reports', line: 'Sales, best dishes, bookings and repeat guests, ready to download.' },
      { name: 'Outlets', line: 'Each one has its own staff and data. You see them all together.' },
      { name: 'Devices', line: 'It runs on the phones, tablets and laptops you already have.' },
    ],
  },
  kinds: {
    label: 'Who uses it',
    lines: [
      { lead: 'Cafés', src: '/images/foodbase/coffee-cup.webp', rest: 'take pickup orders and walk-in bills.' },
      { lead: 'Fine dining', src: '/images/foodbase/chicken-plate.webp', rest: 'takes bookings and runs the floor.' },
      { lead: 'Cloud kitchens', src: '/images/foodbase/paper-bag.webp', rest: 'deliver as far as they choose.' },
      { lead: 'Groups', src: '/images/foodbase/table-6.webp', rest: 'see every outlet in one place.' },
    ],
  },
  screens: {
    title: 'Now see the real thing.',
    intro: 'This is our sample restaurant. Open it, take an order at a table and watch it reach the kitchen.',
    cta: 'Open the demo',
  },
  start: {
    title: 'Ready in 14 to 28 days.',
    price: '₹18,000 to ₹30,000',
    priceNote: 'to set up, depending on your outlets, kitchen stations and whether you take orders online.',
    priceLink: { label: 'See pricing', href: '/pricing' },
  },
  next: { label: 'Run something else?', name: 'See custom systems', href: '/custom-systems' },
};
