// Copy for /growth (social media management). Same rules as data/site.ts: sentence case, no em or
// en dashes, no invented metrics or quotes.
//
// Assumptions (mirrored in the handover message):
// - Subah Bakery, Tara Dental and Loha Gym are made up for the example posts. The page says so.
// - What we do every month (approvals, DMs, Drive files, retainer, month one) matches the brand
//   management page. Facebook, YouTube and Google Business Profile are listed as channels we run.
// - What we watch per channel follows what the platforms say publicly: Instagram's head names watch
//   time, likes and sends; Google names relevance, distance and prominence (reviews included);
//   YouTube names clicks, view duration and satisfaction. Trial reels are an Instagram feature.

export const growth = {
  path: '/growth',
  name: 'Growth',
  meta: {
    title: 'Social media management for clinics, cafés and shops | BrandBase',
    description:
      'We plan, design, post and reply on your social media every month. A separate plan for each channel, tested formats, and nothing goes out without your yes.',
  },
  hero: {
    title: ['You run the business.', 'We run its social media.'],
    intro:
      'We plan it, design it, post it and answer the comments, every month. Each channel gets its own plan, and nothing goes out until you’ve said yes.',
    ctas: [
      { label: 'Book a call', href: '/contact', arrow: '→' as const },
      { label: 'See the channel plans', href: '#channels', arrow: '↓' as const },
    ],
    feedLabel:
      'A social media feed scrolling past plain grey posts and stopping on three designed ones: a bakery, a dental clinic and a gym.',
    whyTitle: 'Why you stopped',
    // One per designed post, in feed order
    why: [
      'One line, and a tray of warm pav.',
      'Half a clock that turns out to be an orange.',
      'It says what you were already thinking.',
    ],
    note: 'The businesses are made up. The posts are ours.',
    pause: 'Pause',
    play: 'Play',
  },
  channels: {
    title: 'Every channel gets its own plan.',
    intro:
      'Paste the same post in five places and it only fits one of them. Here’s one bakery’s morning batch, made again for each channel.',
    makeLabel: 'We make',
    watchLabel: 'We watch',
    items: [
      {
        id: 'instagram',
        name: 'Instagram',
        job: 'Get found by people who don’t follow you yet.',
        make: 'Reels for new people, carousels worth saving, stories for your regulars.',
        watch: 'Watch time, and how often a post gets sent to a friend.',
      },
      {
        id: 'facebook',
        name: 'Facebook',
        job: 'Stay useful to people who live nearby.',
        make: 'Offers, events and photos from the shop, timed around the week.',
        watch: 'Messages, calls and event replies.',
      },
      {
        id: 'youtube',
        name: 'YouTube',
        job: 'Answer the big question once, properly.',
        make: 'How it’s made, how it works, what it costs. Then Shorts cut from the long video.',
        watch: 'Who clicks the thumbnail, and who stays to the end.',
      },
      {
        id: 'linkedin',
        name: 'LinkedIn',
        job: 'Let people meet whoever runs the place.',
        make: 'Posts and short documents in the founder’s own voice.',
        watch: 'Comments from people you’d want to work with.',
      },
      {
        id: 'google',
        name: 'Google',
        job: 'Win the person who’s searching right now.',
        make: 'Fresh photos, correct hours, updates and replies to reviews.',
        watch: 'Calls, direction requests and new reviews.',
      },
    ],
    startTitle: 'You don’t need all five.',
    startIntro: 'Two channels run well will do more for you than five run badly. This is where we’d usually begin.',
    start: [
      { who: 'Clinics', where: ['Google', 'Instagram'], why: 'People search first, then check who the doctor is.' },
      { who: 'Restaurants and cafés', where: ['Instagram', 'Google'], why: 'They see the dish, then they want directions.' },
      { who: 'Shops and salons', where: ['Instagram', 'Facebook'], why: 'New faces on one, regulars on the other.' },
      { who: 'B2B and founders', where: ['LinkedIn', 'YouTube'], why: 'Buyers want to hear how you think before they call.' },
    ],
  },
  design: {
    title: 'Good design is mostly taking things away.',
    intro:
      'Remember the orange from the top of the page? This is the version most clinics would have posted, and the five changes that got us to ours.',
    stageLabel: 'The dental clinic post, redesigned one step at a time',
    seriesLabel: 'Six posts for the same clinic, all in the same green, mint and orange.',
    steps: [
      { name: 'The usual post', line: 'A logo, a slogan, a paragraph, a phone number and a starburst. All of them shouting.' },
      { name: 'Say one thing', line: 'A post gets a glance. We keep the one line that earns it and cut the rest. The phone number can live in your profile.' },
      { name: 'Make that thing big', line: 'Your eye lands on the largest thing first, so that should be the message. The logo can wait at the bottom.' },
      { name: 'Turn up the contrast', line: 'Pale mint on deep green. You can read it on an old phone, at half brightness, in the sun.' },
      { name: 'Line everything up', line: 'One margin, and everything sits on it. Nobody notices a grid. They notice that someone cared.' },
      { name: 'Let the picture talk', line: 'Thirty minutes is half a clock. Half a clock looks a lot like a slice of orange. Now nobody misses the paragraph.' },
    ],
    close: 'Then we do it again next week, in the same colours, type and tone. People should know it’s you before they read the name.',
  },
  tests: {
    title: 'We test it before we trust it.',
    intro:
      'Most of your month runs on formats that already work in your trade. The rest is tests, one change at a time, so we know what made the difference.',
    dropLabel: 'Dropped',
    keepLabel: 'Kept',
    rows: [
      { what: 'Opening line', drop: 'Welcome to Subah Bakery!', keep: 'You tear it. You don’t cut it.' },
      { what: 'Cover', drop: 'The logo on a plain background', keep: 'The pav, halfway torn' },
      { what: 'Time', drop: '11 am, when we had a minute', keep: '7 pm, when people plan breakfast' },
    ],
    note: 'An example month for our made-up bakery. In yours, the results decide what gets crossed out.',
    rules: [
      { name: 'Strangers go first', line: 'Instagram lets us run a reel as a trial, shown to people who don’t follow you. If they like it, your followers get it next.' },
      { name: 'Likes come last', line: 'We read sends, saves, calls, directions and bookings before we look at likes.' },
      { name: 'You see all of it', line: 'Month end brings a plain report: what we tried, what we’re keeping and what we’re dropping.' },
    ],
  },
  split: {
    title: 'We do the work. You do two things.',
    usTitle: 'What we do',
    us: [
      'Pick your channels and plan the month',
      'Write the scripts and opening lines',
      'Tell you exactly what to film',
      'Edit the reels',
      'Design every post',
      'Write captions people can find in search',
      'Schedule and publish',
      'Reply to comments and sort the DMs',
      'Pass real enquiries to your desk',
      'Report what worked',
    ],
    // The approval sheet: a sample month for the made-up bakery
    sheet: {
      title: 'Next month at Subah Bakery',
      channels: [
        {
          name: 'Instagram', day: 'Tue', job: 'Reels, to meet new people',
          posts: [
            { date: 2, kind: 'torn', text: 'Tearing a hot pav' },
            { date: 9, kind: 'butter', text: 'Butter, melting' },
            { date: 16, kind: 'crumb', text: 'How soft is soft?' },
            { date: 23, kind: 'tray', text: 'First tray of the day' },
          ],
        },
        {
          name: 'Google', day: 'Thu', job: 'Photos and hours, to get found',
          posts: [
            { date: 4, kind: 'six', text: 'Open from 6 am' },
            { date: 11, kind: 'close', text: 'New photos of the pav' },
            { date: 18, kind: 'chai', text: 'Now serving chai' },
            { date: 25, kind: 'sunday', text: 'Sunday hours' },
          ],
        },
        {
          name: 'Facebook', day: 'Sat', job: 'Weekend news, for regulars',
          posts: [
            { date: 6, kind: 'breakfast', text: 'Sunday breakfast' },
            { date: 13, kind: 'word', text: 'Sold out by nine' },
            { date: 20, kind: 'family', text: 'A tray for the family' },
            { date: 27, kind: 'two', text: 'Chai and pav for two' },
          ],
        },
      ],
      ask: 'Say yes',
      done: 'Approved',
      before: 'A sample month. Press “Say yes” to approve it.',
      after: 'That was your part. We’ll take it from here.',
    },
    youTitle: 'What you do',
    you: [
      { name: 'Film a few clips', line: 'On your phone, when we ask. No crew and no lights.' },
      { name: 'Say yes', line: 'Look over the month’s calendar and approve it, or tell us what to change.' },
    ],
  },
  faq: {
    title: 'Fair questions.',
    note: 'Not sure your business has anything to post about? It does. Call us and we’ll find it.',
    items: [
      { q: 'Can you promise us followers?', a: 'No, and be careful with anyone who does. We can promise steady, well made posts and an honest account of what they did. Follower counts are easy to buy and hard to pay rent with.' },
      { q: 'How do you charge?', a: 'A monthly retainer. The scope and the price are agreed before we start, and they depend on how many channels we run and how much we make for them.' },
      { q: 'What happens in the first month?', a: 'Mostly groundwork. We go through your channels, tidy the bios and links, set up your design templates and plan the first 90 days.' },
      { q: 'Who owns the accounts and the files?', a: 'You do. The accounts stay in your name, and every video, graphic and design file is saved to your Google Drive.' },
      { q: 'We already have a page nobody looks at. Do we start over?', a: 'Rarely. We keep the account and its history, fix the profile, and change what goes on it.' },
      { q: 'We don’t have a logo or brand colours yet.', a: 'Then we start there. Brand management covers the visual kit, and the posts are built on it.' },
    ],
  },
  next: { label: 'Need the brand first?', name: 'Brand management', href: '/growth-solutions/brand-management' },
};
