# SeasonsJob Website — Design

`BRAND.md` is the source of truth for colors, typography, voice, imagery and motion. This file only maps it to the website code. If they disagree, follow `BRAND.md`.

## Tokens

All brand tokens live in `src/styles/global.css` (`@theme`). Use the Tailwind utilities they generate; do not add raw hex values in components.

- **Brand**: `brand-50` → `brand-900` (exact values from `BRAND.md`). `brand-500` is `#078660`.
- **Neutrals**: the Tailwind `neutral-*` scale is remapped to the warm-stone brand neutrals, so `neutral-200` is `border`, `neutral-300` is `border-strong`, `neutral-500` is `ink-muted`, `neutral-600` is `ink-secondary`. Named aliases: `ink`, `surface`, `surface-warm`, `action`, `action-hover`.
- **Products**: `lavoro`, `procuro`, `scorte`, `comande`, each with `-tint`, `-on-tint` and `-night`.
- **Semantic**: `success`, `warning`, `danger`, `info`. Never use brand or product colors for status.
- **Dark**: `night`, `night-surface`, `night-raised`, `night-border`, `night-ink-secondary`. `brand-400` is `night-brand`.
- **Shadows**: `shadow-2xs`/`xs`/`sm` give the small control shadow; `shadow-md` and up give the panel shadow. There are no heavier shadows.

`text-neutral-500` is the lightest color for readable text on light backgrounds. `text-neutral-400` is for icons, borders and disabled states only.

## Typography

- Fraunces 600 (`font-display`) is applied by the base styles to `h1` and `h2` only. Do not use it for `h3`, product names in cards, nav or lockups, labels or product UI. The one exception is the product page hero, `SeasonsJob <em>Name</em>`, where the name is the page headline.
- Heading weights are heavier than BRAND.md (Fraunces 400, sans 600) on purpose: the owner asked for bolder titles.
- Source Sans 3 for everything else. `h3`/`h4` are sans bold (700).
- The page hero `h1` may wrap one phrase in `<em>`; the base style makes it italic `brand-700`. On a dark hero add `class="text-brand-300"`. No other heading uses `<em>`.
- `.eyebrow`: sentence case, sans regular, `ink-muted`, with a 6px `brand-500` square dot (`brand-400` on dark).
- `.micro-label`: the only uppercase text. Use it for tiny metadata (card meta, captions, logo-strip caption), never for headings or buttons.

## Layout

- Sections: `max-w-6xl`, `px-4 sm:px-6`, `py-20 lg:py-24`, separated by `border-b border-neutral-200`, alternating white and `neutral-50`. Page heroes use `.page-hero` (`surface-warm`).
- At most one dark (`night`) section per page. On most pages this is the closing `ContactCta`; on `/contatti/` it is the form hero.
- Prefer asymmetric layouts and product fragments (`SolutionsTabs`) over centered heading plus three cards.

## Color use

- Primary buttons: `Button` with `variant="primary"` (`bg-action`). Never emerald or a product color.
- Links: `text-brand-700 hover:underline` on light, `text-brand-400` on dark.
- Product accents only mark product identity: icon tiles (`bg-(--tint) text-(--accent)` with `style="--accent:var(--color-<slug>);--tint:var(--color-<slug>-tint)"`), chips, the product name in a mock header, the active state in a mock. Never on buttons, section fills or body text.
- Product mocks in `SolutionsTabs` follow the product-app rules: light headers, `bg-action` primary actions, semantic tokens for status.

## Depth and shape

Order of preference: whitespace, surface change, border, shadow. No glows, glassmorphism, blur, starfields, dot grids or gradients between brand colors. Radius: `rounded-lg` controls, `rounded-xl` inner panels, `rounded-2xl` cards and showcases.

## Motion

- `data-reveal` (scroll) and `data-page-enter` (above the fold) animations are 500ms ease-out; the hero title can use up to 700ms. UI feedback is 150–200ms.
- Do not animate decoration. Loops are allowed only when they explain a flow (the `WhySeasonsJob` demos) or for the client marquee, and they must stop under `prefers-reduced-motion`.
- All content must be readable with no JavaScript and with reduced motion.

## Components

Use Astro components by default and Vue only for real interaction. Use Lucide icons through `Icon`. Compose marketing sections for their content instead of forcing a shared card.
