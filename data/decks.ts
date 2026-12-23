// The nine sample decks on /pitchdecks. The covers and files carry the name NodeCraft, so nothing here calls them client work.

export const decksPage = {
  title: 'Pitch decks an investor can follow without you.',
  intro: 'We work out the order of the story, then design the slides around it. Nine samples are below. Open any of them.',
  listTitle: 'Nine to flick through.',
  listNote: 'Each one opens as a PDF.',
  decks: [
    { n: 1, look: 'Blue, with glass discs', pages: 11, mb: '1.8' },
    { n: 2, look: 'Black, with amber light', pages: 15, mb: '3.3' },
    { n: 3, look: 'Blue and yellow, with a glass building', pages: 23, mb: '2.6' },
    { n: 4, look: 'White, with a red sun', pages: 12, mb: '3.0' },
    { n: 5, look: 'Bronze, with frosted panels', pages: 11, mb: '1.2' },
    { n: 6, look: 'Squared paper and a yellow marker', pages: 15, mb: '1.3' },
    { n: 7, look: 'White, with a blue haze', pages: 12, mb: '2.0' },
    { n: 8, look: 'Yellow and black, for a fashion app', pages: 18, mb: '3.3' },
    { n: 9, look: 'Charcoal, with a contents grid', pages: 14, mb: '3.0' },
  ],
  board: {
    title: 'A page for every point you need to make.',
    line: 'Two of our slide sets, laid out in Figma: problem, market, numbers, team and the ask.',
    pics: [
      { src: '/images/pitchdecks/more-work-1.jpg', width: 1400, height: 661, alt: 'A dark set of slides laid out side by side in Figma' },
      { src: '/images/pitchdecks/more-work-2.jpg', width: 1400, height: 655, alt: 'A white and blue set of slides laid out by topic in Figma' },
    ],
  },
} as const;
