# BrandBase design system

Source of truth for how brandbase.in looks, moves and reads. `app/(site)/site.css` holds the same tokens in
code. When something new is needed, write it here first, then build it.

## Who it is for

- **BrandBase** is a small studio in Mumbai. It makes the software a business runs on (MedBase for clinics,
  Foodbase for restaurants, custom systems for anyone else), the websites its customers find, and the posts
  they scroll past.
- **Readers** are owners and managers across India, mostly on Android phones, often between two customers.
- **The job of every page:** the owner sees their own day, understands what we would change in it, and books a call.
- **Weight:** half of what we say is about systems, a quarter about websites, a quarter about growth.

## Five principles

1. **Say it plainly.** A headline says what happens for the owner. If a label, symbol or metaphor needs
   explaining, take it out.
2. **One subject, one colour.** Each offer owns a colour and one picture. Yellow is MedBase in the hero, the
   menu, the band at the foot of a page, the contact form and the share image.
3. **Show it working.** A small, real version of the product beats a paragraph about it. Press a button, and the
   thing you would expect happens.
4. **Real objects.** A bowl, a parcel, a strip of capsules, a set of keys. Rendered in one light with their own
   shadows. No stock photos, no abstract shapes, no icon rows.
   **One plain thing per picture.** Few parts, large ones, nothing scattered. If a new version is busier than the old
   one, the old one stays.
   **Two in one, only where it is instant.** A noodle bowl whose chopsticks tell the time, a shop sign that is a browser
   window, a samosa that is a play button. If it has to be read or worked out, use the plain object.
5. **Nothing hidden, nothing empty.** Everything a page has to say can be read without pressing or hovering. A demo
   adds to the page; it never holds the only copy of a fact. It also starts with something in it: a soap in the box, an
   earlier exchange in the chat. No frame is ever a blank panel with a caption.

## Colour

| Token | Hex | Belongs to | Text on it | Contrast (text, quiet text) |
|---|---|---|---|---|
| `--c-yellow` | `#ffd161` | MedBase | ink | 13.0, 7.0 |
| `--c-red` | `#b91c1c` | Foodbase | cream `#fff3e0` | 5.9, 5.0 |
| `--c-blue` | `#3436c6` | Custom systems, and the wordmark | white | 8.4, 5.9 |
| `--c-mint` | `#a9e8c8` | Websites | ink | 13.4, 6.9 |
| `--c-pink` | `#ffb8ca` | Growth, and the arrow of the main button | ink | 11.6, 6.4 |
| `--c-lilac` | `#cdc6ff` | Brand management | ink | 11.7, 5.8 |
| `--c-paper` | `#f3f4f8` | Studio pages, questions | ink | 17.0, 6.1 |
| `--c-ink` | `#0e0f2b` | Text, main button, footer | white | 18.7, 13.1 |
| `--c-white` | `#ffffff` | Open ground | ink | 18.7, 6.7 |

- Colour comes in full panels, edge to edge, flat. No gradients, no tints, no glows.
- Put `data-subject="medbase"` (or `foodbase`, `custom`, `websites`, `growth`, `brand`, `studio`) on an element
  and use `--s-bg`, `--s-fg` and `--s-2` inside it. Don't write a subject's hex by hand.
- An offer's colour never decorates another offer. Two places use all of them on purpose, because what they say
  is true of every offer: the house rules on About and the five links on the 404. The menus and the footer show every
  offer side by side, each in its own colour.
- A page may add colours of its own when they mean something (MedBase's three queue stages, a client's own
  colour on Our work). They stay in that page's stylesheet.
- Every section names its ground with `data-tone="…"`, and the header takes that colour as it passes over.

## Type

- **Chubbo** 400 for anything set big: headlines, names, prices, large numbers. Its own spacing, never tightened.
- **Switzer** 400, 500 and 600 for everything that is read: text, buttons, labels, forms, tables.
- No third face. No mono, no italics for effect, no capitals for labels. The few words that are italic by nature
  (a map's place names, a joke in a post) use `--f-italic`, a separate file that is only fetched where it appears.

| Token | Size | Used for |
|---|---|---|
| `--t-hero` | 44 to 104 px | The page's first line |
| `--t-xl` | 40 to 100 px | A section's headline |
| `--t-l` | 28 to 48 px | Names, prices, sub-heads |
| `--t-m` | 19 to 26 px | The lead beside a headline |
| `--t-body` | 17 to 20 px | Text |
| `--t-small` | 16 px | The smallest text we set. Only a drawn product screen goes under it |

Headlines are balanced and everything else is `text-wrap: pretty`, so no line is left with one word on it. Both are set
once, in `site.css`.

## Space and shape

- 12 columns from 768 px, 4 below. `.wrap` gives the page edge, `.grid` the columns.
- A section opens with `.head`: the headline on eight columns, one short paragraph on the last four, sharing a
  bottom line. Not every section needs the paragraph.
- Panels are square and touch each other. What sits on a panel (cards, inputs, screens) has round corners,
  0.6 to 1.1 rem. Buttons are 0.7 rem. No pills.
- Lists are separated by a hairline, not boxed. No card inside a card, and never a card with one coloured edge.

## Parts

| Part | Where | Notes |
|---|---|---|
| Button | `Button.tsx`, `.btn` | Two panels: the label, and the arrow on its own colour. On hover the arrow's colour takes the whole button. `ink` by default, `pink` on dark grounds, `ghost` (1.5 px outline) for the second choice. One main button in a view. |
| Link on its own line | `Go`, `.go` | Underlined text and the same drawn arrow. ↗ means it leaves the site. |
| Choice | `.pick` | A small rounded button. The chosen one is solid ink, or white on a dark ground. |
| Header | `Header.tsx` | Systems, Websites and Growth open full panels in their subject's colour. Click, hover and keyboard all work. |
| Phone menu | `Header.tsx` | Every page at once, no second level, as coloured bands. |
| Questions | `Faq` in `Page.tsx` | White rows on paper, native `<details>`, with the phone number beside them. |
| Next page | `NextPage` in `Page.tsx` | One band in the next page's colour, with its picture. Words and pictures come from `data/subjects.ts`. |
| Footer | `Footer.tsx`, `FootAsk.tsx` | See Footer. |
| Demo | `useDemo.ts` | See Motion. |

## Footer

On ink, in three parts.

- **The message.** "Tell us how your day runs", and the page helps: pick what you run and what you would fix first, and a
  WhatsApp message writes itself, in the colour and with the picture of what we would build. It opens in WhatsApp ready
  to send, and nothing goes to us before that. It is never blank: each page starts on its own message (`start` in `data/footer.ts`).
  Every line has to read like something an owner would type. The contact page leaves this part out, it has already asked.
- **What we make.** One panel for each offer, in its colour, with its picture from `data/subjects.ts`.
- **The studio.** Phone and email set big, the other links, then the wordmark. It keeps the same space under it as
  beside it and never touches an edge.

## Motion

- **Arriving:** headlines rise line by line (`data-split="lines"`), blocks come up a little
  (`data-reveal="up"`), pictures open (`data-reveal="clip"`). Once each, on the way down.
- **The top of a page opens in CSS, not in script.** `data-intro` on a headline or block, or the page's own keyframes
  behind `.motion`. It starts with the first paint, so nobody on a slow phone waits for the scripts to see the page.
- **Working:** a demo plays one move by itself when it comes into view, so it is clear that it works. After the
  first touch it belongs to the visitor and never moves on its own again. Use `useDemo`. It never plays off screen:
  a demo that changes height there would push the page someone is reading.
- **Moving things:** when something changes place (a patient, a card, a dish) it travels there. Use `useFlip` and
  `flip()` from `engine/flip.ts` (Flip is fetched once the page is quiet; without it the change is instant), and
  reserve the height first so the page below never jumps.
- **Nothing big changes colour by itself.** A section keeps its ground; colour arrives because the page scrolls to it. A
  whole section may change colour only when someone presses something.
- **Nothing is cut off in one frame.** What leaves gets a way out, and it overlaps with what arrives, so no box is ever
  blank. When a press swaps a whole block (work filter, contact page, kind of clinic, footer message, time in the room)
  use `swap()` from `engine/swap.ts`: old and new dissolve together, colours included. Never use it for what plays by
  itself: the page may be scrolling.
- **One scroll moment a page.** The scroll does one thing, and it says the same as the words beside it:

  | Page | What the scroll does | What it says |
  |---|---|---|
  | Home | "Clinics" goes to the top of the MedBase panel, and its yellow uncovers the rest | Each coloured word is a way in |
  | MedBase | Ten capsules leave the strip and 12 strips left becomes 11 | Your medicine stock counts itself |
  | Foodbase | The noodles go from the waiter's phone to the kitchen's line to the bill's, then the gyoza sell one by one | One order, typed once |
  | Custom systems | Everything typed into the sheet falls out, then the scroll sorts six orders from rows into a day | Your business has outgrown this sheet |
  | Custom web design | A line for today passes over the weeks and each step fills its own days | Two to four weeks |
  | eCommerce | The box fills, closes and gets its tape and label | You pack the box, the store does the rest |
  | Social media | One stack of posts is dealt out into five shapes | Every channel gets its own plan |
  | Brand management | Each thing the bakery owns joins the brand as you reach it | One look, everywhere people see you |

  If it needs a caption to be understood, it is the wrong moment. Scrolling back undoes it, unless a button beside it
  does (the bakery's Before and After).
- **Holding the page:** only the home sentence and the eCommerce box hold still, with CSS `position: sticky`, for a screen
  and a half at most. One on a page, never two (the five sheets on About stick too, but the page keeps moving).
  Without scripts, with reduced motion, and for the box on very short screens, nothing holds and the finished picture
  is there.
- **Between pages** the colour of the page you asked for opens from the thing you pressed, fills the screen, then clears
  from the top down so the headline comes first (`engine/setup.ts`). The studio pages have no colour of their own, so
  they fade through white. So does every page with reduced motion. Pointing at a link already fetches its page, so
  nobody waits behind the colour.
- Three eases, in `engine/env.ts`: `out` for arriving, `inOut` for changing place, `soft` for hovers.
- No intro screen, no smooth-scroll library, no custom cursor.
- With reduced motion everything is simply there, demos still answer to a press, and nothing plays by itself.
- `ScrollTrigger.refresh()` runs when the page changes height and strands any `from()` still waiting. For
  something that waits below the fold, set its start state and animate from a trigger's `onEnter`.

## Pictures

- Objects are path-traced renders with transparent grounds and soft shadows, in `public/images/objects`,
  `medbase`, `foodbase`, `growth` and `websites`. The two-in-one pictures are in `public/images/offers`. Check the
  shadow fades out before the edge of the file.
- Each object keeps the angle that shows it best: food and flat things from straight above, boxes from a corner, signs
  from the front. The light is always one large soft window, upper left. The shadow is a deep version of the panel's
  colour, never plain black.
- Realism comes from the surface, not from more things: a glaze, brushed steel, a browned edge. Judge
  a picture at the largest size it is shown, not from a small preview.
- A picture that changes gets a new file name. Browsers keep the old one for a year.
- Every render can be redrawn or adjusted: its shapes, materials and light are in `brand/pictures/scenes.json`, and
  `node brand/pictures/render.mjs noodle-bowl` draws it again (`--draft` for a quick look first).
- A film is one picture for each step of the scroll, drawn on a canvas (`packing/l`, 54 of them). Phones get every second
  one, smaller, and nobody downloads any of it until the section is close. Keep a phone's share under 300 KB.
- Every page a menu can lead to has one object, set in `data/subjects.ts`. The header panels, the phone menu, the
  homepage cards, the band at the foot of each page and the 404 all read it from there. Change it once.
- An object proves the line beside it: a tape for "fits the business", staff badges for "no fee for every login",
  a stopwatch for "faster than the register". If it only decorates, leave it out.
- Show objects whole, clear of the words beside them. Only a thing that really goes on, like the tube of the
  stethoscope, may leave through the edge of its panel.
- Product screens are real captures of the sample clinic, the sample restaurant and tools we built. Client sites
  are captures of the live sites, on a desktop and on a phone.
- Every image says how wide it is really drawn, in `sizes`, for a phone and for a desktop. Use one answer per picture
  on a page, or the browser downloads it twice. Only the picture seen first is `eager` with `fetchPriority="high"`.
- New PNGs: `node scripts/squeeze-images.mjs --write` repacks them without changing a pixel.
- Share images: `node scripts/og-images.mjs`. One colour, one headline, one object, like the page they lead to.

## Logos

- **BrandBase:** the wordmark in `Logo.tsx`, coloured through `--logo-a` and `--logo-b`.
- **MedBase:** full colour on white or `#E6F4F4`, white on deep teal or near-black. At least 120 px wide. Never a
  red cross.
- **Foodbase:** full colour on `#FFFFFF`, `#FEF2F2` or `#18181B`; white on `#B91C1C`, `#DC2626` or `#18181B`. At
  least 120 px wide.
- Other companies' marks are used as they are. Never put a drawn symbol beside a name in place of a logo.

## Words

- Sentence case. Indian English (centre, enquiry). No em or en dashes.
- Short words, active verbs, the owner as the subject. Read it aloud; if it sounds like a brochure, start again.
- The main action is **Book a call**, everywhere.
- Never publish a number, result or quote we can't show. Sample names and prices inside demos are labelled as samples.
- MedBase is for general, skin, hair and dental clinics. No page leans on dental.
- The custom systems page shows two examples out of many. Never word it as if they were all we have built. They stay unnamed: say what they do, not who they were for.

## Home

`/` is one sentence, then the business in panels.

- **The sentence** is the hero and the menu: "We make the software that runs clinics, restaurants and any other
  business, and the websites and posts that bring people in." Each coloured word is a link in its offer's colour,
  with its object standing before it. As you scroll, "clinics" goes to the top of the MedBase panel
  and its yellow uncovers the rest, so the screen is never only a colour (`components/site/home/opening.ts`).
- **Systems, about half the page:** MedBase (send the next patient in), Foodbase (table 6, seen from above: a plus
  on each dish turns into a tick and the dish is on the bill), custom systems (pick a business and see its screen), and what it costs to add
  staff (nothing: add ten logins and the bill stays put).
- **Websites, about a quarter:** a booking made on a site lands in the owner's list, then the live client sites.
- **Growth, about a quarter:** three posts wait for a yes; approve one and it takes its place in the feed.
- **How it goes** is a flight of steps, the last one in ink. Then questions.
- St Karen's is on Our work but not among the phones: its phone screen shows children.

Files: `data/home.ts` (copy), `components/site/home/`, `app/(site)/home.css`.

## Brand management

`/growth-solutions/brand-management` belongs to Growth, in lilac. One idea: six things a bakery owns that don't
match, then the same six as one brand.

- The kit switches between before and after, piece by piece. "Before" is drawn from what is really on the street
  and is never cruel. The page opens on before, changes once, and then belongs to the visitor.
- The reel is 45 seconds of phone clips cut down to 15: the dull ones close up and the good ones move together. Every
  clip shows what was filmed, the bad ones too (a fridge, the ceiling fan, a scooter, a thumb), on grey instead of yellow.
- Subah Bakery is invented, and the page says so. Its yellow, plum and cream stay inside its own pieces.

Files: `data/brand.ts`, `components/site/brand/`, `app/(site)/growth-solutions/brand-management/brand.css`. FAQ, fit
and metadata stay in `brand` in `data/pages.ts`.

## Studio pages

Our work, About, Contact, Pricing, the legal pages and the 404. White or paper to open, one stylesheet
(`app/(site)/studio.css`), copy in `data/pages.ts`.

- **Our work:** each client gets a panel in a colour from their own site, with the site on a desktop and a phone. A
  screen that is half blank is cut to the half with something on it (`strip` on a screen in `data/pages.ts`).
  One wide, two narrow, and so on. The filter moves the panels and says how many are showing.
- **About:** a row of things from our clients' desks slides past, then why we started, then five house rules on
  five sheets that slide over each other, each with the object that shows it (tape, badges, keys, stopwatch, switch).
- **Contact:** the form is the page. Say what you run and the whole page takes that offer's colour and object. The
  enquiry still sends without choosing.
- **Pricing:** four panels, each in its offer's colour the price on one line, then what it includes with its
  object whole beside the list. In the header and footer and open to search. The only figure published is the monthly
  starting price for MedBase and Foodbase; custom systems and websites carry none.
- **Legal:** plain columns, a short summary on top, the clauses beside the text. The wording is the lawyer's.
- **404:** says so, and offers the five places people usually want, each with its object.
- **Error** (`app/(site)/error.tsx`): says it broke, offers another try and WhatsApp. It switches the animations off, so
  nothing on a half-loaded page stays hidden.

## Systems pages

MedBase, Foodbase and custom systems are different products for different people, so each page has its own composition, grounds and signature. They share the tokens, the type, the buttons, the FAQ and the footer. If two of them start to look alike, that is a bug.

| Page | What it is built from | Grounds | Signature |
|---|---|---|---|
| MedBase | One patient's visit, in order | White, then the queue's amber, blue and green, ink for the evening at home, pink for getting started | A queue you can work, and a doctor's record that writes the bill |
| Foodbase | One Saturday evening in a restaurant | Red, sand, night, rice paper, delivery orange, bottle green | Food and tables seen from above, and one order that shows on the waiter's phone, the kitchen screen and the bill |
| Custom systems | The spreadsheet a business runs on today, and the tool that replaces it | White with thin rules, then full panels of blue, pink, teal and lilac once the software arrives | The headline sits in a real sheet as one merged cell, and six messy rows sort themselves into a day |

### MedBase

- The page goes in the order a patient does: waiting, with the doctor, checkout, at home. The three queue colours in the hero are the grounds of those sections, and the patient's stage line (Ananya Verma) opens each one, so it is always clear where she is.
- `--wait #ffd161`, `--doc #a8c8ff`, `--pay #8fe0b5`, with deep partners `#9c4300`, `#1c4fc4`, `#04633f` for buttons and status text. These colours mean a stage. Don't use them as decoration on this page.
- The demos work: queue buttons move patients, the record writes the bill and the phone, the patient's page changes language. The record has four forms, one for each kind of clinic (general readings, skin and hair plans in sessions, the dental tooth chart), and opens on General. MedBase serves all four, so never let the page lean on dental, even though the captures come from a dental sample clinic. Each has a plain instruction beside it. The queue moves twice on its own after load, then never again. Prices and names are samples, and the bill says so.
- Objects (register, capsule strip, stethoscope, cream jar, comb, mouth mirror) are path-traced renders with transparent grounds in `public/images/medbase/`. The real product screens come after the demos, as themselves.
- The MedBase logo (full colour, on white) opens the page above the headline. Its teal belongs to the logo, so don't use it for the page's own parts. Never put the cross in red.

Files: `data/medbase.ts` (page copy; facts, FAQ, steps, metadata stay in `clinic` in `data/pages.ts`), `components/site/medbase/`, `app/(site)/medbase/medbase.css`, `components/site/systemSchema.ts` (structured data for every system page).

### Foodbase

- The page follows the evening: the food, the room filling up, one order, a dish running out, delivery, the owner at home.
- The demos work: pick a time and the room changes, add a dish and it lands on the kitchen screen and the bill, mark it ready, settle it, move the commission sliders. The room and the order each play one move on their own when they come into view, then belong to the visitor.
- The Foodbase logo opens the page in white. The kit allows white only on `#B91C1C`, `#DC2626` or `#18181B`, so `--red` is `#b91c1c`. Don't shift it.
- `--red` is the hero, getting started and "In the kitchen". Green means served or paid. The veg and non-veg marks follow the Indian standard, so keep them on every dish.
- Food, tables, chopsticks and the paper bag are path-traced renders in `public/images/foodbase/`, all lit from the same side. Small plates are clipped to a circle so their shadows don't end in a box, and the big dishes have their shadow faded in a circle for the same reason.
- Commission maths uses the visitor's own numbers and says gateway charges still apply. Never state a saving we can't show.

Files: `data/foodbase.ts`, `components/site/foodbase/`, `app/(site)/foodbase/foodbase.css`. Facts, FAQ, steps and metadata stay in `restaurant` in `data/pages.ts`.

### Custom systems

- Before is a spreadsheet: black on white, 1px rules, no colour. After is colour. Don't put colour in the sheet or sheet rules in the finished tools.
- The four tools (stock, CRM, app, B2B portal) are drawn differently on purpose: other shapes, corners and colours. If two start to look alike, change one.
- The sheet is edited by two people for about five seconds after load, then rests. Scroll on and everything typed into it falls out; back at the top it is there again. The six orders lie on the blue as a white sheet, and the scroll itself sorts them (`turn.ts`): each row travels, takes its name along and becomes a card. Scrolling back undoes it until it is finished; after that the switch does it. The blue is there from the start. The block keeps its finished height, so nothing below it moves.
- The four steps are drawn as one card growing up: a note with the broken step circled, an outline, the built card, the card in use.
- The two real examples stay unnamed. Say what they do, not who they were for.

Files: `data/custom.ts`, `components/site/custom/`, `app/(site)/custom-systems/custom.css`. Facts, FAQ, fit, steps and metadata stay in `customSystems` in `data/pages.ts`.

## Website pages

Three offers, three kinds of business, three objects. They share mint in the menus, the type, the buttons, "What's
included", the fit lists, the questions and the footer. Everything else is their own.

| Page | What it is built from | Grounds | Signature |
|---|---|---|---|
| Premium static websites | A small shop whose site stays right | Mint, chalk, indigo, white, then thread orange | A shop sign that arrives saying Closed and turns to Open. A WhatsApp message changes the site while you watch |
| Custom web design | A guesthouse whose site does the front desk's work | Mint, then sand, deep teal, brass and ink | A desk bell you can ring, and nine room keys that leave their hooks when a room is booked |
| eCommerce | A soap maker packing orders | Mint and plum, then lather, mint, deep green, white, plum and coral | A working shop: bars drop into the box, paying closes it, and the shelf counts down. Further down, a box packs itself as you scroll |

- **Kaaj** (tailor), **Nine Rooms** (guesthouse) and **Jhaag** (soap) are made up, and each page says so. The real sites
  (Make My Day Café, Lumen, Baaroq, SunBliss, Muscle Fitness, Caelum) are shown as themselves, with links.
- The demos each play once when they come into view and then belong to the visitor. Nothing on the page depends on them.
- The bell makes a sound, softly, and only when the visitor presses it. It never rings by itself. It is the only sound
  on the site.
- The PIN box on eCommerce finds the state from the first digits (`PIN_STATES`). It doesn't look up the address, and
  the page doesn't say it does.
- Page-only colours (indigo, thread, teal, brass, plum, leaf) are defined in each page's stylesheet, along with their header tones.

Files: `data/websites.ts` (page copy; facts, FAQ, fit, plans, steps and metadata stay in `staticSites`, `customWeb` and
`ecommerce` in `data/pages.ts`), `components/site/websites/`, `app/(site)/website-solutions/` (`shared.css`, `static.css`,
`bespoke.css`, `store.css`), `public/images/websites/`.

## Growth
`/growth` sells social media management. The systems pages show a working day; this one shows a feed.

```
Idea:        A thumb flicking through a feed. The usual posts go by in grey. The designed one stops it.
Anchor:      What the client buys is the stop. Everyone in India knows the grey posts (Good morning,
             Best quality best service, Mega offer), so the page can show them instead of explaining.
Signature:   The hero feed. Two quick flicks past grey posts, then a stop on a designed one, which
             grows to full size and wakes up (a bun slides off, a clock hand sweeps and uncovers an
             orange, a gym plate rolls in). The like, comment, send and save icons react. Loops, with Pause.
Grey posts:  Drawn edge to edge (`Usual.tsx`), so no frame ever looks empty, even mid-flick.
Pictures:    Product shots rendered for this page in one light, with transparent grounds and their own
             shadows, so parts can move apart: pav, chai, orange clock, gym plate, brush, ice.
             No stock photos. A new post needs a new render in the same light, not a found picture.
Second beat: The clinic post from the hero is rebuilt in five steps, one design principle each. A strip
             of small versions keeps every step in view, and five more posts for the same clinic follow.
Tests:       Two cards per test. The dropped one is flicked off the better one and stays beside it.
Logos:       Channels carry their real logos (`Logos.tsx`), never invented shapes.
Your part:   A sample month for the bakery, one column per channel, every post with its date and a plain
             title. "Say yes" ticks every post. It works by keyboard and is
             announced, and nothing on the page depends on pressing it.
Motion verb: Flick and stop. Quick, decelerating, then completely still.
Ground:      Pink for the hero. Then paper, ink, blue, paper, paper, ink.
Post colour: The posts bring their own palettes (turmeric and aubergine, green and orange, vermilion
             and black). They belong to the made-up clients, never to BrandBase UI.
Honesty:     Subah Bakery, Tara Dental and Loha Gym are invented and the page says so. No follower counts,
             no reach numbers, no promised results. The struck-out tests are marked as an example.
```

Files: `data/growth.ts` (all page copy; the words inside the example posts are in `Posts.tsx` and `Usual.tsx`), `public/images/growth/` (renders), `components/site/growth/` (Posts, Usual, Logos, Feed, MonthSheet, GrowthDriver), `app/(site)/growth/`.
Reduced motion: the feed rests on the bakery post, frames are already dealt, the redesign still
changes state with the scroll but without tweening.

## Files

```
app/(site)/layout.tsx        root layout: fonts, header, footer, motion, structured data
app/(site)/site.css          tokens and shared parts
app/(site)/home.css          home
app/(site)/studio.css        work, about, contact, pricing
app/(site)/error.tsx         when a page fails to load
app/(site)/<page>/*.css      a page's own stylesheet
app/global-not-found.tsx     404
components/site/             Button, Header, Footer, FootAsk, Page (questions, next page), LegalPage, Logo, Frame, Arrive, useDemo
components/site/<page>/      a page's demos and its driver
data/subjects.ts             each offer's colour, name and picture
data/shell.ts                contact details, navigation, error text: all the browser needs on every page. Keep it small
data/footer.ts               the footer's words and the messages it writes
data/site.ts                 systems, client list, questions, 404; re-exports shell.ts
data/home.ts, medbase.ts, foodbase.ts, custom.ts, websites.ts, growth.ts, brand.ts   page copy
data/pages.ts                metadata, FAQ, fit and steps of every page; copy of the studio pages
engine/                      page lifecycle, reveals, transitions, eases, Flip on demand, header tone
brand/medbase, brand/foodbase   logo kits, originals. Not served; the site's own copies are in public/images
brand/pictures               the renderer and the scene behind every picture. Not served
```

## Before a page ships

- 390, 820, 1440 and 1920 px: no sideways scroll, no headline with one word left over, nothing empty.
- Keyboard only, reduced motion, and 200% zoom.
- `npx tsc --noEmit`, `npm run test:unit`, `npm run build`, `npm run check:sitemap`, `npm run check:smoke`.
- axe finds nothing, apart from the deliberately bad post on Growth. LCP under 2.5 s and CLS under 0.05 on a phone.
