---
version: 'beta-2'
name: SeasonsJob Brand
description: Brand style for SeasonsJob and its product family (Lavoro, Procuro, Comande, Scorte), software for hotels and restaurants. Applies to websites, product apps, decks, documents and social. Technology-agnostic.
status: draft. Items marked OPEN are still being decided; use the value given until they are resolved.

colors:
  # Core
  brand: '#078660'          # SeasonsJob emerald, master brand
  action: '#333333'         # primary buttons and primary actions
  action-hover: '#1F1F1F'
  ink: '#171717'            # body text, headings
  ink-secondary: '#5C5B58'  # secondary copy (6.8:1 on white)
  ink-muted: '#706F6C'      # tertiary copy, captions (5.0:1 on white, 4.7:1 on surface)
  background: '#FFFFFF'
  surface: '#F8F7F4'        # warm stone: alternate section / panel background
  surface-warm: '#FDFCF9'   # hero and editorial backgrounds (website)
  border: '#E4E3E0'
  border-strong: '#D5D4D1'
  disabled: '#A3A29F'       # disabled text and icons only, never readable copy
  focus-ring: '#078660'

  # Brand scale (same hue as brand, tints and shades only)
  brand-50: '#E7FBF1'
  brand-100: '#D1F5E3'
  brand-200: '#A9E8CB'
  brand-300: '#7CD2AD'
  brand-400: '#46B68B'
  brand-500: '#078660'
  brand-600: '#056F4F'
  brand-700: '#04583E'
  brand-800: '#08402D'
  brand-900: '#0A2B1E'

  # Product accents (same lightness and chroma, different hue)
  lavoro: '#096849'         # deliberately close to brand: flagship product
  procuro: '#8062AF'
  scorte: '#A26A07'
  comande: '#B35537'        # terracotta

  # Product accent tints: [tint background, text on tint, accent on dark]
  lavoro-set: ['#E8F8F0', '#005C40', '#77CCA6']
  procuro-set: ['#F5F1FF', '#554076', '#C2A9EE']
  scorte-set: ['#FCF2E5', '#6A4400', '#DFAD6D']
  comande-set: ['#FFF0EB', '#763927', '#EFA189']

  # Semantic (never use brand or product colors for these)
  success: '#38853E'
  warning: '#D0901E'
  danger: '#C53732'
  info: '#3275B4'

  # Dark (website accent section now; app dark theme planned)
  night: '#0E1310'          # page background
  night-surface: '#131A17'  # section / panel
  night-raised: '#1C2420'   # cards
  night-border: '#28302C'
  night-ink: '#F5F5F4'
  night-ink-secondary: '#A3A3A3'
  night-brand: '#46B68B'    # brand-400, accents on dark

typography:
  display:
    fontFamily: 'Fraunces'
    fontWeight: 600
    opticalSize: auto       # let the font use its display optical size at large sizes
    softness: 0             # default axis values; no wonky or soft variants
    use: marketing headlines and brand moments only
  text:
    fontFamily: 'Source Sans 3'
    fontWeight: 400
  ui:
    fontFamily: 'Source Sans 3'
    fontWeight: 500
  mono:
    fontFamily: 'Source Code Pro'
    use: codes, SKUs, quantities in tables when alignment matters

scale:                      # rem, 1rem = 16px
  display-xl: 3.5           # hero
  display-l: 2.75
  display-m: 2.125
  heading-l: 1.5
  heading-m: 1.25
  body-l: 1.125
  body: 1.0625              # marketing body
  body-app: 0.9375          # dense product UI
  small: 0.875
  micro: 0.75

radius:
  sm: '0.375rem'            # chips, tags inside dense UI
  md: '0.625rem'            # buttons, inputs, small controls
  lg: '0.875rem'            # inner panels
  xl: '1rem'                # cards, showcase containers, imagery
  full: '9999px'            # badges, status pills, avatars

spacing-base: '4px'         # every spacing value is a multiple of 4px
---

# SeasonsJob Brand

## How to use this file

This file defines how SeasonsJob looks and sounds everywhere: website, product apps, decks, documents, social. It does not prescribe frameworks or libraries. Translate the tokens above into whatever the project uses, keeping the exact values.

Rules marked MUST and NEVER are hard rules. Everything else is guidance; follow it unless the task clearly needs otherwise, and say when you deviate.

## 1. Brand essence

SeasonsJob makes practical software for hotels and restaurants, one product per department, all connected. It is built by people who know how a dining room, kitchen, cellar and staff office actually work.

The brand should feel: reliable, approachable, calm, clear, modern, quietly capable.

It should not feel like: a generic SaaS template, a luxury hotel brochure, a developer tool, or an AI startup.

## 2. Voice

Write in the language of the people using the product: maîtres, chefs, sommeliers, managers, owners.

- Short, concrete sentences. One idea per sentence.
- Name real things: coperti, comande, turni, fornitori, giacenza, HACCP, CCNL.
- Lead with the outcome for the structure, not the feature.
- Confident, never boastful. No superlatives ("il migliore", "rivoluzionario").
- No tech jargon in marketing copy (no "AI-powered platform", "seamless", "next-gen"). Mention AI only when it does something specific ("ordini ai fornitori con la voce").
- Use "tu" with the reader on the website and in apps.
- Sentence case for headings, buttons and labels. Never Title Case, never ALL CAPS except micro-labels (see Typography).

Examples:

- Good: "Un tocco, niente menu." / "Pratici, zero formazione." / "Dove si usano oggi."
- Bad: "La piattaforma AI all-in-one che rivoluziona l'hospitality."

Product UI copy: verbs on buttons ("Conferma ordine", "Inizia turno"), plain error messages that say what to do next, no exclamation marks.

## 3. Color

### Roles

- **Emerald (`brand`)** is identity: logo, links, focus ring, selected states, small accents, the emphasis in display headings. MUST be used sparingly.
- **Off-black (`action`)** is for primary buttons and primary actions. Primary buttons MUST NEVER be emerald or a product color.
- **Neutrals** carry most of every surface. The canvas is white or near-white.
- **Product accents** identify a product. See 3.2.
- **Semantic colors** communicate status. Brand and product colors MUST NEVER be used to mean success, warning or error.

### 3.1 Proportion

On any screen or page, roughly: 90% neutrals, under 10% ink and off-black, a few percent emerald or product accent. If a design feels "branded" because a large area is green, it is wrong.

NEVER:
- fill large sections or backgrounds with emerald or a product color
- introduce new accent colors outside this file
- use gradients between brand colors

### 3.2 Product family

| Product | Department | Accent |
|---|---|---|
| SeasonsJob | Master brand | `#078660` |
| Lavoro | Staff, hiring, shifts | `#096849` |
| Procuro | Purchasing, suppliers | `#8062AF` |
| Scorte | Stock, cellar | `#A26A07` |
| Comande | Dining room, orders | `#B35537` |

All accents share the same lightness and chroma; only the hue changes. Any future product accent MUST follow the same rule (OKLCH lightness about 0.55, chroma about 0.12) and pass 4.5:1 on white.

Where a product accent appears:
- product logo mark and app icon
- one small identity marker inside the product (product name in the header, a small mark, the active nav indicator)
- product tags and chips on the website and in decks, using the `-set` tint values

Where it NEVER appears:
- primary buttons
- large backgrounds or section fills
- text body or headings (except the product name itself)

Inside a product app, the product accent replaces emerald for identity elements. Emerald stays for links and focus only if the product has no accent-specific equivalent.

Lavoro is intentionally close to the master emerald as the flagship product. Distinguish it through its logo mark and name, not color.

### 3.3 Contrast

Text MUST meet WCAG AA: 4.5:1 for body text, 3:1 for text 24px and up. Use `ink-muted` (`#706F6C`) as the lightest text color on white and `surface`. Lighter grays are for borders and disabled states only.

### 3.4 Dark

On the website, at most one dark section per page, used for contrast (for example the closing call to action). Dark sections use `night` colors, raised cards with `night-border`, and `night-brand` for accents.

A full app dark theme is planned. When built, it uses the `night` tokens, product accents from the third value of each `-set`, and the same proportion rules. Do not invert light designs automatically.

## 4. Typography

Two tiers.

### 4.1 Expressive tier (marketing)

Website headlines, deck title slides, social graphics, document covers.

- Display serif (`display`, Fraunces) for h1 and h2 only. Semibold weight (600), never heavier. Line-height 1.1 to 1.15, slight negative tracking (about -0.02em at display sizes), balanced line wrapping. Keep the font's default softness and wonk settings; do not use its soft or wonky variants.
- **Emphasis:** only the hero headline of a page has an emphasized phrase, set in italic, same weight as the headline, in `brand-700` (light) or `brand-300` (dark). Section headings MUST NOT use italic emphasis.
- **Supporting emerald (OPEN):** sections carry a little emerald through other elements instead of italic headings. Until decided: eyebrow dots, links, and icons in feature lists.
- Smaller headings (h3, h4) in Source Sans 3 bold (700).
- Body text in Source Sans 3 at `body` size, line-height 1.6, measure 60 to 70 characters.

### 4.2 Functional tier (product)

Apps, dashboards, forms, tables, emails, documentation.

- Source Sans 3 only. The serif MUST NOT appear in product UI, except optionally on onboarding screens, empty states and the product wordmark.
- Body `body-app` size, line-height 1.45 to 1.5.
- Headings in Source Sans 3 semibold (600).
- Numbers in tables use tabular figures.

### 4.3 Micro-labels

Uppercase, `micro` size, letter-spacing about 0.08em, `ink-muted`. Only for tiny metadata (card meta, table group headers, logo-strip captions). Never for headings or buttons.

### 4.4 Eyebrows

Optional label above a section heading, only when it adds context the heading does not give. 1 to 3 words, sentence case, Source Sans 3 regular, `body-l` size, `ink-muted`, preceded by a 6px square dot with 2px radius in `brand` (`night-brand` on dark). No pill, border or background.

## 5. Layout and space

- Spacing on a 4px grid.
- Generous whitespace on marketing surfaces; denser, still calm, in apps.
- Website sections: content width about 1150px, vertical padding 80 to 96px on desktop, alternating `background` and `surface`, separated by 1px `border` lines.
- Prefer asymmetric compositions (split layouts, tabbed product previews, product fragments next to copy) over centered heading plus three equal cards.
- Not every block is a card. Use cards only for things the user can act on or compare.
- Design mobile layouts on purpose, not as a squeezed desktop.

## 6. Shape and depth

- Radius scale in the frontmatter. Moderately soft; never fully rounded containers.
- Depth order of preference: whitespace, surface change, border, shadow.
- Light shadows only, and only when something is layered: `0 1px 2px rgba(0,0,0,0.04)` for small controls, `0 8px 30px rgba(0,0,0,0.04)` for panels. Dark cards may use a stronger shadow and a 2px lift on hover.
- NEVER: glassmorphism, heavy drop shadows, neon glows.

## 7. Buttons and interactive states

All buttons: `md` radius, Source Sans 3 medium, icon and label separated by 8px, visible focus ring (2px `focus-ring`, 2px offset).

| Variant | Background | Text | Border | Hover |
|---|---|---|---|---|
| Primary | `action` | white | none | `action-hover` |
| Secondary | white | `ink` | `border-strong` | `surface` background, darker border |
| Ghost | transparent | `ink` | none | `surface` background |
| Inverted (dark only) | white | `ink` | none | `#F5F5F4` |
| Inverted secondary (dark only) | white at 10% | white | white at 20% | white at 20% |
| Destructive | `danger` | white | none | darker `danger` |

Sizes: 44px min height (default), 48px (hero, closing call to action). Touch targets in apps MUST be at least 44px.

Links: `brand-700` on light, `night-brand` on dark, underline on hover.

## 8. Iconography

- Outline icons, 1.5px stroke at 24px (scale proportionally), rounded caps and joins.
- One icon set across all products and surfaces.
- Icons in `ink` or `ink-secondary`; in `brand` or a product accent only when they mark identity or selection.
- Icons support labels; they do not replace them, except for universally known actions (close, search, back).

## 9. Imagery

Priority order:

1. **Product fragments.** Cropped, scaled-up pieces of real product UI (a kitchen order, a bottle card, a shift) with realistic Italian data. Show one task, not a full dashboard. Place on `surface` or a product `-set` tint, `xl` radius, light shadow at most. NEVER lorem ipsum or fake metrics.
2. **Photography of real work.** Dining room, kitchen, cellar, storeroom, staff at work, hands on tablets. Real client structures where possible. Natural light, warm and slightly desaturated grade, consistent across the set. People busy, not posing.
3. **Places.** Exteriors and rooms of client structures, only in case studies, as context.

NEVER:
- stock photos of business people, handshakes, laptops on desks
- AI-generated photography presented as real
- illustrations of people, 3D mascots, abstract tech backgrounds (starfields, particle fields, circuit patterns)

Simple diagrams are allowed to explain how the products connect, using product accent dots and neutral lines.

## 10. Motion

- Motion explains or confirms. It never decorates.
- Durations: 150 to 200ms for UI feedback, 300 to 500ms for entrances, up to 700ms for a single hero entrance. Ease-out for entrances, ease-in-out for movement.
- On the website, animate section headers and product fragments gently on scroll; do not animate every section.
- In apps, animate state changes (item added, order sent, stock updated), not layout.
- MUST respect reduced-motion preferences. Content MUST be fully readable without animation or scripts.

## 11. Logo

- The SeasonsJob logo appears in `brand` on light backgrounds, white on `night` or on photos.
- Clear space on every side: at least the height of the logo mark.
- Minimum size: 24px mark height on screen, 8mm in print.
- Product lockup: SeasonsJob mark plus product name in Source Sans 3 semibold, product mark in its accent. The product name is never set in the display serif.
- NEVER: recolor the logo outside these options, stretch, add effects, place on busy photos without a scrim, or set it in a product accent other than its own.

## 12. Surfaces

| Surface | Serif | Emerald / accent | Dark | Imagery |
|---|---|---|---|---|
| Website | h1, h2 | Accents, links, hero emphasis, product chips | One section per page | Fragments, real work photos |
| Product app | No (onboarding and empty states optional) | Product accent for identity only | Planned theme | Fragments in empty states only |
| Decks | Titles | Accents, product chips | Optional cover or closing slide | Fragments, photos |
| Documents | Cover title | Small accents | No | Fragments when explaining |
| Social | Headline | Accent or product color as small mark | Allowed | Real work photos, fragments |

## 13. Hard rules summary

MUST:
- keep canvases light and neutral
- use off-black for primary buttons
- meet WCAG AA contrast
- use exact token values from this file
- use product accents only for product identity
- respect reduced motion

NEVER:
- emerald or product colors on primary buttons or large surfaces
- brand colors as status colors
- the display serif in product UI controls, tables or forms
- more than one emphasized phrase per page
- uppercase text outside micro-labels
- stock business photography, starfields, glows, glassmorphism, gradients between brand colors
- new colors or fonts not defined here

## Open decisions

To be resolved on the design board:

1. Supporting emerald on the website, beyond the hero emphasis: which of the board's "2b" options (A quiet markers, B tinted moments, C key-word underline). Until decided, use eyebrow dots, links and icons in feature lists only.

Decided: Fraunces display, italic emphasis in the hero only, terracotta for Comande, warm stone neutrals, imagery direction, two typography tiers.
