# Foodbase — Brand & Logo Guidelines

A compact usage guide for the **Foodbase** visual identity (**Service Reveal — Sculpted Crimson**).

---

## 1. The logo

- **Idea:** A serving cloche lifted open at `-20°` over a sculpted platter base — fresh food served, live and ready, anchored in one reliable place.
- **Craft:** Medium-to-dark crimson gradient lighting (joined finial collar with radially lit knob, smooth diagonal dome gradient, satin upper-left sheen arc, dark rim flange, and sculpted platter base with flush lit lip — no pedestal foot) paired with **IBM Plex Sans Bold** (true outlined vector paths — no font install required).
- **Available versions:**
  - **Primary horizontal** (`digital/foodbase-horizontal-color.svg` / `-dark.svg` / `-flat.svg` / `-black.svg` / `-white.svg`)
  - **Stacked** (`digital/foodbase-stacked-color.svg` / `-dark.svg`)
  - **Symbol only** (`digital/foodbase-symbol-color.svg` / `-flat.svg` / `-small.svg` / `-black.svg` / `-white.svg` / `-mono-dc2626.svg` / `-mono-7f1d1d.svg`)
  - **Wordmark only** (`digital/foodbase-wordmark-color.svg` / `-black.svg` / `-white.svg`)
  - **App-icon tiles** (`digital/foodbase-symbol-on-tile.svg` crimson gradient + white mark; `digital/foodbase-symbol-on-light-tile.svg` `#FEF2F2` blush tile + full-colour gradient mark)
  - **Web / PWA icons** (`web/favicon.ico`, `favicon-16/32/48.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `maskable-512.png`, `site.webmanifest`, `head-snippet.html`)
- **Which file to use:**
  - **Apps, web, dashboards, KDS headers:** `digital/*-color.svg` (or `*-dark.svg` on dark UI)
  - **Thermal receipts, stamps, embroidery, vinyl, single-ink print:** `digital/*-flat.svg`, `*-black.svg`, or `*-mono-dc2626.svg`
  - **Browser tabs / tiny UI icons (16–24 px):** `digital/foodbase-symbol-small.svg` or `web/favicon.ico`
  - **Dark backgrounds (white-only):** `digital/*-white.svg` (knob and platter slightly thinned to counter white-on-dark irradiation)

---

## 2. Clear space

Keep a minimum clear zone of **1 × `h`** around every side of the logo, where **`h` = the height of the platter base** (~`32` units on the `256` symbol canvas, or roughly half the cap height of `Foodbase` in horizontal lockups). No text, UI controls, borders, or photos should enter this zone.

---

## 3. Minimum size

| Version | Screen | Print |
|---|---|---|
| Horizontal lockup | `120 px` wide | `30 mm` wide |
| Stacked lockup | `96 px` wide | `24 mm` wide |
| Symbol (gradient) | `32 px` | `10 mm` |
| Symbol (small-size cut) | `16 px` (`-small.svg` / `favicon.ico`) | `6 mm` |

---

## 4. Colour palette

Disciplined 6-stop crimson gradient ramp anchored on brand red **`#DC2626`**, paired with crisp charcoal and soft blush neutrals. *(CMYK and Pantone values are close approximations — confirm with a physical swatch book before offset print runs.)*

| Name | HEX | RGB | CMYK (approx.) | Pantone (approx.) | Role |
|---|---|---|---|---|---|
| **Highlight Coral-Red** | `#EF4444` | `239, 68, 68` | `0, 86, 72, 0` | `1788 C` | Gradient highlight stop, rim sheen |
| **Foodbase Red (Primary)** | `#DC2626` | `220, 38, 38` | `0, 95, 88, 6` | `1797 C` | Primary flat brand colour, CTAs |
| **Crimson Mid** | `#B91C1C` | `185, 28, 28` | `12, 98, 95, 16` | `187 C` | Mid gradient stop, app-icon tile |
| **Deep Crimson** | `#991B1B` | `153, 27, 27` | `20, 98, 92, 28` | `188 C` | Shaded dome side, hover states |
| **Dark Garnet** | `#7F1D1D` | `127, 29, 29` | `25, 96, 86, 42` | `7622 C` | Deep base gradient, dome rim flange |
| **Espresso Shadow** | `#450A0A` | `69, 10, 10` | `35, 92, 82, 72` | `4975 C` | Platter underside & flange shadow |
| **Charcoal Ink** | `#18181B` | `24, 24, 27` | `75, 68, 62, 84` | `Black 6 C` | Wordmark, headings, dark tiles |
| **Blush Tint** | `#FEF2F2` | `254, 242, 242` | `0, 6, 4, 0` | — | Soft light tile & subtle accents |
| **White** | `#FFFFFF` | `255, 255, 255` | `0, 0, 0, 0` | — | Reversed marks & page grounds |

**Approved logo / background pairs:**
- Full-colour gradient on `#FFFFFF`, `#FEF2F2`, or `#18181B` (use `*-dark.svg` lockups on `#18181B`)
- White reversed on `#B91C1C` / `#DC2626` / `#18181B`
- Flat `#DC2626` or `#000000` on `#FFFFFF` and kraft delivery bags
- Over photography, place a white or black version on a calm area, or use the app-icon tile container

---

## 5. Typography

- **Primary / Logo typeface:** **IBM Plex Sans** — Bold (`700`) for wordmark & headings; Regular (`400`), Medium (`500`), SemiBold (`600`) for UI and body copy.
- **Numbers / Kitchen tickets / Receipts (optional companion):** **IBM Plex Mono** (`400` / `500` / `600`) for aligned order IDs, timestamps, and receipt totals.
- **Web fallback:** `system-ui, -apple-system, "Segoe UI", sans-serif`
- **Licence:** Both IBM Plex Sans and IBM Plex Mono are released under the **SIL Open Font License 1.1** (free for commercial use, web embedding, and logo outlining). All delivered lockup SVGs already contain **outlined paths** — never recreate the logo lockup with live text.

---

## 6. Do's & don'ts

- **Do** use the flat or one-colour files for thermal printers, embroidery, and laser cutting.
- **Do** use the small-size cut (`foodbase-symbol-small.svg` / `favicon.ico`) below `24 px`.
- **Don't** stretch, squash, or rotate the mark (keep the deliberate `-20°` lift angle unchanged).
- **Don't** swap the gradients for rainbow, glossy plastic, or drop-shadow filters.
- **Don't** re-colour the wordmark outside the approved `#18181B`, `#DC2626`, `#000000`, or `#FFFFFF` options.
- **Don't** rearrange or rescale the symbol relative to `Foodbase` inside locked files.
- **Don't** re-type `Foodbase` to mimic a lockup.

---

## 7. Notes & clearance

- All vector artwork is pure SVG (`role="img"`, `<title>`, `gradientUnits="userSpaceOnUse"`, zero `<text>`, zero `<filter>`, zero embedded rasters).
- Formal trademark clearance (trademark databases and reverse-image search) is recommended prior to public launch.
