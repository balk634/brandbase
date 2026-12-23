// Words for /medbase. The page follows one patient, Ananya, through a sample clinic, in the order a visit happens.
// Facts, FAQ, fit, steps, demo screens and metadata still come from `clinic` in data/pages.ts (also read by the
// schema, the sitemap and the AI files). Names and prices in the demos are samples.

export type Kind = 'general' | 'skin' | 'hair' | 'dental';
export type Stage = 'waiting' | 'doctor' | 'checkout';

export type Patient = { id: string; name: string; why: string; bill: number; stage: Stage };

export const medbase = {
  hero: {
    title: ['The front desk,', 'without the register.'] as [string, string],
    intro:
      'MedBase runs your clinic from one screen: the queue, visit records, bills, medicine stock and WhatsApp messages. For general, skin, hair and dental clinics.',
    register: 'An old OPD register, book 14, with a worn red cloth spine',
  },
  queue: {
    label: 'Live queue of a sample clinic',
    hint: 'This is the live queue. Press a button and move a patient along.',
    stages: {
      waiting: { name: 'Waiting', action: 'Send to doctor', empty: 'Nobody waiting' },
      doctor: { name: 'With doctor', action: 'Send to billing', empty: 'The doctor is free' },
      checkout: { name: 'Checkout', action: 'Collect', empty: 'Nothing left to collect' },
    },
    patients: [
      { id: 'ananya', name: 'Ananya Verma', why: 'Throat infection', bill: 970, stage: 'waiting' },
      { id: 'rahul', name: 'Rahul Jain', why: 'Skin review', bill: 500, stage: 'waiting' },
      { id: 'harsh', name: 'Harsh Patel', why: 'Hair treatment', bill: 4500, stage: 'doctor' },
      { id: 'meera', name: 'Meera Kulkarni', why: 'Dental cleaning', bill: 1200, stage: 'checkout' },
    ] satisfies Patient[],
    collected: 'Collected today',
    before: 8400,
    done: 'Everyone has been seen.',
    again: 'Start again',
  },
  follow: 'Ananya Verma',
  booking: {
    status: 'Waiting',
    title: 'Every booking knows the doctor’s day.',
    intro:
      'Patients book online or at the desk. MedBase checks the doctor’s hours, weekly off and leave before it gives a slot, then confirms on WhatsApp.',
    sheet: {
      day: 'Thursday',
      doctor: 'Dr. Shweta Dwivedi',
      rows: [
        { time: '10:30', name: 'Ananya Verma', why: 'Throat infection', how: 'Booked online', here: true },
        { time: '11:00', name: 'Rahul Jain', why: 'Skin review', how: 'Booked at the desk' },
        { time: '11:30', name: 'Harsh Patel', why: 'Hair treatment', how: 'Booked online' },
        { time: '12:00', free: 'Free slot' },
      ] as { time: string; name?: string; why?: string; how?: string; here?: boolean; free?: string }[],
      leave: { time: '1:00', name: 'On leave', why: 'Nobody can book these slots' },
    },
    message: {
      from: 'Your Clinic',
      text: 'You’re booked with Dr. Dwivedi on Thursday at 10:30. Need another time? Change it from your patient link.',
      time: '9:41 am',
      note: 'Sent on WhatsApp by itself',
    },
  },
  consult: {
    status: 'With doctor',
    title: 'The doctor sees her whole history first.',
    intro: 'Past visits, allergies and prescriptions open with her name. The rest of the record is set up for what you treat. Pick your kind of clinic and try it.',
    pick: 'Your clinic',
    kinds: [
      { id: 'general', name: 'General' },
      { id: 'skin', name: 'Skin' },
      { id: 'hair', name: 'Hair' },
      { id: 'dental', name: 'Dental' },
    ] as const,
    marked: 'Done today',
    none: 'Nothing marked yet.',
    clear: 'Clear',
    rxTitle: 'Prescription',
    times: ['Morning', 'Afternoon', 'Evening', 'Night'],
    pastTitle: 'Past visits',
    facts: 'Blood group O+. No known allergies.',
    last: 'Last visit',
    records: {
      general: {
        hint: 'Her readings sit beside last time’s. Tap what was done today.',
        vitals: [
          { name: 'Temperature', now: '100.4', unit: '°F', last: '98.4' },
          { name: 'Blood pressure', now: '122/80', unit: '', last: '118/78' },
          { name: 'Pulse', now: '88', unit: 'per min', last: '74' },
          { name: 'Weight', now: '58', unit: 'kg', last: '59' },
        ],
        services: [
          { id: 'swab', name: 'Throat swab', price: 350 },
          { id: 'neb', name: 'Nebulisation', price: 300 },
          { id: 'inj', name: 'Injection', price: 150 },
          { id: 'ecg', name: 'ECG', price: 400 },
          { id: 'dress', name: 'Dressing', price: 250 },
        ],
        start: ['swab'],
        rx: { name: 'Amoxicillin 500 mg', when: ['Morning', 'Night'], note: 'After food, for 5 days', bill: 'Amoxicillin 500 mg × 10', price: 120 },
        past: [{ date: '4 June', what: 'Blood pressure check' }, { date: '12 January', what: 'Fever' }],
      },
      skin: {
        hint: 'Her treatment plan, phase by phase. Tap the session you did today.',
        plan: 'Acne and marks',
        phases: [
          { name: 'Calm the skin', sessions: [{ id: 'peel1', name: 'Peel 1', price: 1800, on: '2 Oct' }, { id: 'peel2', name: 'Peel 2', price: 1800, on: '30 Oct' }] },
          { name: 'Fade the marks', sessions: [{ id: 'laser1', name: 'Laser 1', price: 3500, on: '27 Nov' }, { id: 'laser2', name: 'Laser 2', price: 3500 }, { id: 'laser3', name: 'Laser 3', price: 3500 }] },
          { name: 'Keep it clear', sessions: [{ id: 'facial', name: 'Facial', price: 1500 }] },
        ],
        start: ['laser2'],
        rx: { name: 'Adapalene gel 0.1%', when: ['Night'], note: 'A thin layer, for 8 weeks', bill: 'Adapalene gel 0.1%', price: 240 },
        past: [{ date: '27 November', what: 'Laser 1' }, { date: '30 October', what: 'Peel 2' }],
      },
      hair: {
        hint: 'Her treatment plan, session by session. Tap the one you did today.',
        plan: 'Hair fall',
        phases: [
          { name: 'Find the cause', sessions: [{ id: 'scalp', name: 'Scalp check', price: 800, on: '12 Sep' }, { id: 'blood', name: 'Blood report', price: 900, on: '20 Sep' }] },
          { name: 'Treat it', sessions: [{ id: 'prp1', name: 'PRP 1', price: 4000, on: '18 Oct' }, { id: 'prp2', name: 'PRP 2', price: 4000, on: '15 Nov' }, { id: 'prp3', name: 'PRP 3', price: 4000 }, { id: 'prp4', name: 'PRP 4', price: 4000 }] },
        ],
        start: ['prp3'],
        rx: { name: 'Minoxidil 5% solution', when: ['Morning', 'Night'], note: 'On the scalp, for 3 months', bill: 'Minoxidil 5% solution', price: 650 },
        past: [{ date: '15 November', what: 'PRP 2' }, { date: '18 October', what: 'PRP 1' }],
      },
      dental: {
        hint: 'All 32 teeth. Pick a treatment, then tap a tooth.',
        pick: 'Pick a treatment',
        treatments: [
          { id: 'filling', name: 'Filling', price: 1200 },
          { id: 'root', name: 'Root canal', price: 4500 },
          { id: 'crown', name: 'Crown', price: 6000 },
          { id: 'out', name: 'Extraction', price: 800 },
        ],
        quadrants: { ur: 'Upper right', ul: 'Upper left', lr: 'Lower right', ll: 'Lower left' },
        rx: { name: 'Amoxicillin 500 mg', when: ['Morning', 'Night'], note: 'After food, for 5 days', bill: 'Amoxicillin 500 mg × 10', price: 120 },
        past: [{ date: '4 June', what: 'Cleaning' }, { date: '12 January', what: 'Filling, tooth 14' }],
      },
    },
  },
  desk: {
    status: 'Checkout',
    title: 'The bill is ready before she reaches the desk.',
    intro: 'What the doctor recorded is already on it, so nobody types it twice. Change what was done in the record above and this bill changes with it.',
    clinic: 'Your Clinic',
    consultation: { name: 'Consultation', price: 500 },
    total: 'Total',
    how: 'How did she pay?',
    ways: ['UPI', 'Cash', 'Card', 'Split'] as const,
    split: 'Half by UPI, half in cash',
    collect: 'Collect',
    paid: 'Paid',
    paidNote: { UPI: 'Paid by UPI', Cash: 'Paid in cash', Card: 'Paid by card', Split: 'Half by UPI, half in cash' },
    receipt: 'Receipt sent on WhatsApp',
    undo: 'Undo',
    sample: 'Sample clinic, sample prices.',
    stock: {
      title: 'Your medicine stock counts itself.',
      text: 'Billed medicine comes off the shelf count on its own, starting with the batch that expires first. You see what’s running low while there’s still time to order.',
      alt: 'A strip of ten red and cream capsules with two already popped out',
      item: 'Amoxicillin 500 mg',
      left: '12 strips left',
      batch: 'Batch B12 expires next month',
    },
  },
  home: {
    title: 'She goes home with all of it on her phone.',
    intro: 'Her receipt and prescription arrive on WhatsApp. Her visits open from a link, with no password to remember.',
    chat: {
      clinic: 'Your Clinic',
      messages: [
        { day: 'Today', time: '11:05 am', text: 'Payment received, thank you. Your receipt and prescription are attached.', files: ['Receipt.pdf', 'Prescription.pdf'] },
        { time: '6:30 pm', text: 'Glad today went well. Would you share it in a Google review?' },
        { day: 'Six months later', time: '10:00 am', text: 'It’s been six months since your last check-up. Book a slot from your patient link.' },
      ] as { day?: string; time: string; text: string; files?: string[] }[],
    },
    langTitle: 'She can read it in',
    langs: [
      { id: 'en', name: 'English' },
      { id: 'hi', name: 'हिन्दी' },
      { id: 'mr', name: 'मराठी' },
    ] as const,
    app: {
      en: { hello: 'Hello, Ananya', visit: 'Your last visit', by: 'Dr. Shweta Dwivedi, Thursday', meds: 'Your medicine', paid: 'Paid', book: 'Book a visit' },
      hi: { hello: 'नमस्ते, अनन्या', visit: 'आपकी पिछली विज़िट', by: 'डॉ. श्वेता द्विवेदी, गुरुवार', meds: 'आपकी दवा', paid: 'भुगतान हो गया', book: 'अपॉइंटमेंट लें' },
      mr: { hello: 'नमस्कार, अनन्या', visit: 'तुमची मागील भेट', by: 'डॉ. श्वेता द्विवेदी, गुरुवार', meds: 'तुमचे औषध', paid: 'पैसे भरले', book: 'अपॉइंटमेंट घ्या' },
    },
    /** Reason for the visit and how to take the medicine, for each kind of clinic. */
    visits: {
      general: {
        en: ['Throat infection', 'Morning and night, after food'],
        hi: ['गले का संक्रमण', 'सुबह और रात, खाने के बाद'],
        mr: ['घशाचा संसर्ग', 'सकाळी आणि रात्री, जेवणानंतर'],
      },
      skin: {
        en: ['Acne treatment', 'At night, a thin layer'],
        hi: ['मुँहासों का इलाज', 'रात को, पतली परत'],
        mr: ['मुरुमांवर उपचार', 'रात्री, पातळ थर'],
      },
      hair: {
        en: ['Hair fall treatment', 'Morning and night, on the scalp'],
        hi: ['बाल झड़ने का इलाज', 'सुबह और रात, सिर की त्वचा पर'],
        mr: ['केस गळतीवर उपचार', 'सकाळी आणि रात्री, टाळूवर'],
      },
      dental: {
        en: ['Tooth pain', 'Morning and night, after food'],
        hi: ['दाँत दर्द', 'सुबह और रात, खाने के बाद'],
        mr: ['दातदुखी', 'सकाळी आणि रात्री, जेवणानंतर'],
      },
    },
  },
  kinds: {
    title: 'Set up for your kind of clinic.',
    items: [
      { name: 'General', line: 'Vitals, follow-ups and recalls, for one doctor or many.', src: '/images/medbase/stethoscope.webp', alt: 'A stethoscope with a dark green tube' },
      { name: 'Skin', line: 'Treatment plans in phases, with signed consent.', src: '/images/medbase/jar.webp', alt: 'An open jar of cream beside its lid' },
      { name: 'Hair', line: 'Plans session by session, and a message when the next one is due.', src: '/images/medbase/comb.webp', alt: 'A tortoiseshell comb' },
      { name: 'Dental', line: 'The 32-tooth chart, and lab work you can track.', src: '/images/medbase/mirror.webp', alt: 'A dentist’s mouth mirror' },
    ],
  },
  rest: {
    title: 'It also handles the part patients never see.',
    items: [
      { name: 'Staff and salaries', line: 'Staff check in with a selfie and location. Salaries are worked out each month.' },
      { name: 'End of the day', line: 'Cash, UPI and card are tallied before you lock up.' },
      { name: 'Who can do what', line: 'You decide who can cancel a bill, export data or edit notes. Every change is logged.' },
      { name: 'More than one branch', line: 'All your branches sit under one login.' },
    ],
  },
  screens: {
    title: 'These are the real screens.',
    intro: 'They come from our sample dental clinic. General, skin and hair clinics get the same queue, bills and patient page, with their own records. Open the demo and move a patient yourself.',
    cta: 'Open the demo',
  },
  start: {
    title: 'Running in 14 to 28 days.',
    price: '₹18,000 to ₹32,000',
    priceNote: 'to set up, depending on doctors, branches and the parts you switch on. After that you pay one flat fee for hosting and WhatsApp messages. Add a doctor later and the fee stays the same.',
    priceLink: { label: 'See pricing', href: '/pricing' },
  },
  next: { label: 'Run a restaurant?', name: 'See Foodbase', href: '/foodbase' },
};
