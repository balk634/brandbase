# Handoff: finish the remaining BrandBase pages

> **For the model doing this work.** Read all of this before you open a file. It replaces any idea of your own about how these pages should look. Four pages already set the standard: **clinic**, **our work**, **about** and **contact**. Your job is to bring every other page up to that standard by **reusing their parts**. Don't invent new ones. When this document and your instincts disagree, this document wins.

---

## 0. The goal, and what "done" means

BrandBase is a studio in Mumbai. It builds business software (the "back office") and websites (the "front of house") for clinics, restaurants and other small businesses. The new site lives in `app/(site)`. The old site lives in `app/(legacy)`, and every page still there gets **ported, redirected or deleted**, as section 4 says.

You are done when all of these are true:

1. Every route listed in section 4 either renders from `app/(site)` with the new design, or redirects as section 4 says.
2. `npm run build` passes, and the pages have no console errors and no horizontal scroll at 1440 px or 390 px wide.
3. You have looked at a screenshot of every page you made, on desktop and on a phone (section 6).
4. You have not committed or pushed anything. The owner reviews first.

---

## 1. Read these files first, in this order

| File | Why |
|---|---|
| `DESIGN.md` | The concept, palette, type and motion rules. This is the source of truth. |
| `data/pages.ts` | **The pattern you copy.** Every page is one typed data object. Read `clinic` all the way through. |
| `components/site/SystemPage.tsx` | The template that renders a whole service page from one data object. |
| `components/site/Page.tsx` | Shared blocks: `PageHero`, `Steps`, `Faq`, `NextCounter`, `faqSchema`, `JsonLdScript`. |
| `app/(site)/management-solutions/health/page.tsx` | A complete page file. It is 14 lines long, and yours should be about as short. |
| `app/(site)/about/page.tsx`, `contact/page.tsx`, `our-work/page.tsx` | Examples of pages that build their own sections from the kit. |
| `app/(site)/pages.css` | Styles for the inner pages. Add your styles to the end of this file. |
| `app/(site)/site.css` | Tokens and base components. **Don't restyle anything in this file.** |
| `components/site/PagesDriver.tsx`, `SectionsDriver.tsx` | All scroll motion. You should rarely need to touch these. |
| `data/site.ts` | Shared facts: phone, email, `work` (portfolio), `systems` (dashboard screenshots), `nav`. |

To get the facts for a page, read that page's file in `app/(legacy)/...`. **Keep the facts, rewrite all the words.**

---

## 2. The concept, and the rules that keep it coherent

**The concept is "The Counter", both sides of it.** Every business has a counter. Above it is the front of house, where customers talk: requests, questions, bookings. Below it is the back office, where the same things get written down: records, tokens, bills. BrandBase builds both sides. Every page shows **what someone says above a dark countertop strip, and what gets recorded below it**.

### Visual vocabulary (use only these)

| Thing | Meaning | Where it lives |
|---|---|---|
| **Slip** (white chit, perforated top edge) | Something said, front of house | `.slip` (site.css) |
| **Record** (pink carbon copy with a "Copy" stamp) | Something kept, back office | `.record`, `.record__kind`, `.record__row` (site.css) |
| **Countertop** (dark strip with ▲ Front of house / ▼ Back office) | The line between the two sides | `.counter` (site.css); `.moment__edge` is the mini version |
| **Message bubble** (white, rounded with a sharp bottom-left corner) | A message a customer receives | `.moment__heard`, `.chapter__message` |
| **Screen with a ledge** (square screenshot, dark caption bar with a pink dot) | A real system or site | `Screen` component, `.screen`, `.screen__ledge` |
| **Token** (round, gets "called" in pink as you scroll) | A step in a process | the `Steps` component |
| **Strike** (a pink pen line drawn as you scroll) | Something we don't do, or the old way | `<span class="strike" data-strike>` inside `[data-strike-row]` |

### Palette (in `site.css :root`; never add a new colour)

- **Grounds:**
  - `--c-front` #f3f4f8: light, front of house
  - `--c-back` #3436c6: ballpoint blue, back office
  - `--c-counter` #0e0f2b: ink, the countertop
- **Text:**
  - `--c-ink` on light grounds, `--c-back-ink` (white) on blue and ink grounds
  - muted text: `--c-muted` on light, `--c-back-muted` on blue and ink
- **`--c-copy` #ffb8ca (pink)** only ever goes on a blue or ink ground, or behind ink text as a highlight. **Never set pink text on the light ground.**

### Type (three families, three jobs, no exceptions)

| Font | Variable | Use it for |
|---|---|---|
| **Chubbo** | `--f-display` | Everything set big: h1, h2, h3, names, big statements. Weight 400. **Always `letter-spacing: 0`**: the owner asked for this explicitly. Chubbo has no italic, so never italicise it. |
| **Switzer** | `--f-spoken` | Body text, buttons and nav, plus the italic for spoken lines (questions, customer speech, captions). |
| **JetBrains Mono** | `--f-recorded`, `.recorded`, `.label` | Records, numbers, tokens, crumbs, meta. `.label` is uppercase signage, so use it sparingly. |

If you add a new class for big text, add it to the Chubbo list at the top of `pages.css`.

### Grounds and the header

Every `<section>` needs **`data-tone="front" | "back" | "counter"`** (it must match its background) and **`data-where="Short name"`**. The header reads both: it recolours itself to match, and it shows the section name next to the logo. If you forget them, the header turns invisible on dark sections.

**Alternate the grounds** so that no two neighbouring sections share one. The service-page order is fixed:

> hero (front over back) → day (back) → inside (front) → fit (counter) → how (back) → questions (front) → next (counter) → footer (counter)

### Copy rules (the owner checks these)

- Indian English, sentence case, plain and specific.
- **No em dashes and no en dashes**, anywhere a visitor can see them. Use a full stop, a comma or a colon instead.
- No filler words: elevate, seamless, unlock, leverage, robust, cutting-edge, empower, transform, revolutionise, world-class, delve, "in today's fast-paced world".
- Short sentences, mixed with the occasional longer one. Contractions are fine. Say "you" and "we".
- **Never invent facts.** No metrics, client counts, awards, quotes or years founded. If the legacy page doesn't state it, don't write it. A small, honest specific line is better than a big claim.
- Nothing device-specific, like "hover" or "click". Write "open", "tap or click", "choose".
- Don't repeat a sentence that is used elsewhere on the site.
- Each page needs a unique meta title (about 60 characters) and meta description (about 155 characters).
- Glyph check: JetBrains Mono has no ₹ glyph. Write prices in Switzer or Chubbo, or as "Rs".

### Motion rules

- Use only the engine's attributes:
  - `data-split="lines"` for headings that rise out of their baseline
  - `data-reveal="up" | "clip"` for blocks
  - `data-intro` for the first screen only
  - `data-delay="0.1"` for a delay
- Don't write new GSAP code unless section 4 tells you to. If you must, put it inside `PagesDriver.tsx` within the existing `gsap.matchMedia`, so reduced motion still gets the static page.
- Never use `addEventListener('scroll')` or your own `requestAnimationFrame` loop. Don't put a CSS `transform` on anything GSAP animates.
- Hover, focus-visible and active states come from the existing components (`.btn`, `.link`, `.chip`, `.next__link`, `.faq`). Don't invent new hover effects.

### Accessibility

- One `<h1>` per page (`PageHero` renders it).
- Headings in order, h2 then h3.
- Real links and buttons, never clickable divs.
- Decorative copies of text get `aria-hidden="true"`.
- Every external link opens in a new tab with `rel="noopener"` and a `.sr-only` "(opens in a new tab)".
- Images: `next/image` with real `alt` text, or `alt=""` with `aria-hidden` when the image is decorative.

---

## 3. The kit

### `PageHero` (components/site/Page.tsx): every inner page starts with it

```ts
type PageHero = {
  where: string;                                   // name shown beside the logo
  crumb: { label: string; href?: string }[];       // Home / Group / This page (last item has no href)
  title: string;                                   // the h1, 3 to 7 words, ends with a full stop
  intro: string;                                   // 1 to 2 sentences, shown on the blue band
  slip:   { said: string; kind: string; via: string };      // what a customer asks (question mark!)
  record: { kind: string; row: [string, string, string] };  // how the system logs it, 3 short cells
  token:  { label: string; value: string };                 // right end of the countertop, value ≤ 4 chars
  ctas?:  { label: string; href: string; arrow?: '→' | '↗' | '↓' }[];  // first is pink, second ghost
};
```

**The slip and the record must be the same event, seen from both sides.** That pairing is the whole idea. For example: "Is the doctor in today?" (Patient, WhatsApp, 09:41) pairs with Queue: Token 014, 09:41, Waiting.

### `SystemPage` (components/site/SystemPage.tsx): one template for every service page

It takes a `SystemPage` data object (the type is in `data/pages.ts`) and renders:

1. **`PageHero`**
2. **Day** (`id="day"`, blue): the signature section. It follows one customer through 5 to 6 **moments**. Each moment has:
   - `time`, the label in the list
   - `clock`, what the sticky clock shows, at most 5 characters (for example `09:41`, `+6 mo`, `0:07`, `Mon`)
   - `title`, one Chubbo line of plain narration in the present tense, ending with a full stop
   - `heard`, the message the customer receives, word for word, with `by` saying who sent it
   - `record`, the pink copy the system keeps: a `kind` and three short cells, at most 12 characters each
3. **Inside** (light): `title`, `intro`, a real `screen`, exactly **six** `items`, and a **`fitted`** strip of four items. The six items are modules or deliverables; each has a `name`, a one-sentence `line` and two `inside` tags.
4. **Fit** (ink): 3 to 4 `yes` lines and 2 `no` lines. The `no` lines get struck through.
5. **How** (blue): a `title`, four `facts` (keys and values taken from the legacy page) and **four** `items` (steps with short one-word names).
6. **Questions** (light): exactly four FAQ items with honest answers, plus a `note`.
7. **Next counter** (ink): a big link to the next page in the reading order (section 4).

Page file template. Copy it and change three names:

```tsx
import type { Metadata } from 'next';
import { restaurant } from '@/data/pages';
import { SystemPage } from '@/components/site/SystemPage';

export const metadata: Metadata = {
  title: { absolute: restaurant.meta.title },
  description: restaurant.meta.description,
  alternates: { canonical: restaurant.path },
  openGraph: { title: restaurant.meta.title, description: restaurant.meta.description, url: restaurant.path },
};

export default function RestaurantPage() {
  return <SystemPage data={restaurant} />;
}
```

### Other blocks you may reuse

- **`Steps`**: tokens on a line; works with 3 to 6 steps.
- **`Faq`**: details and summary, with the phone number in the sticky head.
- **`NextCounter`**
- **`Screen`** (from `Sections.tsx`)
- **`WorkIndex`**: the filtered portfolio list.
- **Styles you can borrow on their own:**
  - `.stack__sheet` / `.facts`: a mono definition list on blue
  - `.rules` / `.rule`: a numbered board on ink
  - `.story`: an editorial lead plus body text on light
  - `.mods` / `.mod`: a numbered register on light
  - `.lines`: big direct contact lines

**Every page file must render `<SectionsDriver />` and `<PagesDriver />`** at the end. `SystemPage` already does this. Without them the strikes, steps and footer shutter won't move.

---

## 4. Page by page

Do the pages in this order. For each page that moves out of legacy:

1. Copy the legacy folder somewhere safe outside the repo; never delete without a backup.
2. Remove the legacy folder. Two folders can't own the same route.
3. Create the new one in `app/(site)/...`.
4. Update `data/site.ts` `nav` if a label changed.

### 4.1 Restaurant system: `/management-solutions/food-hospitality` (back office)

- Add `export const restaurant: SystemPage = {...}` to `data/pages.ts`, right after `clinic`, and copy its shape exactly.
- Facts come from `app/(legacy)/management-solutions/food-hospitality/page.tsx`:
  - live order dashboard
  - kitchen display (KDS)
  - menu and sold-out in one tap, synced to the QR menu
  - stock deduction with low-ingredient alerts
  - table reservations with WhatsApp confirmations
  - phone and takeaway orders
  - fit: independent restaurants, cafés, cloud kitchens and bakeries
  - not for: big chains already on Petpooja or POSist, and outlets that need a physical cash-register integration
- Screen: `systems.items.find(s => s.id === 'restaurant')!.screen`.
- Hero idea:
  - slip: "Is there a table for four at 8?" (Guest, WhatsApp, 19:12)
  - record: Reservations · `Table 6`, `Sat 20:00`, `Held`
  - token: Now serving `T6`
- Day: one table of four on a Saturday night. Suggested moments, which you should rewrite in the house voice:
  1. reservation confirmed on WhatsApp
  2. they arrive and the table is already marked held
  3. they order from the QR menu and the order lands on the kitchen screen as a KOT
  4. the chef marks paneer sold out and every menu updates
  5. the bill goes to WhatsApp as a GST invoice
  6. next week, the "your usual table?" message goes out
- Fitted strip: Cafés · Fine dining · Cloud kitchens · Bakeries, with one short mono line each.
- `next`: `{ label: 'Now step round to the front', name: 'Websites', href: '/website-solutions/premium-static-websites' }`
- Then change the clinic's `next` so it still points to the restaurant page. It already does.

### 4.2 Education: `/management-solutions/education` (retired)

The owner dropped coaching and education systems. **Delete the route.**

- Add a permanent redirect to `/` in `next.config.js`, in the same style as the `/blog` redirects that are already there.
- Remove it from `config/navigation.ts` if it appears there.
- Keep the St. Karen's and EduRise portfolio entries. They are real websites.

### 4.3 Front-of-house service pages (websites and brand)

These use **the same `SystemPage` template**. The day becomes a visitor's journey through the client's website, and the record becomes what the website logs for the business.

| Route | Data name | Legacy file for facts |
|---|---|---|
| `/website-solutions/premium-static-websites` | `staticSites` | `app/(legacy)/website-solutions/premium-static-websites/page.tsx` |
| `/website-solutions/custom-web-design` | `customWeb` | `.../custom-web-design/page.tsx` |
| `/website-solutions/ecommerce-development` | `ecommerce` | `.../ecommerce-development/page.tsx` |
| `/growth-solutions/brand-management` | `brand` | `app/(legacy)/growth-solutions/brand-management/page.tsx` |

Rules for these four pages:

- Crumb: `Home / Front of house / <page>`. Set `day.clockLabel` to `'On their phone'`, or `'This month'` for brand management.
- **Static sites day.** Clock in seconds of a visit: `0:00`, `0:04`, `0:09`, `0:21`, `0:40`, then `+1 day`. The moments:
  1. someone searches your business name
  2. your site opens fast on a phone
  3. they find the hours and the map
  4. they tap WhatsApp or call
  5. the enquiry arrives at your desk
  6. next day, you change the menu or prices and it's live

  Records are things like `Search`, `Visit`, `Enquiry`, `Update`.
- **Custom web design day.** A booking or login that lands inside the business's own system: the patient portal, a booking form, a dashboard.
- **eCommerce day.** One order:
  1. product found
  2. added to cart
  3. checkout with Razorpay or Paytm
  4. stock deducted
  5. order shipped, with a WhatsApp update
  6. reorder reminder

  Use only the payment and platform names the legacy page mentions.
- **Brand management day.** One month of a café's Instagram: shoot day, edit, post, reply to DMs, monthly report. The `heard` items are things a follower or customer sees or asks. The records are the content calendar. **No follower numbers or growth percentages** unless the legacy page states them as real results.
- `modules.screen`: use a real portfolio screenshot from `data/site.ts` `work` that matches the service:
  - static sites: `Make My Day Café`
  - custom web design: `Lumen Clinic`
  - eCommerce: whichever entry has the closest built list
  - brand management: `Baaroq`

  Image size is `1920 × 912`. Write a caption like `Make My Day Café / Live site`.
- `fitted` for websites: four trades, for example Clinics · Cafés · Hotels · Schools, each with one honest mono line about what that trade's site does.
- Reading order for `next`:
  1. static sites → custom web design
  2. custom web design → eCommerce
  3. eCommerce → brand management
  4. brand management → `{ label: 'See it live', name: 'Our work', href: '/our-work' }`
- `/growth-solutions/social-media` is already a redirect page. Replace it with a `next.config.js` redirect to `/growth-solutions/brand-management` and delete the folder.

### 4.4 Pricing: `/pricing`

- Port it as its own page file in the style of `about/page.tsx`:
  1. `PageHero`. Slip "What will this cost me?" (Visitor, Phone, 12:30); record `Quote`, `Fixed price`, `Agreed first`.
  2. A **rate card** on the ink ground. Reuse the `.rules__board` look (a blue board on ink). Each plan is a row:
     - name in Chubbo
     - price in Switzer, never in mono (no ₹ glyph)
     - what's included as mono tags (reuse `.mod__inside` styling)
     - one `Button` per row
  3. A `Faq` with the pricing questions from the legacy page.
- Copy every number from the legacy file exactly. If the legacy file has no number, don't create one.

### 4.5 Process: `/process`

The homepage already has the process section (`/#process`). Delete the page and add a permanent redirect from `/process` to `/#process`.

### 4.6 Legal: `/legal-notice`, `/privacy-policy`, `/terms`

One shared **prose** layout:

- `PageHero` with `ctas: []`, so no buttons. An empty array renders no buttons; leaving `ctas` out falls back to "Book a call".
  - slip: "Can I read the small print?" (Visitor, Website)
  - record: `Document`, `Updated`, the date from the legacy file
- One light section `<section class="prose wrap" data-tone="front" data-where="...">`, placed in columns 1 to 8 of the grid, with a max width of 68ch.
- Add `.prose` styles to `pages.css`:
  - h2 in Chubbo at `--t-l`, with a margin above of `var(--s-gap)`
  - p and li in Switzer at `--t-body`, colour `--c-ink`
  - links get the `.link` style
  - lists get a pink-free tick: copy `.chapter__modules li::before` but in `--c-back`
- **Copy the legal text across word for word.** Only remove em and en dashes and fix sentence case in headings. Don't rewrite legal meaning.

### 4.7 `/calc` (Medbase calculator) and `/pitchdecks`

**Leave both in legacy and don't touch them.** List them in your final message as "needs a decision from the owner".

### 4.8 Cleanup at the end

- Search for `href="/blog"`, `/management-solutions/education` and `/process` and fix any remaining links.
- `app/sitemap.ts` builds from `config/navigation.ts`. Update that config so the sitemap matches the routes that exist.
- If `app/(legacy)` now only holds `calc`, `pitchdecks`, `layout.tsx` and `template.tsx`, leave the layout files in place.

---

## 5. Writing a day: the part that decides the quality

The day is what makes these pages feel considered rather than generic. Hold it to this standard:

- **One customer, one story, in time order.** Never a list of features dressed up as moments.
- `title`: what happens, in 4 to 10 words, in the present tense, with the human doing the action. "She books from your website." is good. "Online booking functionality" is not.
- `heard.text`: the real message, as the system would actually send it. Specific and short, with a real time or number: "Your table for four is held until 8:45 pm. Reply 1 if you're running late."
- `record.row`: three cells that look like a ledger line, for example `KOT 318` · `Table 6` · `In kitchen`. Short, consistent and in capitals once rendered (CSS uppercases them).
- The last moment shows what happens **later**, when nobody had to remember: the recall, the reorder, the "your usual table".
- Names: use "she" or "he", or one role ("the guest", "the patient"). Don't use a named customer who could be mistaken for a real client. The doctor's name "Dr. Kulkarni" is reserved for the clinic page.

---

## 6. Check every page: build, then look

Port 4400 on this machine is used by another project. **Use port 4410.**

1. Build:
   ```bash
   npm run build
   ```
   It must finish with no errors. Ignore old `.next/types` noise by deleting `.next/types` first.
2. Start the server in the background:
   ```bash
   npx next start -p 4410
   ```
3. Take screenshots:
   ```bash
   node scripts/shoot-pages.mjs .shots-pages management-solutions/food-hospitality website-solutions/premium-static-websites
   ```
   It prints height, overflow and errors for desktop and for a 390 px phone, and saves frames all the way down each page.
4. **Open and look at every frame.** Check:
   - the header is readable on every ground (if it isn't, a section is missing `data-tone`)
   - no text runs into the countertop strip
   - the slip and record line up in the hero
   - nothing is cut off at 390 px
   - the day clock changes as you go down the page (desktop)
   - pink never sits on the light ground
   - no em dashes in the copy
5. Compare against the reference frames: open `/management-solutions/health` side by side with your page. Rhythm, spacing and type sizes should match. **If your page looks busier, remove something.**
6. Fix the problems, then shoot again.

---

## 7. Don't

- Don't add packages, fonts, colours, icons (no `@tabler/icons-react` on the new pages) or new layout families.
- Don't edit `site.css` tokens, `engine/`, `motion/`, `Header.tsx` or `Shutter.tsx`.
- Don't use Tailwind classes in `app/(site)`. Plain CSS in `pages.css` only, named with BEM (`block__element`).
- Don't fake screenshots out of divs. Use the real images in `public/portfolio` and `public/dashboard`.
- Don't commit, push or deploy.

## 8. Your final message to the owner

- The routes you ported, redirected or deleted.
- Anything you couldn't verify, and the facts you weren't sure about (flag them; don't guess).
- `/calc` and `/pitchdecks`, which still need the owner's decision.
- How to run the site: `npm run build && npx next start -p 4410`.
