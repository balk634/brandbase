# MedBase Health OS: logo usage guide

## The idea
**Patient at the Centre.** A medical cross whose four arms stand for the clinic's four counters (front desk,
doctor, pharmacy and billing), with the patient held at the centre. The idea is one clinic and one system,
with everyone able to see where the patient is.

## Logo versions
| Version | File | Use for |
|---|---|---|
| Horizontal | `svg/medbase-horizontal-color.svg` | Default: website header, documents, invoices, email |
| Horizontal, compact | `svg/medbase-horizontal-compact-color.svg` | Tight spaces where "Health OS" is already clear |
| Stacked | `svg/medbase-stacked-color.svg` | Signboards, badges, square layouts, splash screens |
| Symbol | `svg/medbase-symbol-color.svg` | App icon, avatars, watermark, 24 px and larger |
| Small cut | `svg/medbase-symbol-small-color.svg` | 20–32 px (larger gap, smaller centre dot) |
| Favicon cut | `svg/medbase-favicon-16.svg` | 16 px browser tabs only (pixel-fitted to a 16-unit grid) |

Every version comes in `-color`, `-ink`, `-teal`, `-black`, `-white` and `-on-dark` (lockups) colourways.
The wordmark is set in **IBM Plex Sans** (SemiBold for "MedBase", Regular for "Health OS", Medium with wide
letter spacing for "HEALTH OS" in the stacked version). All lettering is converted to outlines, so the files
need no fonts installed. IBM Plex is licensed under the SIL Open Font License, which allows logo use.

## Colour
| Name | HEX | RGB | CMYK (approx.) | Use |
|---|---|---|---|---|
| **MedBase Teal** | `#069494` | 6 148 148 | 96 0 0 42 | Symbol, "Health OS", large accents |
| **Deep Teal (ink)** | `#0B3B3C` | 11 59 59 | 81 0 0 77 | "MedBase" wordmark, headings, body text |
| Mist | `#E6F4F4` | 230 244 244 | 6 0 0 4 | Soft backgrounds, cards, UI surfaces |
| Text Teal | `#057F7F` | 5 127 127 | 96 0 0 50 | Teal text below 24 px (links, labels) |
| Light Teal | `#7FD6D3` | 127 214 211 | 41 0 1 16 | "Health OS" on dark backgrounds only |

**Contrast checks (WCAG):** Teal on white 3.7 : 1, which is fine for the logo and large text but too low
for small text, so use Text Teal (4.8 : 1) or Ink (12.3 : 1) for those. White on Teal 3.7 : 1 (fine for the
symbol and large text). Teal on near-black 5.7 : 1.
**Pantone:** no exact match is specified. Match `#069494` on press from a physical swatch book (start with
the teal family around Pantone 3282 C / 7716 C) and check a printed proof.
**Never use red for the cross.** A red cross on white is a protected emblem in India (under the Geneva
Conventions Act) and internationally.

## Clear space and minimum size
- **Clear space:** keep a margin at least the width of one arm of the cross (about a third of the symbol's
  height) on all sides of any version.
- **Minimum sizes (screen):** horizontal lockup 120 px wide; stacked 64 px wide; main symbol 24 px. Below
  24 px use the small cut; at 16 px use the favicon cut.
- **Minimum sizes (print):** horizontal lockup 30 mm wide; symbol 6 mm.

## Approved backgrounds
- White or Mist: full-colour version.
- MedBase Teal: all-white version (`-white`).
- Deep Teal or near-black: `-on-dark` lockups (teal symbol, white "MedBase", light-teal "Health OS"), or all white.
- Photos: all white on dark, calm areas of the image only; otherwise place the logo on a white or teal panel.

## Don't
- Don't recolour the cross red, or use colours outside the palette.
- Don't fill the white ring or move, resize or remove the centre dot. The dot is the patient.
- Don't stretch, rotate, outline, add shadows or put gradients on the logo.
- Don't retype the wordmark in another font or rearrange the lockups.
- Don't use the main symbol below 24 px; use the small and favicon cuts instead.
- Don't place teal on teal, or the full-colour logo on busy photos.

## Files in this kit
- `svg/`: master vector files (all versions and colourways). These are the files to send to printers and
  developers.
- `png/`: high-resolution transparent PNGs of the main versions.
- `web/`: `favicon.ico` (16/32/48), `favicon.svg`, PNG icons (16–512), `apple-touch-icon.png`,
  `maskable-512.png`, `site.webmanifest` and `head-snippet.html` (paste into the website `<head>`).
- `presentation.html` and `slides/`: presentation board with mockups (website, app icon, signboard, badge,
  business cards, browser tab).
- `work/`: the scripts that generate the geometry (`gen_symbol.py`, `build_kit.py`, `wordmark.py`), in case
  the symbol ever needs to be adjusted.

## Construction (for designers)
On a 256-unit canvas: the cross spans 16–240 with 80-unit arms and 20-unit outer corner radii. The white ring
is a circle of radius 46 cut from the centre, and the patient dot has radius 30 (leaving a 16-unit gap). The
small cut uses 88-unit arms, a radius-50 cut and a radius-26 dot. The favicon cut uses 96-unit arms (6 px at
16 px) with a square ring and dot snapped to whole pixels.

## Notes
- This guide doesn't replace a trademark search. Before you register or launch, have a professional check
  for similar marks in the medical and software classes.
- The lockups use font-outline paths, so they have more anchor points than a simple mark. That's expected, and
  they render fine everywhere.
