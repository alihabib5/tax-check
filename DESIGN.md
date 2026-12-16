---
name: TaxCheck PK
description: Your real take-home, in plain English: an emerald, Apple-style grouped-card workspace with one Pakistan-flag green result card, mint for money you keep and coral for tax and loss.
colors:
  emerald: "#047857"
  emerald-ink: "#ffffff"
  flag-green-deep: "#04472b"
  flag-green-light: "#0a6b41"
  hero-muted: "#b3dcc4"
  mint: "#8df0b9"
  mint-ink: "#052e1a"
  good-wash: "#e0f5e8"
  coral-on-green: "#ff9d8e"
  coral-stat-on-green: "#ffb3a8"
  loss-text: "#cf3a2a"
  loss-wash: "#ffe9e6"
  gold: "#f6c344"
  gold-ink: "#3a2a00"
  ink: "#0d1a13"
  muted: "#5b6b62"
  ground: "#f1f5f2"
  track: "#e4ede7"
  hairline: "#dbe5df"
  paper: "#ffffff"
  caution-brown: "#8a4f00"
  caution-wash: "#fff2d6"
typography:
  display:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(3rem, 10vw, 6rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.045em"
    fontFeature: "tnum"
  large-title:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  title:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 800
    lineHeight: 1.5
    letterSpacing: "-0.025em"
  stat:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.5
    fontFeature: "tnum"
  body:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  segment-thumb: "9px"
  input: "12px"
  tile: "16px"
  card: "24px"
  pill: "9999px"
spacing:
  card-padding: "20px"
  card-padding-wide: "28px"
  hero-padding: "24px"
  gap: "20px"
  inputs-column: "372px"
  tap-target: "44px"
components:
  button-primary:
    backgroundColor: "{colors.emerald}"
    textColor: "{colors.emerald-ink}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 20px"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 16px"
  sample-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 14px"
  segment-track:
    backgroundColor: "{colors.track}"
    rounded: "{rounded.input}"
    padding: "2px"
  segment-selected:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.segment-thumb}"
    height: "40px"
  tab-lg:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "48px"
    padding: "0 14px"
  tab-lg-selected:
    backgroundColor: "{colors.emerald}"
    textColor: "{colors.emerald-ink}"
  tab-bar-item-selected:
    textColor: "{colors.emerald}"
    height: "56px"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "20px"
  hero-card:
    backgroundColor: "{colors.flag-green-deep}"
    textColor: "{colors.emerald-ink}"
    rounded: "{rounded.card}"
    padding: "24px"
  stat-tile:
    backgroundColor: "rgb(255 255 255 / 0.13)"
    textColor: "{colors.emerald-ink}"
    rounded: "{rounded.tile}"
    padding: "14px 16px"
  input-field:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    height: "56px"
  logo-tile:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.gold-ink}"
    rounded: "14px"
    size: "40px"
---

# Design System: TaxCheck PK

## Overview

**Creative North Star: "The Green Ledger on Glass"**

An emerald money app that follows Apple's interface habits, with a Pakistani note: the user chose emerald, a Pakistani theme and the Apple design guidelines. Grouped white cards sit on a soft green-tinted ground, a large bold title opens the page, segmented controls use a white thumb sliding on a grey-green track, and on phones a translucent blurred tab bar is pinned to the bottom. The one large surface of colour is the Hero result card, a deep Pakistan-flag green gradient with a faint crescent watermark.

Colour carries meaning. Emerald is the brand: primary pills and the selected tab. Mint appears only where the money is yours to keep. Coral appears only for tax and money lost. Gold is spent once, on the crescent logo tile. Everything else is ink, green-tinted ground and white. The build is code-led: system fonts, line icons from lucide-react, no raster assets, one light theme.

**Key Characteristics:**
- Emerald (#047857) is the brand; the Hero is a flag-green gradient (#04472b to #0a6b41).
- Mint means kept; coral means tax or lost; gold is only the logo tile.
- 800-weight tabular display numerals at -0.045em.
- White grouped cards, 24px radius, 1px hairline, no card shadows.
- Apple traits: large title, segmented controls, blurred bottom tab bar on phones, spring easing, 44px-plus targets, system SF/Segoe stack.
- Single light theme.

## Colors

A green-tinted ground and white cards, one deep green block, and three functional accents that each mean one thing.

### Primary
- **Emerald** (#047857): brand. Primary pill ("Try Sample Profile"), selected tab (filled pill on lg, icon and label on the phone bar), slider thumb, focus ring and caret, links, small brand icons, the `marked` kept figure on light cards.
- **Flag Green** (#04472b to #0a6b41, 150deg): the Hero result card only. **Hero Mist** (#b3dcc4) is secondary text on it.

### Secondary
- **Kept Mint** (#8df0b9): money you keep only: the Hero donut "you keep" arc and legend dot, "kept" stat values and the deductions-saved line. Its wash (#e0f5e8) backs savings and no-trap panels on light surfaces. Mint Ink (#052e1a) is its text pair.
- **Coral** : tax and loss. On the green Hero it lightens to #ff9d8e (tax arc, legend dot) and #ffb3a8 (lost-money stat values). On light surfaces use Loss Red (#cf3a2a) with Loss Wash (#ffe9e6).
- **Crescent Gold** (#f6c344, ink #3a2a00): the crescent logo tile in the header only.

### Neutral
- **Ink** (#0d1a13): text, input focus border.
- **Muted** (#5b6b62): labels, hints, unselected tab and segment text.
- **Ground** (#f1f5f2): page background and input wells.
- **Track** (#e4ede7): segmented-control track and hover fill on white pills.
- **Hairline** (#dbe5df): card borders, chip outlines, scrollbar thumb.
- **Paper** (#ffffff): cards, segment thumb, secondary pill, unselected lg tabs.
- **Caution Brown** (#8a4f00) on **Caution Wash** (#fff2d6): the shared-scenario notice only.

### Named Rules
**The One Brand Green Rule.** Emerald is the only brand hue; flag green is its deep, one-surface form for the Hero. No second brand colour.

**The Mint Means Kept Rule.** Mint marks money you keep and nothing else; never a button, chip or decoration.

**The Coral Means Lost Rule.** Coral and Loss Red mark tax and money lost only.

**The One Gold Rule.** Gold appears once, as the logo tile.

## Typography

**Display Font:** system sans stack (ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial)
**Body Font:** same stack
**Label/Mono Font:** same stack; tabular numerals via `num` and `display`.

**Character:** one stack, no pairing, so it renders as SF on Apple devices and Segoe UI on Windows. Character comes from weight: heavy 800 numerals against 400-600 sentences.

### Hierarchy
- **Display** (800, clamp(3rem, 10vw, 6rem) on the Hero, 2.5-3.75rem Non-Filer total, 3rem Summary, line-height 1, -0.045em, tabular): the result figure, one per card.
- **Large title** (800, 26px phone, 30px from sm, tight): the "TaxCheck PK" header, with a 12px muted tagline.
- **Title** (800, 1.125rem, -0.025em): card titles.
- **Stat** (800, 1.25rem, tabular): Hero stat values; donut centre percentage 800 at 1.875rem.
- **Body** (400, 1rem, 1.5): sentences; Hero tax sentence 1.125rem at 500.
- **Label** (600, 0.875rem; hints and stat labels 0.75rem): field labels, buttons, segments. Tab bar labels 11px at 500; lg tabs 13px at 700. Input values are 700 at 1.25rem.

### Named Rules
**The Heavy Figure Rule.** Result figures use `display` (800, -0.045em, tabular); money is never light and never jitters.

## Layout

Centred shell, max width 1180px, 16px side padding (32px from lg), bottom padding 112px on phones to clear the tab bar. Top to bottom: header; full-width Hero (24px padding, 32px from sm) with figure left, SVG donut right (128px, 160px from sm), legend, then up to three stat tiles (one column on phones, three from sm); below, from lg, a two-column grid: a sticky 372px inputs column (Start here card plus privacy and rates notes, 20px from top) and a fluid tool column (tab row, active tool, summary card). Gaps are 20px. Below lg everything is one column: the inputs card follows the Hero, and the tab row becomes a fixed bottom bar of five equal items. The header buttons go full width on phones. Minimum targets are 44px (tabs 48px lg and 56px bar, inputs 56px).

## Elevation & Depth

Mostly flat. Cards have a hairline and no shadow. The only shadows are the small segment-thumb shadow (`0 1px 3px rgb(0 0 0 / 0.16)`) and the phone tab bar, which is white at 80% with `backdrop-blur-xl` and a 10% black top border, so content shows through it as on iOS. The Hero is the one gradient, with a MoonStar line-icon watermark at 7% white, 240px, rotated 12deg, clipped at its top-right corner.

Motion: `settle` (520ms, cubic-bezier(0.34, 1.4, 0.64, 1), rises 10px and scales from 0.97 on a 0.3 opacity start) when the Hero figure changes. The same spring easing runs the tab and segment transitions (300ms). Donut arcs animate 700ms ease-out. Pills press to 0.96-0.97 scale. `prefers-reduced-motion` disables all transitions and animation.

### Named Rules
**The Quiet Depth Rule.** Separation is hairline, fill and spacing. Only the segment thumb and the blurred phone bar may carry depth effects.

## Shapes

Cards and Hero are 24px (rounded-3xl); stat tiles and notice banners 16px; the logo tile 14px; inputs and segment tracks 12px; segment thumbs 9px (inside a track with 2px padding); every button, chip and lg tab a full pill. Donut arcs have round caps and a 3-unit gap. Range sliders use an 8px pill track and a 26px emerald thumb with a 4px white ring.

## Components

### Buttons
- **Shape:** full pill, 44px minimum height, press scales to 0.96-0.97.
- **Primary:** Emerald fill, white bold 14px text, 20px side padding, leading line icon. Hover drops opacity to 0.85.
- **Secondary:** white pill, semibold ("Reset"); hover fills Track. Sample chips are pills with a hairline outline that fill Ground on hover.
- **Focus:** 3px emerald outline, 2px offset.

### Segmented control (Filer/Non-Filer, Monthly/Yearly)
- Track Track-green (#e4ede7), 12px radius, 2px padding. Selected thumb is white with ink text and the small shadow, 9px radius, 40px high; unselected is muted, ink on hover. Spring transition.

### Cards / Containers
- 24px radius, Paper, 1px Hairline, no shadow, 20px padding (28px from sm). Titles 1.125rem 800 with 20px below. Cards do not nest; the Hero's translucent stat tiles are the only inset blocks.

### Inputs / Fields
- 12px radius, 1px hairline, Ground well, muted bold "Rs" prefix, 1.25rem 700 tabular value, 56px minimum height, comma formatting, 0.75rem muted hint. Focus: border turns Ink and well turns white.

### Navigation
- **Phones:** fixed bottom bar, five equal columns, 22px icon over an 11px short label, 56px high, translucent blurred white, safe-area padding. Selected item is emerald; others muted. Press scales to 0.95.
- **lg and up:** the same tablist becomes a wrapping row of pills, 48px high, 13px bold with an 18px icon and full label. Selected is an emerald pill with white text; unselected white, Track on hover.

### Hero result card (signature)
Full-width flag-green gradient: Hero Mist label, heavy display figure, one tax sentence, donut ring (mint keep arc, coral tax arc, kept percentage centred), two-item legend, translucent white stat tiles (mint for kept, coral for lost, white for neutral). Same height empty or filled.

### Logo tile
40px gold tile, 14px radius, MoonStar glyph in Gold Ink.

## Do's and Don'ts

### Do:
- **Do** keep emerald (#047857) as the single brand colour for primary pills and the selected tab.
- **Do** use mint (#8df0b9) only for money kept and coral only for tax and loss.
- **Do** set result figures at 800, -0.045em, tabular.
- **Do** use white 24px cards with a #dbe5df hairline on the #f1f5f2 ground, and pills for buttons and lg tabs.
- **Do** use the spring `cubic-bezier(0.34, 1.4, 0.64, 1)` for settle, tab and segment motion, and keep targets at 44px or more.
- **Do** keep the page a single light theme.

### Don't:
- **Don't** add a second brand colour or a second gradient; the Hero owns the only one.
- **Don't** use mint, coral or gold as decoration, button fills or status chips.
- **Don't** nest cards inside cards.
- **Don't** introduce a second typeface or light-weight figures.
- **Don't** add a dark mode.

---

Not canonized (drift the build carries): `globals.css` still defines dead tokens `--hot`, `--tint` and `--marker` (no usage found in `src`), and `--accent`, `--pill`, `--hero` and `--lime` are aliases or legacy names (`--accent` equals the brand and is used for links via `text-accent`; `--lime` is the mint). The `.marked` class now colours a figure emerald rather than highlighting it, which is a leftover name; on light cards the kept figure is emerald, on the Hero it is white with a mint arc. Stale comments remain: Hero.tsx says "Gold = money you keep" (it is mint), and `.export-card` mentions "the vault look". `--hero` is only #04472b, while the real gradient is hard-coded in Hero.tsx. Verification by the builder was visual only: screenshots at 1280 and 375, no captures saved.
