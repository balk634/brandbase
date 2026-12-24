// Copy for /growth-solutions/brand-management, beyond what the shared `brand` entry in data/pages.ts holds
// (its title, facts, services, questions). The bakery is made up; it is the same one as on /growth.

export const brandPage = {
  kit: {
    label: 'A bakery’s signboard, visiting card, menu, post, carry bag and WhatsApp page. First every piece in a style of its own, then all of them in one.',
    before: 'Before the kit',
    after: 'After',
    note: 'Subah Bakery is made up. The mess is not.',
    names: { sign: 'Signboard', card: 'Visiting card', menu: 'Menu', post: 'Instagram post', bag: 'Carry bag', wa: 'WhatsApp' },
    menu: [['Butter pav', '20'], ['Brun maska', '45'], ['Mawa cake', '35'], ['Khari', '15'], ['Cutting chai', '15']] as [string, string][],
  },
  reel: {
    title: 'Film it on your phone. We’ll cut it.',
    line: 'No crew and no studio. Send us the clips as they are, scooters and all. We find the good seconds, add the captions and send the reel back for your yes.',
    label: 'A 45 second phone clip, cut down to a 15 second reel',
    raw: 'What you send: 45 seconds',
    cut: 'What people see: 15 seconds',
    action: 'Cut the clip',
    again: 'Put it back',
    done: 'Fifteen good seconds, captioned and ready for your yes.',
    clips: [
      { s: 8, what: 'Fridge humming', src: 'reel-fridge', w: 780, h: 1120 },
      { s: 5, what: 'Tray comes out', keep: 'Out at 6\u00a0am.', src: 'buns-tray' },
      { s: 7, what: '“Is it recording?”', src: 'reel-fan', w: 1120, h: 1000 }, // the phone is pointing at the ceiling
      { s: 4, what: 'Butter goes\u00a0on', keep: 'Still hot.', src: 'bun-butter' },
      { s: 10, what: 'Scooter outside', src: 'reel-scooter', w: 1120, h: 840 },
      { s: 6, what: 'First bite', keep: 'Listen to that crust.', src: 'bun-left' },
      { s: 5, what: 'Thumb over the lens', src: 'clip-thumb', w: 700, h: 700 },
    ] as { s: number; what: string; keep?: string; src: string; w?: number; h?: number }[],
  },
  gets: {
    title: 'What we look after.',
    items: [
      ['The design kit', 'Your colours, type, post templates and story covers, set up in Figma so everything starts from the same place.'],
      ['Reels', 'Your phone clips cut into short videos, with captions, clean sound and a first second that makes people stay.'],
      ['The calendar', 'A month of posts, scripts and captions in one view, for you to approve or change.'],
      ['Comments and messages', 'We post on schedule, answer comments and pass real enquiries to your desk.'],
      ['Your own profile', 'LinkedIn posts in your own voice, if you’re the person customers want to hear from.'],
      ['Your files', 'Every video, graphic and Figma file, kept in a Google Drive folder that belongs to you.'],
    ] as [string, string][],
  },
  months: [
    {
      name: 'Month one',
      steps: [
        ['We look and listen', 'Your profiles, your shop, and how you talk to customers.'],
        ['We make the kit', 'Colours, type and templates in Figma, plus new profile pictures and bios.'],
        ['We plan 90 days', 'What to post, what to film and why. You see all of it first.'],
      ],
    },
    {
      name: 'Every month after',
      steps: [
        ['We make it', 'Reels cut from your clips, posts, captions and scripts.'],
        ['You say yes', 'The whole month comes to you as one calendar. Nothing goes out before that.'],
        ['We post and reply', 'Comments and messages answered, and bookings passed to your desk.'],
        ['You get the files', 'Every master saved to your own Drive, with a short report.'],
      ],
    },
  ] as { name: string; steps: [string, string][] }[],
  next: { label: 'See it live', name: 'Our work', href: '/our-work' },
};
