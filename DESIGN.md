# BrandBase design system: The Counter

Source of truth for the 2026 redesign. The homepage is built on it first; every inner page
migrates into `app/(site)` and follows the same rules. If a page needs something this file
does not cover, extend the file first, then build.

## Brief

- **Who:** BrandBase, a Mumbai studio. Builds management systems for clinics and
  restaurants, custom systems for any other business, plus websites, eCommerce and brand
  management. (The coaching centre system was retired in December 2026.)
- **Audience:** owners and managers of those businesses across India, mostly on Android
  phones; secondarily founders who want a website or brand partner.
- **Job of the site:** make an owner recognise their own front desk, trust that BrandBase
  understands it, and book a 30 minute call.
- **Lead offer:** systems first; websites and brand second (CEO decision).
- **Kept from the old identity:** the serif wordmark and ballpoint blue `#3436C6`.
  Retired: the torn-paper illustrations, the anonymous testimonials and unverified numbers.

## Concept card

```
Idea:        A day at the counter. The countertop is the business day in Mumbai, 08:00 to
             23:00. Whatever hour you arrive, the site shows what that hour is like for one of
             our customers, and the software that runs it.
Anchor:      Our customers keep counter hours: a clinic's morning OPD, a kitchen's lunch rush,
             the office's afternoon paperwork, dinner service. We are a Mumbai studio and the
             clock is Mumbai's (Asia/Kolkata), not the visitor's.
Driver:      One value, the time of day. It sets the headline's last word (clinic, kitchen,
             business, restaurant), the real product screen, the messages on the order rail
             and the marker on the countertop. They can never disagree.
Order rail:  Above the screen, a steel bar like a kitchen's ticket rail. As the hour passes,
             that scene's customer messages (WhatsApp, phone, a table) drop onto it and clip
             on, up to three. Customer side above, the software that handles it below. Phones
             show only the newest message.
Signature:   The day plays as a time-lapse along the countertop, 08:00 to 23:00 in about 18 s,
             starting from the real hour in Mumbai. Every visitor sees all four scenes; the
             first one matches the moment they arrive. A dashed pink tick marks the real time.
             Point at or drag along the counter to stop on any hour; let go and the day plays on.
Idle state:  The time-lapse itself. It pauses off screen and in a hidden tab, has a Pause button
             (WCAG 2.2.2), and does not run under reduced motion (the real hour is shown instead).
Motion verb: Pass through a line. Words and screens rise through their line (the counter) and
             the outgoing one is covered, never faded in from nowhere.
Screenshot:  The line "Software that runs your clinic." on paper, the live MedBase queue resting
             on a near-black countertop that bleeds off the right edge, the morning's messages
             clipped to the rail above it, and the pink-digit token "CLINIC HOURS 10:24" riding the counter.
Honesty:     Screens are real product screenshots. The chits are illustrative scenes (invented
             names), not client data. No numbers.
```

Earlier concept: *The Counter* (a scroll-pinned hero where the counter lifts through the
headline, a shutter loader, COPY / NOW SERVING labels). Retired on 2026-12-20 because it was hard
to read. Kept from it: the countertop, the chits, the pink carbon, the token board.

## The one rule everything follows

**Spoken in Chubbo (display) + Switzer (text). Recorded in JetBrains Mono.**

Anything said by a person (BrandBase talking to the visitor, a customer asking at the
counter) is set in Chubbo (display) + Switzer (text). Anything a system writes down (records, tokens, statuses, data,
labels on the back office) is set in JetBrains Mono. Customer speech is Chubbo (display) + Switzer (text) italic.

**Above the counter is front of house. Below it is the back office.** Light ground and ink
above; ballpoint blue and white below; the countertop between them is near-black. Anything
that crosses the counter is redrawn for the other side: solid and spoken above, outlined and
recorded below.

## Palette

The palette is a **duplicate bill book**: a white original for the customer, a pink carbon copy
that stays with the shop, written in ballpoint blue. (Marigold was dropped in December 2026: it
fought the blue.)

| Role | Token | Hex | Notes |
|---|---|---|---|
| Front ground | `--c-front` | `#F3F4F8` | Cool paper white, leans to the blue (not cream) |
| Card | `--c-card` | `#FFFFFF` | The white original: chits, offer panels, message bubbles |
| Ink | `--c-ink` | `#0E0F2B` | Blue-black, all front text |
| Muted | `--c-muted` | `#575A78` | Secondary text on front, 6:1 |
| Back ground | `--c-back` | `#3436C6` | The brand blue: the back office field |
| Back ink | `--c-back-ink` | `#FFFFFF` | 8.4:1 on back |
| Back muted | `--c-back-muted` | `#D4D5F7` | Secondary text on back, 5.7:1 |
| Counter | `--c-counter` | `#0E0F2B` | The countertop, the shutter, dark sections |
| Copy | `--c-copy` | `#FFB8CA` | The pink carbon copy. 5.2:1 on blue, 11.6:1 on ink. Only on blue or ink grounds, or as a highlight *under* ink text on paper. Never as text on paper |
| Carbon | `--c-carbon` | `#2A2CB0` | Carbon ink printed on the pink copy, 6.2:1 |
| Lines | `--c-line`, `--c-line-back`, `--c-line-counter` | 12%, 22%, 13% | Hairlines only where something is ruled (the notebook, the table, the FAQ) |

Selection: pink copy under ink. Focus ring: `currentColor` 2px, offset 3px. On paper the
accent is the blue itself (numbers, the reel's index); pink appears there only as a highlight.

## Type

| Role | Family | Source | Use |
|---|---|---|---|
| Spoken | **Chubbo (display) + Switzer (text)** 400, 400 italic, 800 | Fontshare (FFL), self-hosted via `next/font/local` | Display, headings, body copy, nav, buttons, customer speech (italic), painted shutter lettering (800) |
| Recorded | **JetBrains Mono** variable | Google (OFL) via `next/font/google`, latin + latin-ext (for ₹) | Records, tokens, labels, data, counter signage, back office small print |

Both carry the rupee sign; that decided the shortlist (JetBrains, Martian and DM Mono don't).

Scale (rem clamps, maximum at most about 2.6 times the minimum so 200% zoom still works):

| Token | Value | px at 390 / 1440 | Leading | Tracking |
|---|---|---|---|---|
| `--t-mega` | `clamp(3.5rem, 1rem + 9vw, 9rem)` | 56 / 144 | 0.88 | -0.045em |
| `--t-xl` | `clamp(2.5rem, 1.1rem + 4.6vw, 6.25rem)` | 40 / 84 | 0.95 | -0.035em |
| `--t-l` | `clamp(1.75rem, 1.2rem + 1.9vw, 3rem)` | 28 / 46 | 1.05 | -0.02em |
| `--t-m` | `clamp(1.1875rem, 1.05rem + 0.55vw, 1.625rem)` | 19 / 24 | 1.3 | -0.01em |
| `--t-body` | `clamp(1.0625rem, 1rem + 0.25vw, 1.25rem)` | 17 / 20 | 1.55 | 0 |
| `--t-mono` | `0.9375rem` | 15 | 1.55 | 0 |
| `--t-label` | `0.75rem` | 12 | 1.2 | +0.06em, uppercase, mono only. **Signage and data only**: the countertop, the token, records, the menu group names. Every other small line is spoken: Chubbo (display) + Switzer (text) italic (`hdr__where`, `chapter__for`, footer column titles) or lowercase mono for captions |

Details: tabular figures in every mono string; real quotes and apostrophes; `&nbsp;`
between numbers and units and at the end of display lines; no em or en dashes anywhere in
visible copy ("10:00 to 21:00", never a dash).

## Grid and rhythm

- 12 columns, gutter `clamp(1.25rem, 0.35rem + 3.4vw, 4.5rem)` (20 px on a phone, 54 px at
  1440). Content is capped at `--max: 108rem`; `.wrap` pads with `--edge`, the larger of the
  gutter and the leftover width. Phones: 4 columns.
- **Space is the luxury.** `--s-section` `clamp(7rem, 3.5rem + 11vw, 15rem)` between sections,
  `--s-block` `clamp(3.5rem, 2rem + 5vw, 7.5rem)` between a heading and its content, `--s-gap`
  inside a block. A section head is always a title on the left and an intro on columns 9 to 12.
- Grounds alternate with meaning: paper (front of house), blue (back office), ink (the counter).
  Order on the homepage: paper/blue hero, blue, blue, ink, paper, paper, ink, blue, paper, ink.
- Every change between front and back grounds is a countertop: a near-black bar with its mono
  signage, or a whole ink section. Never a hard cut from paper to blue.

## Shape

**Spoken things are round, recorded things are square.** Buttons are pills, the customer's
message is a bubble (one tight corner), the offer arrow is a circle, process tokens are discs.
Records, screens, panels, sections and tables are square. Nothing else gets a radius.

## Motion language

- Eases (engine `ease`): `out` = expo.out for anything arriving, `inOut` = expo.inOut for the
  shutter and the counter, `soft` = power3.out for hovers.
- Durations: hover 0.35 to 0.5 s, crossings 0.9 s, shutter 0.9 s each way, line reveals 1.1 s.
- The verb in practice: reveals are masks that open from a horizontal line (lines rise out of
  their baseline); the counter crosses things; the shutter rolls; a pen strikes things out.
  The one sideways movement is the work reel, which travels with the scroll.
- Scroll-linked (scrubbed) by section, all in `SectionsDriver.tsx` inside one `gsap.matchMedia`:
  the notebook strikes (Behind) and the CRM strikes (Compare) draw with the scroll; the systems
  rail fills from chapter to chapter; the turn line fills in word by word (SplitText words);
  the reel pins and travels (`containerAnimation` drifts each screenshot inside its frame);
  the process line fills and calls each token; the footer shutter comes down as it arrives.
- Arrival: on a first visit (under the loader) or a client-side navigation (under the
  curtain), the countertop rises from below the fold and settles under the headline, then the
  lane starts.
- One clock: GSAP ticker drives Lenis, ScrollTrigger and the lane.
- Idle: the lane keeps running (a new request crosses about every 2.8 s) and the token on
  the countertop ticks up. It pauses off screen, under reduced motion it is a still frame,
  and the countertop carries a visible Pause button (WCAG 2.2.2).

### One treatment per role

| Role | Treatment |
|---|---|
| Primary buttons (pills) | A fill rises from the bottom edge and the label rolls up through the midline: the button "crosses the counter" |
| Nav links | Label rolls up through its baseline |
| Offer panels | The blue floods up from the bottom edge, text turns white, the arrow disc fills pink and turns to point out |
| Work cards | The screenshot leans in (scale 1.035), the name steps right, "Open the live site" fills pink |
| Inline links | Pen underline at rest, floods into a pink highlight under ink text |
| FAQ rows | Question steps right, the plus disc fills pink |
| Utility links (legal, social) | Colour only |

## Continuity moments

- **Loader: shutter up.** First visit per session only. A rolling shutter (counter colour,
  horizontal ribs) covers the page with the wordmark painted on it and a mono clock running
  09:58 to 10:00 as real assets load. Then it rolls up. Under 2.6 s total; reduced motion: a
  short fade; repeat visits: skipped.
- **Page transition: shutter down, shutter up.** Leaving pulls the shutter down; the next
  page opens it.
- **Footer: the closed shutter.** Mumbai shopkeepers paint their name and phone number on the
  shutter so the shop still advertises at night. The footer is that shutter.
- **404: shutter's down on this one.** A closed shutter with a way back to the main counter.

## Composition plan (homepage)

Each section uses a different layout family.

```
0  LOADER     shutter, painted wordmark, mono clock                                (loader)
1  HERO       split frame on the counter, sticky 200svh, chits above, pink copies below (split frame)
2  BEHIND     the notebook: five habits struck through in pink, rewritten beside   (ledger)
3  SYSTEMS    sticky chapters (clinic, restaurant, custom) + stage with rail       (sticky narrative)
4  TURN       ink statement band, signage strip, line fills word by word           (statement)
5  FRONT      four white shop-sign panels, 2 x 2, blue floods on hover             (panels)
6  WORK       pinned horizontal reel of live sites, progress bar                   (reel)
7  COMPARE    generic CRM struck out row by row, on ink                            (data table)
8  PROCESS    five tokens on one line, called in order, on blue                    (timeline)
9  QUESTIONS  sticky title + phone left, FAQ right (voices join once verified)     (asymmetric pair)
10 SHUTTER    the shutter comes down: line, call, phone, painted wordmark          (footer finale)
```

Phones (390): the counter stays horizontal (it suits a tall screen). Headline 3 lines, lane
runs full width with one chit and one copy, systems chapters stack with inline screens, the reel
is a native swipe row with snap points, the comparison becomes stacked pairs, the process line
runs down the left edge.

## Genericness test (what changed)

- A split hero alone is common. Made specific: the headline physically rests on and passes
  behind the countertop and is redrawn in outline; the lane shows real counter exchanges in
  the customer's words and the system's records.
- "Mono labels everywhere" is an AI tell. Here mono appears only where a system records
  something, and never on the front of house.
- The loader, transition, footer and 404 come from Mumbai shopfront shutters, not engine
  defaults.
- The accent is the pink carbon copy of an Indian duplicate bill book, not a trend colour.
  It only appears on blue or ink, or as a highlight under ink.
- Template chrome removed: no eyebrow labels above headings, no "A · B" meta strings, no arrow
  appended to every link (arrows live on the primary pill and the offer disc only).

## Content rules

- Sentence case. Indian English (centre, enquiry). No em or en dashes. No filler verbs.
- Never publish an unverified number or quote. Proof slots are placeholders until the CEO
  supplies verified quotes (`placeholder: true` in `data/site.ts`). Placeholder voices are
  not rendered at all; the section appears once one quote is verified.
- One action, one name: the call to action is **Book a call** everywhere.

## Files

```
app/(site)/layout.tsx       root layout for redesigned pages (fonts, flags, loader, curtain)
app/(site)/page.tsx         homepage
app/(site)/site.css         tokens, engine foundation, components
app/(site)/fonts.ts         Chubbo (display) + Switzer (text) (local) + JetBrains Mono (google)
app/(legacy)/...            pages not yet redesigned, untouched, old layout
app/global-not-found.tsx    designed 404
engine/                     motion engine (one clock, page lifecycle, loader, transitions)
motion/                     site motion: setup, hero counter driver, lane, shutter
components/site/            header, menu, logo, sections
data/site.ts                every visible string on the redesigned pages
```

## Build decisions (homepage, December 2026)

Things settled while building that every later page should follow.

- **Idle state.** The hero lane is the concept's idle motion: a request crosses the counter
  every 2.8 s and its record slides out underneath. It runs on GSAP's ticker, pauses off screen,
  has a visible Pause control on the countertop (WCAG 2.2.2), and is static under reduced motion.
  Everything else is still at rest by decision; hovers and the scroll scrub carry the life.
- **One driver.** `components/site/HeroDriver.tsx` maps one value, the countertop's y, to the
  front mask, back mask, countertop, both lanes and the header tone. Masks are wrapper/inner
  translate pairs written to `style.translate`, never layout properties.
- **Header tone.** `motion/tone.ts`: every section declares `data-tone` (front, back, counter)
  and `data-where` (the label beside the logo). Only elements inside `<body>` count. Once you
  are past the top, the returning header gets a ground in the tone's colour.
- **Loader.** It never waits for JavaScript. CSS rolls the shutter up by itself (1.2 s delay on
  desktop, 0.6 s on phones). If the bundle boots before 0.8 s, JS takes over (`html.loader-js`)
  and the clock follows real font and image loading. Repeat visits in a session skip it
  (`html.seen`), reduced motion never shows it. Budget: gone by 2.6 s from navigation.
- **Short screens.** The hero headline is capped at 16svh, the counter sits higher under
  720 px of height, and under 544 px of height the stage stops being sticky and the poster
  scrolls as a normal block. Small phones drop the record strip so the copy and buttons fit.
- **Links to the old site.** Inner pages still run the previous layout (another root layout),
  so internal links use `prefetch={false}`: prefetching them pulled the old fonts and CSS into
  the homepage.
- **Contrast.** Pink copy passes as text on blue (5.2:1) and ink (11.6:1) but never sits as
  text on paper (1.4:1); there it is only a fill under ink text.
- **Ledges carry the caption.** Every screenshot sits on a small countertop (`.screen__ledge`,
  with the caption printed on it in JetBrains Mono after a glowing pink dot. No caption above or
  below a frame. Stage screens keep their own aspect ratios and stand on a shared ledge line.
- **Screens change like a shutter.** On the systems stage the next screen rises in with a
  `clip-path` wipe from the bottom while the old one rolls up out of view. Nothing slides in
  from below, so a neighbour never peeks. The captures carry a browser scrollbar on the right
  edge; frames are `overflow: clip` and the image is set to 101.6% width to crop it.
- **Records stay where they were written.** On every size the hero's record lane stays at the
  starting counter line while the countertop rises past it, so the back office keeps its ledger
  on screen in the end state. An arriving record fades in as it slides under the counter.
- **Into the old pages.** Before a full load into the previous layout the engine stamps
  `sessionStorage['bb-curtain']`. The old layout's first inline script reads it (within 10 s),
  puts a pseudo-element shutter on `<html>` and rolls it up, so the shutter that came down here
  goes up there. No node is added to the tree React hydrates; reduced motion skips it.
- **Hover by role.** CTAs roll their label inside a rising fill; header nav and Menu get the
  pink marker fill with the label roll inside it; inline links flood pink under the word; the
  logo draws a pink rule under itself; the Pause chip floods white. Utility links (footer legal, social) only change colour. The roll mask
  carries 0.12em/0.22em of padding so Chubbo (display) + Switzer (text)'s descenders never clip.

## Inner pages (2026-12)
- Kit: `components/site/Page.tsx` (PageHero, Steps, Faq, NextCounter), `SystemPage.tsx` (one template for every service page, fed by `data/pages.ts`), `PagesDriver.tsx` (hero slip and record entrance, the day clock), styles in `app/(site)/pages.css`.
- Signature of a service page: **the day**. One customer, moment by moment. What they hear sits above a strip of countertop, the pink copy the system keeps sits below it, and a sticky token-board clock keeps time on desktop.
- Reference pages: clinic system, our work, about, contact. Handoff for the rest: `docs/HANDOFF-REMAINING-PAGES.md`.
