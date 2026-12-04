# CrestRelay brand guidelines

For the website, presentations, proposals, commercial reports and email.

## Name and descriptor

- **CrestRelay** — one word, capital **C** and capital **R**. Not "Crest Relay",
  "Crestrelay" or "CRESTRELAY". Lower case only inside web and email addresses.
- **Descriptor:** Enterprise Technology Commercialisation (British spelling).
- **Website:** <https://crestrelay.asia/>
- Add a legal suffix such as "Pte. Ltd." only once an entity of that exact name
  is registered.

## Logo

The selected mark is the **rising relay**: two parallel tracks that step up at
45°, the upper one running ahead of the lower.

| Idea | How the mark carries it |
| --- | --- |
| Connectivity between vendors and markets | Two lanes moving together |
| Relay | The upper lane is offset forward, as at a handover |
| Commercial progress, the crest | Both lanes rise to a higher level and hold it |
| Precision and structured execution | One band weight, one angle, square ends |
| Recognition at small sizes | Two solid shapes with an open gap; clear at 16 px |

The wordmark is set in Manrope, "Crest" in ExtraBold and "Relay" in Bold, and is
supplied as vector outlines. Never retype, redraw, stretch, rotate, outline or
add effects to the logo, and do not change the colour split.

### Concepts considered

Files are in [`concepts/`](concepts/).

| Concept | Assessment |
| --- | --- |
| 1. Relay crest: two offset chevrons | Simple, but reads as rooftops or a generic arrow |
| 2. CR monogram: faceted letters | Links to the name, but heavy; the counter of the R closes at small sizes and it can read as "GR" |
| **3. Rising relay (selected)** | Most distinctive of the three, clearest at favicon size, expresses movement and handover without literal imagery |

The mark was designed for CrestRelay but **has not been through a trademark
search**. Complete one before registering it or committing to large print runs.

## Colour

| Colour | Hex | RGB | Use |
| --- | --- | --- | --- |
| Midnight navy | `#0B192B` | 11, 25, 43 | Primary: logo, headings, dark backgrounds |
| Deep teal | `#0F766E` | 15, 118, 110 | Primary accent on light backgrounds; links |
| Bright teal | `#38BEB6` | 56, 190, 182 | Primary accent on dark backgrounds only |
| White | `#FFFFFF` | 255, 255, 255 | Logo on dark backgrounds |
| Navy | `#152B42` | 21, 43, 66 | Secondary dark panels |
| Ink | `#142332` | 20, 35, 50 | Body text |
| Muted ink | `#596B7C` | 89, 107, 124 | Secondary text on light |
| Mist | `#A9B8C7` | 169, 184, 199 | Secondary text on dark |
| Canvas | `#F6F8FA` | 246, 248, 250 | Light section backgrounds |

Bright teal on white has a contrast ratio of only 2.3:1, so use deep teal
(5.5:1) there. Bright teal on midnight is 7.8:1. Agree CMYK or Pantone
equivalents with the printer from a physical proof.

## Backgrounds

| Background | Version |
| --- | --- |
| White or canvas | Full colour, on light |
| Midnight or navy | Full colour, on dark |
| Single-colour print, engraving, light photography | Mono black |
| Dark photography or other strong colours | Mono white |

Do not place the on-light logo on dark backgrounds, or any version on a busy area
of an image.

## Spacing and minimum size

Keep clear space on all sides of at least **half the height of the symbol**.

| Version | Minimum on screen | Minimum in print |
| --- | --- | --- |
| Horizontal logo (symbol and name) | 120 px wide | 28 mm wide |
| Primary logo (with descriptor) | 280 px wide | 60 mm wide |
| Symbol alone | 16 px wide | 5 mm wide |

Below the primary logo's minimum, use the horizontal logo and set the descriptor
as separate text, as the website footer does.

## Typography

| Role | Typeface | Fallback |
| --- | --- | --- |
| Headings and body | Manrope | Arial, Helvetica |
| Small technical labels | IBM Plex Mono, upper case, tracked | Consolas, Courier New |
| Email | Arial | Helvetica, sans-serif |

Manrope and IBM Plex Mono are free under the SIL Open Font License.

## Email signature

Use the signature in [`email-signature/`](email-signature/INSTALL.md) as
supplied: name, role, short teal rule, logo at 160 px, descriptor, email and
website. No banners, quotations, unverified numbers, addresses or profiles.
Activate it only once the mailbox works.

## Assets

| Need | File |
| --- | --- |
| Primary logo with descriptor | `logo/crestrelay-logo-primary.svg` |
| Primary logo with descriptor, dark backgrounds | `logo/crestrelay-logo-primary-on-dark.svg` |
| Horizontal logo, light backgrounds | `logo/crestrelay-logo-on-light.svg` |
| Horizontal logo, dark backgrounds | `logo/crestrelay-logo-on-dark.svg` |
| Monochrome logo | `logo/crestrelay-logo-mono-black.svg`, `-mono-white.svg` |
| Symbol | `symbol/crestrelay-symbol.svg`, `-on-dark.svg`, `-mono-black.svg`, `-mono-white.svg` |
| Email signature logo (transparent, 320 px) | `png/crestrelay-logo-email.png` |
| Documents (transparent, 3000 px) | `png/crestrelay-logo-documents.png`, `-on-dark.png` |
| Slides and general use (transparent) | `png/crestrelay-logo-compact.png`, `png/crestrelay-symbol.png` |
| Favicons | `favicon/favicon.svg`, `favicon.ico`, `apple-touch-icon.png` |
| App icons | `favicon/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` |
| LinkedIn company profile | `social/crestrelay-linkedin-square.png` (1200 px), `-linkedin-avatar.png` (400 px) |
| Social sharing image (1200 × 630) | `social/crestrelay-social-share.png` |
| Editable sources | `source/wordmark.json`, `../scripts/generate-brand.mjs` |

To change an asset, edit `scripts/generate-brand.mjs` and run
`npm run generate:brand`. It also refreshes the copies the website serves from
`src/app/`, `public/brand/` and `src/components/brand/`. Page-specific social
images are rendered by the website from `src/lib/og-image.tsx`.
