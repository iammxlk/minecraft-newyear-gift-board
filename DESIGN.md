---
name: Minecraft x New Year Gift Board
description: Projector-locked midnight voxel festival stage with bevelled golden treasure chests, dark stone Hotbar HUDs, and tiered rarity metals.
colors:
  block-gold: "#e6a82e"
  block-gold-bright: "#f7c948"
  block-gold-top: "#ffe680"
  block-gold-deep: "#9c6010"
  block-gold-edge: "#4e2e06"
  chest-gold-base: "#e4a223"
  chest-gold-lid: "#fae06c"
  chest-gold-bevel-top: "#ffe985"
  chest-gold-bevel-deep: "#8a510b"
  chest-lid-seam: "#5a3206"
  chest-ribbon-crimson: "#dc2626"
  chest-clasp-brass: "#b45309"
  legendary-gold: "#facc15"
  last-opened-glow: "#fef08a"
  ribbon-red: "#d9383a"
  legendary-bg: "#1c0d35"
  legendary-mid: "#7e22ce"
  legendary-accent: "#c084fc"
  legendary-text: "#fef3c7"
  epic-bg: "#0c2636"
  epic-pill-bg: "#0e7490"
  epic-accent: "#2de2e6"
  epic-light: "#a5f8fa"
  epic-pill-text: "#ecfeff"
  rare-bg: "#0c291c"
  rare-pill-bg: "#15803d"
  rare-accent: "#2ce870"
  rare-light: "#bbf7d0"
  rare-pill-text: "#f0fdf4"
  common-bg: "#271a11"
  common-pill-bg: "#7c4a21"
  common-accent: "#c98948"
  common-light: "#fde6c8"
  xp-green: "#55ff55"
  xp-deep: "#22a838"
  action-primary: "#166534"
  action-primary-hover: "#15803d"
  action-gold-bg: "#2f220c"
  action-gold-hover: "#443111"
  danger: "#ef4444"
  danger-deep: "#991b1b"
  danger-hover: "#b91c1c"
  sky-zenith: "#070e20"
  sky-mid: "#0f1d3d"
  sky-horizon: "#1a2f5b"
  obsidian-ink: "#0b0d14"
  stone-deep: "#151822"
  stone-panel: "#222634"
  stone-slot: "#2c3142"
  stone-slot-hover: "#3d445c"
  stone-light: "#4a5168"
  stone-highlight: "#6e7794"
  ground-snow: "#f2f8ff"
  ground-dirt: "#6b462a"
  text-primary: "#f8fafc"
  text-secondary: "#cbd5e1"
  text-muted: "#94a3b8"
typography:
  display:
    fontFamily: "Press Start 2P, Silkscreen, monospace"
    fontSize: "clamp(1.5rem, 2.95vw, 2.8rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0em"
  headline:
    fontFamily: "Chakra Petch, Segoe UI, Tahoma, sans-serif"
    fontSize: "clamp(1.85rem, 3.6vw, 3.1rem)"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "0em"
  title:
    fontFamily: "Chakra Petch, Segoe UI, Tahoma, sans-serif"
    fontSize: "clamp(1.02rem, 1.45vw, 1.48rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0em"
  body:
    fontFamily: "Chakra Petch, Segoe UI, Tahoma, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.42
    letterSpacing: "0em"
  label:
    fontFamily: "Silkscreen, Chakra Petch, sans-serif"
    fontSize: "clamp(0.75rem, 0.95vw, 0.92rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0em"
rounded:
  none: "0px"
  pixel: "2px"
spacing:
  space-1: "4px"
  space-2: "8px"
  space-3: "12px"
  space-4: "16px"
  space-5: "20px"
  space-6: "24px"
components:
  button-stone:
    backgroundColor: "{colors.stone-slot}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.none}"
    padding: "0 14px"
    height: "44px"
  button-stone-hover:
    backgroundColor: "{colors.stone-slot-hover}"
    textColor: "{colors.text-primary}"
  button-primary:
    backgroundColor: "{colors.action-primary}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.none}"
    padding: "0 28px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.action-primary-hover}"
    textColor: "{colors.text-primary}"
  button-gold:
    backgroundColor: "{colors.action-gold-bg}"
    textColor: "{colors.legendary-gold}"
    rounded: "{rounded.none}"
    padding: "0 14px"
    height: "44px"
  button-gold-hover:
    backgroundColor: "{colors.action-gold-hover}"
    textColor: "{colors.legendary-text}"
  button-danger:
    backgroundColor: "{colors.danger-deep}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.none}"
    padding: "0 14px"
    height: "44px"
  button-danger-hover:
    backgroundColor: "{colors.danger-hover}"
    textColor: "{colors.text-primary}"
  hotbar-slot:
    backgroundColor: "{colors.stone-slot}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.none}"
    padding: "8px 14px"
  lucky-block:
    backgroundColor: "{colors.chest-gold-base}"
    textColor: "{colors.text-primary}"
    typography: "{typography.display}"
    rounded: "{rounded.none}"
  reveal-card-legendary:
    backgroundColor: "{colors.legendary-bg}"
    textColor: "{colors.legendary-gold}"
    rounded: "{rounded.none}"
    padding: "36px 40px"
  input-field:
    backgroundColor: "{colors.obsidian-ink}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "10px 12px"
  tier-pill:
    backgroundColor: "{colors.obsidian-ink}"
    textColor: "{colors.text-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "5px 12px"
  tier-pill-legendary:
    backgroundColor: "{colors.legendary-mid}"
    textColor: "{colors.legendary-text}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "5px 12px"
  tier-pill-epic:
    backgroundColor: "{colors.epic-pill-bg}"
    textColor: "{colors.epic-pill-text}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "5px 12px"
  tier-pill-rare:
    backgroundColor: "{colors.rare-pill-bg}"
    textColor: "{colors.rare-pill-text}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "5px 12px"
  tier-pill-common:
    backgroundColor: "{colors.common-pill-bg}"
    textColor: "{colors.common-light}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "5px 12px"
---

# Design System: Minecraft x New Year Gift Board

## Overview

**Creative North Star: "The Midnight Voxel Festival"**

This design system stages a live classroom New Year gift exchange as a crisp, projector-locked Minecraft night festival. Cool midnight-navy skies, square pixel moonlight, twinkling stars, falling pixel snow, and a snowy voxel treeline frame a centerpiece grid of 21 warm golden Treasure Chests—complete with raised bevelled lids, crimson New Year ribbon bands, and pixel lock clasps—that read effortlessly from the back row of a 1280×720 or 1920×1080 classroom screen. Rather than resembling a scrolling web dashboard or SaaS card grid, every pixel of the interface behaves like a tactile arcade artifact carved from stone, gold, and enchanted ore.

Visual intensity is strictly rationed so classroom drama builds on cue. Utility controls and the top prize-tracking Hotbar wear quiet, bevelled dark stone surfaces (with only the unclaimed Legendary slot breathing gently in gold and amethyst), leaving full luminance and warm golden saturation to the unopened chests and escalating spectacle strictly by reward tier—from a quick Oak Chest chuckle to Diamond Cyan and Emerald XP shines, culminating in an Enchanted Netherite-Violet aura, voxel corner brackets, and fullscreen canvas pixel fireworks for the grand prize. Generic rounded pills, soft blurred card chrome, scrolling main boards, and system-emoji icon substitutes are explicitly rejected in favor of orthogonal `0px` voxel geometry and handcrafted 16×16 crisp-edge pixel SVG art.

**Key Characteristics:**
- Projector-first figure-ground separation pairing cool midnight-navy sky backdrops with high-luminance golden Treasure Chests and heavy dark pixel outlines.
- Strictly orthogonal `0px` voxel geometry with directional light-and-shadow inner bevels rather than soft modern elevation cards.
- Self-hosted bilingual typography combining 8-bit pixel numerals with geometric angular Thai letterforms built for 10-meter classroom legibility.
- Four-tier rarity metal coding (Enchanted Violet/Gold, Diamond Cyan, Emerald Green, and Oak Brown) isolated exclusively to prize indicators and reveal celebrations.
- Hardware-respecting motion choreography with stationary hover hitboxes, staggered golden chest sheen, `480ms` three-stage block-cracking suspense (`120ms` under reduced motion), and full `prefers-reduced-motion` safety.

## Colors

A cool midnight-slate stage anchored by Obsidian Ink seams so warm golden Treasure Chests and four isolated Minecraft rarity metals glow cleanly on dimmed classroom projectors.

### Primary
- **Treasure Chest Plank Gold** (`#e4a223`, paired with root token **Lucky Block Gold** `#e6a82e`): Warm horizontal plank face of every unopened chest tile across the 7×3 stage, textured with subtle stepped timber bands.
- **Chest Lid Highlight** (`#fae06c`, descending through `#f1bc38` to `#d99b1e`): Raised top `27%` chest lid gradient giving each tile an immediate Minecraft chest silhouette.
- **Chest Top Bevel** (`#ffe985`, root **Sunlit Gold Bevel** `#ffe680`): `4px` top-left inner bevel lighting the upper edges of every unopened chest.
- **Chest Shadow Bevel** (`#8a510b`, root **Shadowed Gold Bevel** `#9c6010`): `4px` bottom-right inner bevel and `7px` inner rim frame grounding cube volume.
- **Chest Lid Seam** (`#5a3206`): Crisp `3px` horizontal lip separating the raised lid from the chest body.
- **Bright Block Gold** (`#f7c948`): Particle debris highlights launched across the canvas during the block-cracking sequence.
- **Bronze Rivet Edge** (`#4e2e06`): Four square `6px` corner rivets inset `8px` from the chest border.
- **Chest Ribbon Crimson** (`#dc2626`, shaded by `#991b1b` edges and root **Festive Ribbon Crimson** `#d9383a`): Vertical New Year gift ribbon bisecting each chest lid behind the lock clasp.
- **Chest Clasp Brass** (`#b45309`, topped with `#fffbeb` and `#facc15` bands): Metallic pixel lock clasp mounted across the lid seam with a `4px × 5px` `#3b1d06` keyhole pixel.
- **Festival Stage Gold** (`#facc15`): Top HUD heading, Legendary modal border and title glow, unclaimed Legendary Hotbar pulse peak, active keyboard focus rings (`3px`), text selection background, and winner badges.
- **Last-Opened Highlight Gold** (`#fef08a`): Crisp `2px` outer indicator ring spotlighting the most recently opened chest on the board so the classroom never loses track of the active turn.

### Secondary
- **Enchanted Netherite Base** (`#1c0d35`): Deep violet chamber fill for the Legendary reveal modal and opened Legendary board tile.
- **Enchanted Violet Mid** (`#7e22ce`): Legendary rarity pill fill, Hotbar slot ambient tint (`rgba(126, 34, 206, 0.42)`), and radial aura mid-stop.
- **Enchanted Amethyst** (`#c084fc`): Secondary Legendary Hotbar pulse tone and animated diagonal glint sweep shimmer.
- **Enchanted Parchment** (`#fef3c7`): High-contrast warm cream label ink on Legendary pills and highlighted gold controls.
- **Deep Diamond Slate** (`#0c2636`): Cool oceanic fill for Epic reveal cards and opened Epic tiles.
- **Diamond Pill Teal** (`#0e7490`): Standalone Epic rarity pill background paired with **Diamond Pill Ice** (`#ecfeff`) ink.
- **Diamond Cyan** (`#2de2e6`): Epic Hotbar counter numerals, Epic border trim, reveal corner brackets, and Diamond gem sparkles.
- **Diamond Frost** (`#a5f8fa`): Epic reveal modal title ink and inner bevel highlight.
- **Deep Emerald Forest** (`#0c291c`): Dark emerald fill for Rare reveal cards and opened Rare tiles.
- **Emerald Pill Green** (`#15803d`): Standalone Rare rarity pill background paired with **Emerald Pill Dew** (`#f0fdf4`) ink.
- **Emerald Bright** (`#2ce870`): Rare Hotbar counter numerals, Rare border trim, reveal corner brackets, and Emerald sparkle particles.
- **Emerald Mint** (`#bbf7d0`): Rare reveal modal title ink and corner box-number tint.
- **Oak Chest Shadow** (`#271a11`): Warm dark timber fill for Common consolation reveal cards.
- **Oak Pill Bark** (`#7c4a21`): Standalone Common rarity pill background paired with **Warm Oak Cream** (`#fde6c8`) ink.
- **Oak Chest Timber** (`#c98948`): Common reveal modal border trim, corner brackets, icon frame rim, and wooden chest accent pixels.
- **Warm Oak Cream** (`#fde6c8`): Soft high-contrast copy and corner-number tint for opened Common boxes and consolation pills.

### Tertiary
- **Minecraft XP Green** (`#55ff55`): Remaining-box XP progress bar fill, remaining count emphasis, depleted Hotbar completion text (`ออกครบแล้ว`), and toast confirmation border.
- **XP Forest Shade** (`#22a838`): Lower vertical gradient stop anchoring the segmented XP progress bar.
- **Confirm Emerald** (`#166534`): Primary confirmation button fill across Reveal, Settings, and Summary dialogs (brightening to `#15803d` on hover).
- **Trophy Slate Gold** (`#2f220c`): Dedicated dark bronze fill for the Summary and Reveal-All button (brightening to `#443111` on hover).
- **Redstone Danger** (`#ef4444`): High-alert redstone accent paired with **Crimson Reset Fill** (`#991b1b`, hovering to `#b91c1c`) exclusively on destructive Reset actions.

### Neutral
- **Midnight Sky Zenith** (`#070e20`): Upper sky canvas fill and document root background.
- **Midnight Sky Mid** (`#0f1d3d`): Mid-altitude sky gradient stop framing the upper board rows.
- **Midnight Sky Horizon** (`#1a2f5b`): Lower sky band illuminating distant voxel spruce silhouettes above the ground strip.
- **Obsidian Ink** (`#0b0d14`): Universal `2px`–`4px` pixel frame outline, input well background, text drop-shadows, and Minecraft wireframe hover border.
- **Deep Stone** (`#151822`): Modal header/footer bands, bottom-right bevel shadows, scrollbar tracks, and toast background.
- **Stone Panel** (`#222634`): Primary container fill for the Hotbar housing and utility modal panels.
- **Stone Slot** (`#2c3142`): Default interactive fill for toolbar buttons, brand emblem well, Hotbar slots, settings field groups, and summary chips (brightening to `#3d445c` on hover).
- **Stone Rim** (`#4a5168`): Secondary borders, input borders, XP bar frame, and recessed slot highlights.
- **Stone Highlight** (`#6e7794`): `2px`–`3px` top-left inner bevel edge on raised stone buttons, emblems, and modal frames.
- **Snow Cap White** (`#f2f8ff`) & **Voxel Dirt Earth** (`#6b462a`): Repeating `64px` crisp-edge pixel ground strip anchoring the bottom edge of the viewport.
- **Snow White Ink** (`#f8fafc`): Primary readable text across dark surfaces (≥12:1 contrast against Stone Panel).
- **Silver Slate Ink** (`#cbd5e1`): Secondary labels, Hotbar slot names, table headers, and form captions (≥9:1 contrast).
- **Muted Slate Ink** (`#94a3b8`): Muted audio toggle text and unopened summary status indicators (≥5.4:1 contrast).

### Named Rules
**The Rarity Metal Isolation Rule.** Enchanted Violet, Diamond Cyan, Emerald Green, and Oak Chest Brown belong strictly to prize-tier indicators (Hotbar slots, opened blocks, tier pills, and Reveal Modals); utility chrome stays cold midnight stone so students spot big-prize rarity from 10 meters away before reading a word.

**The Warm Gold Focal Rule.** Bevelled golden Treasure Chests and crisp white outlined numerals dominate the center viewport against the cool midnight navy sky, anchoring immediate figure-ground contrast between playable tiles and surrounding HUD controls.

**The Obsidian Seam Rule.** Every interactive chest, button, Hotbar slot, input well, and dialog frame is wrapped in a solid Obsidian Ink (`#0b0d14`) outer border of 2px to 4px so voxel silhouettes stay razor-sharp on dim or low-contrast classroom projectors.

## Typography

**Display Font:** Press Start 2P (with Silkscreen, monospace fallback) — self-hosted `.woff2`
**Body Font:** Chakra Petch (with Segoe UI, Tahoma, sans-serif fallback) — self-hosted Thai + Latin `.woff2` (weights 400, 600, 700)
**Label/Mono Font:** Silkscreen (with Chakra Petch, sans-serif fallback) — self-hosted `.woff2` (weights 400, 700)

**Character:** Rigid 8-bit bitmap numerals give every chest and prize tally authentic Minecraft arcade authority, while `Chakra Petch`'s chamfered geometric strokes bring matching angular energy to Thai script without cramping tall Thai vowels or tone marks on a classroom projector.

### Hierarchy
- **Display** (400, `clamp(1.5rem, 2.95vw, 2.8rem)`, line-height `1`): Unopened box numbers (`1`–`21`) centered below the lock clasp (`margin-top: clamp(16px, 2.5vh, 28px)`) in pure white with an 8-direction `2px` dark brown outline and `3px 4px` pixel drop shadow for instant back-row scanning.
- **Headline** (700, `clamp(1.85rem, 3.6vw, 3.1rem)`, line-height `1.18`): Reveal modal prize titles with `text-wrap: balance`, tier-tinted display ink, and a `0 4px 0` Obsidian drop shadow.
- **Title** (700, `clamp(1.02rem, 1.45vw, 1.48rem)`, line-height `1.1`): Top HUD game title and utility dialog headers (`clamp(1.15rem, 1.5vw, 1.45rem)`) rendered in Festival Stage Gold with a crisp `0 2px 0` shadow.
- **Body** (600–700, `1rem` base; `clamp(1.22rem, 2.2vw, 1.85rem)` for reveal messages and `clamp(1.45rem, 2.6vw, 2.15rem)` for Common blessings, line-height `1.42`–`1.55`): Natural, playful Thai blessings capped at `34ch` measure with balanced wrapping, confirmation copy, and editable form inputs.
- **Label** (700, `clamp(0.75rem, 0.95vw, 0.92rem)` for tier pills and `clamp(0.86rem, 1.05vw, 1.12rem)` for Hotbar counts, line-height `1.1`): Compact `Silkscreen` fractions (`1 / 1`, `2 / 2`), XP counters, rarity badges, and mini-grid numbers, paired with `Chakra Petch` 600 (`clamp(0.72rem, 0.88vw, 0.92rem)`) for Thai button and slot captions.

### Named Rules
**The Pixel-for-Numbers, Angular-for-Thai Rule.** `Press Start 2P` and `Silkscreen` carry box numerals, fractions, and short English game badges only; all Thai reward headings, HUD titles, and humorous blessings use `Chakra Petch` (600–700) so Thai tone marks and stacked vowels never clip or blur from the back row.

**The Tabular Counter Rule.** Every live numeric display (remaining box count, Hotbar prize tallies, box numbers, and summary chips) enforces tabular numerals (`font-variant-numeric: tabular-nums`) so counters never shift horizontally as prizes are claimed.

## Layout

The interface locks into a single-viewport `100dvh` 16:9 arcade stage (`overflow: hidden`) divided vertically into three non-overlapping bands: a compact three-column Top HUD (`auto minmax(0, 1fr) auto`), a flexible center Board Stage centered on the open night sky, and a `clamp(22px, 3.2vh, 30px)` Snowy Grass Ground Strip anchoring the bottom edge. Two full-viewport `<canvas>` layers orchestrate atmosphere and celebration around the DOM: the background night sky and snow canvas sits at `z-index: 0` behind the shell (`z-index: 2`), while the foreground debris and fireworks canvas sits at `z-index: 42`—above the dimmed modal scrim (`z-index: 38`) and directly behind active dialog panels (`z-index: 46`) so Legendary fireworks burst brightly around the reveal card without obscuring its text. While any modal is open, the background shell is marked `inert` for strict keyboard focus containment. Toast feedback sits highest at `z-index: 70`.

Inside the center stage, the 21 Golden Treasure Chests lock to a `7×3` grid with `aspect-ratio: 7 / 3`, width bounded by `min(100%, 1480px, calc((100dvh - 172px) * 7 / 3))`, fluid `clamp(10px, 1.35vw, 20px)` gutters, and generous stage margins (`clamp(20px, 3.6vh, 42px)` vertically, `clamp(44px, 6.2vw, 96px)` horizontally). Those outer margins preserve unobstructed sky clearance for the upper-left square pixel moon and framing voxel spruce trees at 1280×720 and 1920×1080. Spacing follows a strict `4px` voxel progression (`4px`, `8px`, `12px`, `16px`, `20px`, `24px`).

Responsive adaptation preserves zero-scroll playability across narrower screens through four concrete breakpoints:
- **Tablet & Narrow Laptop (`<= 1120px`):** Top HUD wraps the center Hotbar onto a full-width second row and collapses teacher toolbar buttons to icon-only squares so controls never crowd the title.
- **Utility Dialog Stack (`<= 820px`):** Settings prize inputs (`3` columns) and consolation message rows (`2` columns) collapse into single-column vertical stacks.
- **Portrait Mobile Grid (`<= 720px`):** Stage padding tightens to `8px 10px 10px` and the 21-box grid rotates from `7×3` landscape to `3×7` portrait (`8px` gap), tightening chest numerals to `1.2rem` (`margin-top: 10px`) and chest lock clasps to `12px × 13px` (`top: 18%`).
- **Compact Phone HUD (`<= 560px`):** Top HUD centers Brand, Hotbar, and Controls into three stacked rows (`6px` vertical gap).

### Named Rules
**The Zero-Scroll Stage Lock Rule.** The main game viewport is strictly locked to `100dvh` with zero horizontal or vertical overflow; scrolling is permitted only inside utility modal bodies (Settings and Summary) when content exceeds `90dvh`.

## Elevation & Depth

Depth is carved through a hybrid voxel-bevel vocabulary rather than floating soft-shadow Material cards. Every solid UI surface derives its 3D block thickness from hard, unblurred directional `inset` shadows—lit on the top-left edge and shaded on the bottom-right edge—contained inside a crisp Obsidian Ink border. Ambient dark drop shadows appear sparingly behind the Hotbar tray, unopened chests, toasts, and open modal dialogs to lift foreground controls cleanly off the animated night sky.

### Shadow Vocabulary
- **Ambient Stage Shadow** (`box-shadow: 0 10px 26px rgba(4, 8, 20, 0.55)`): Deep atmospheric grounding behind the Top Hotbar housing, unopened Treasure Chests, and floating toast alerts.
- **Modal Overlay Shadow** (`box-shadow: 0 24px 64px rgba(3, 6, 16, 0.82)`): Heavy backdrop lift anchoring Reveal, Settings, Reset, and Summary dialogs above the dimmed `rgba(5, 8, 18, 0.78)` blurred scrim (`backdrop-filter: blur(4px)`).
- **Raised Stone Bevel** (`box-shadow: inset 2px 2px 0 #6e7794, inset -2px -2px 0 #151822`): Default tactile 3D relief for toolbar buttons and brand emblems (scales to `3px` on modal panels).
- **Recessed Slot Bevel** (`box-shadow: inset 2px 2px 0 #151822, inset -2px -2px 0 #4a5168`): Inverted lighting for Hotbar slots, pressed buttons, opened board tiles (`3px`), and input wells (`inset 2px 2px 0 rgba(0, 0, 0, 0.65)`).
- **Raised Golden Chest Bevel** (`box-shadow: inset 4px 4px 0 #ffe985, inset -4px -4px 0 #8a510b, inset 0 0 0 7px rgba(138, 81, 11, 0.24), 0 10px 26px rgba(4, 8, 20, 0.55)`): Multi-layered golden timber cube relief paired with the raised lid lip shadow (`inset 4px 4px 0 rgba(255, 250, 205, 0.55), inset -4px 0 0 rgba(138, 81, 11, 0.45), 0 2px 0 rgba(255, 232, 133, 0.35)`) and clasp drop (`0 2px 0 rgba(26, 16, 6, 0.45)`).
- **Pressed Action Bevel** (`box-shadow: inset 2px 2px 0 #151822, inset -2px -2px 0 #4a5168` paired with `translateY(1px)`): Immediate mechanical click feedback on active buttons.
- **Minecraft Selection Wireframe** (`border: 4px solid #0b0d14; box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.9)`): Authentic black-and-white voxel targeting outline expanding `4px` outside hovered or keyboard-focused unopened chests, contrasted with the `2px solid #fef08a` (`inset: -3px`) highlight marking the most recently opened box.

### Named Rules
**The Bevel Polarity Rule.** Raised interactive controls illuminate the top-left inner edge and shade the bottom-right inner edge; pressed buttons, recessed Hotbar wells, text inputs, and opened blocks invert that lighting so depth reads tactually without glossy gradients.

**The Stationary Hitbox Rule.** Hover wiggle and block-break shake animations transform only the inner chest surface while keeping the outer clickable container stationary, preventing edge-hover flicker during rapid live classroom selection.

## Shapes

Every geometric surface obeys an uncompromising orthogonal voxel grid (`0px` border radius across all interactive buttons, chests, Hotbar slots, tier pills, inputs, modals, and canvas particles). A single micro-voxel radius token (`2px`) is reserved in the CSS token layer for edge-case utilities and is never inflated into modern pill curves or rounded cards.

All iconography—including the inline pixel chest SVG favicon—uses custom 16×16 SVG grids drawn exclusively from integer `<rect>` primitives with `shape-rendering="crispEdges"` and `image-rendering: pixelated`. Both HTML5 Canvas contexts disable anti-aliasing (`imageSmoothingEnabled = false`) so the square pixel moon, twinkling star quads, falling snowflakes, spruce foliage tiers, breaking chest chips, and radial firework trails preserve authentic stepped silhouettes up to `2×` device pixel ratio.

### Named Rules
**The Zero-Radius Voxel Rule.** Every button, chest, Hotbar slot, tier pill, input field, modal panel, icon pixel, snowflake, and firework particle uses orthogonal `0px` corners; soft pill radii or circular avatars violate the voxel world.

## Components

### Buttons
Chunky, mechanical stone-and-metal arcade switches built for confident classroom mouse clicks and clear keyboard navigation.
- **Shape:** Strictly orthogonal (`0px` radius) framed by a `3px solid #0b0d14` outer border and `2px` directional inset bevels.
- **Primary:** Confirm Emerald (`#166534`) background, pure white `#f8fafc` text, bright green `#4ade80` top-left bevel and `#0d3f20` bottom-right bevel, `48px` height and `0 28px` padding for large reveal actions (`เปิดกล่องต่อไป` / `ปิด`), and `clamp(36px, 4.4vh, 44px)` height with `0 clamp(9px, 0.9vw, 14px)` padding for dialog footer actions (`บันทึก`).
- **Hover / Focus:** Transitions in `140ms ease` to brighter fills (`#15803d` Primary, `#3d445c` Stone, `#443111` Gold, `#b91c1c` Danger); `:active` depresses `1px` downward with inverted bevels; `:focus-visible` renders a crisp `3px solid #facc15` outline offset by `2px`.
- **Secondary / Variants:** Stone Default (`#2c3142`) for neutral utility controls (Mute, Fullscreen toggling `เต็มจอ` / `ออกเต็มจอ`, Settings, Cancel), Trophy Gold (`#2f220c` fill, `#fde047` text, `#facc15` top bevel) for Summary/Reveal All (`เปิดเฉลยที่เหลือทั้งหมด`), Crimson Danger (`#991b1b` fill, `#f87171` top bevel) exclusively for Reset actions (`รีเซ็ต` / `สุ่มใหม่เลย`), plus Muted (`#232530` fill, `#94a3b8` text) and Disabled (`opacity: 0.55; filter: grayscale(0.35)`).

### Chips
Compact pixel badges that stamp box numbers, standalone rarity tiers, and recorded student winners with zero visual clutter.
- **Style:** Orthogonal (`0px` radius), `2px solid #0b0d14` border, `5px 12px` padding (`Silkscreen` 700, `clamp(0.75rem, 0.95vw, 0.92rem)` for tier pills; `3px 8px` for summary box chips; `2px 6px` for winner tags on opened blocks).
- **State:** Neutral box pills sit on translucent obsidian (`rgba(11, 13, 20, 0.65)`); standalone rarity variants adopt full tier pairings—Legendary (`#7e22ce` fill, `#facc15` border, `#fef3c7` ink), Epic (`#0e7490` fill, `#2de2e6` border, `#ecfeff` ink), Rare (`#15803d` fill, `#2ce870` border, `#f0fdf4` ink), and Common (`#7c4a21` fill, `#c98948` border, `#fde6c8` ink)—and work identically both inside Reveal Modals and standalone in Summary tables. Floating toast notifications appear centered `42px` above the bottom edge in Deep Stone (`#151822`) with a `3px solid #55ff55` XP Green frame.

### Cards / Containers
Theatrical stone and rarity chambers that snap open in `260ms cubic-bezier(0.16, 1, 0.3, 1)` from `scale(0.92) translateY(10px)` to full rest.
- **Corner Style:** Orthogonal (`0px` radius) with `4px` solid borders (`#0b0d14` on utility panels; tier accent colors on Reveal Modals), enhanced on Reveal Modals by four `12px × 12px` voxel corner accent brackets inset `10px` inside the border (`opacity: 0.45`) in each tier's primary metal color.
- **Background:** Stone Panel (`#222634`) with Deep Stone (`#151822`) header and footer strips for Settings (`max-width: min(92vw, 820px)`), Summary (`820px`), and Reset Confirm (`520px`); tier-tinted radial spotlights (`max-width: min(92vw, 760px)`) for Reveal Modals, pairing an enlarged `clamp(92px, 13vh, 130px)` radial tier-tinted icon frame (`revealFloat`, `2.4s ease-in-out infinite`) with an animated `125deg` purple-gold sheen (`enchantedGlint`, `3s ease-in-out infinite`) on Legendary reveals.
- **Shadow Strategy:** `3px`–`4px` directional inner bevels paired with Modal Overlay Shadow (`0 24px 64px rgba(3, 6, 16, 0.82)`).
- **Internal Padding:** `clamp(22px, 3.2vh, 36px) clamp(20px, 3vw, 40px)` for Reveal hero cards; `16px 20px` headers, `18px 20px` scrollable bodies, and `14px 20px` footers on utility panels.

### Inputs / Fields
Carved obsidian troughs designed for fast, mistake-free teacher entry of student names and customized prize text.
- **Style:** Full-width orthogonal (`0px` radius) field with Obsidian Ink (`#0b0d14`) fill, `2px solid #4a5168` border, recessed `inset 2px 2px 0 rgba(0, 0, 0, 0.65)` shadow, `10px 12px` padding (`6px 8px` inside compact summary table rows), `Chakra Petch` 600 `1rem` white ink, `#8895b0` placeholder text (`เช่น มิ้นต์ เลขที่ 14`), and Festival Stage Gold (`#facc15`) text caret.
- **Focus:** Border shifts immediately to `#facc15` alongside the global `3px solid #facc15` (`2px` offset) focus outline.
- **Container Context:** Major-prize reveal inputs sit inside a dark translucent winner-capture box (`max-width: 440px`, `12px 14px` padding) captioned with natural Thai (`จดชื่อ / เลขที่คนได้รางวัล (ไม่ใส่ก็ได้)`); Settings inputs sit inside `Stone Slot` (`#2c3142`) bordered field groups.

### Navigation
A single top HUD Boss-Bar and Hotbar strip combining game progress, live big-prize inventory, and teacher session controls.
- **Left Brand & XP Bar:** Bevelled square chest emblem (`clamp(38px, 3.4vw, 48px)`), gold game title (`เปิดกล่องของขวัญปีใหม่ 21 ช่อง`), and a `12px`-tall segmented Minecraft XP bar (`clamp(108px, 10vw, 160px)` wide) draining smoothly over `260ms` with tabular remaining count (`เหลือ 21 / 21 กล่อง`).
- **Center Hotbar Prize Tracker:** Three recessed Stone Slots inside a Stone Panel tray displaying live remaining counts for Legendary (`1 / 1`), Epic (`2 / 2`), and Rare (`2 / 2`) prizes with tier-colored borders and 16×16 pixel gem icons. While unclaimed, the Legendary slot's border breathes smoothly between Festival Stage Gold (`#facc15`) and Enchanted Amethyst (`#c084fc`) over `2.8s ease-in-out infinite` (`legendarySlotPulse`); once a tier is exhausted, its slot dims (`opacity: 0.5; filter: grayscale(0.45)`) and switches to XP Green `ออกครบแล้ว`.
- **Right Teacher Toolbar:** Five Stone/Gold/Danger buttons (Mute toggle, Fullscreen, Settings, Summary, Reset) collapsing cleanly to icon-only squares at `<= 1120px` while wrapping the Hotbar centered underneath.

### Golden Treasure Chest
The signature interactive centerpiece—21 numbered Minecraft treasure chests engineered for suspenseful hover targeting, tangible block cracking, and unmistakable post-open state clarity.
- **Unopened State:** Golden horizontal plank base (`#e4a223` tiled SVG texture) with `4px` bright (`#ffe985`) and shadow (`#8a510b`) bevels, a top `27%` raised bevelled chest lid (`#fae06c` -> `#f1bc38` -> `#d99b1e`) divided by a `3px solid #5a3206` lip seam, a centered vertical crimson New Year ribbon band (`#991b1b` / `#dc2626`), a metallic pixel lock clasp (`top: 20%`, `#fffbeb` / `#facc15` / `#b45309`, `2px solid #1a1006` outline, `4px × 5px` dark keyhole pixel), four `6px` bronze corner rivets (`inset: 8px`), a staggered `5.6s` diagonal golden sheen sweep (`chestGlint`, offset `0.65s` per column), and the centered outlined `Press Start 2P` numeral seated cleanly beneath the clasp.
- **Hover & Keyboard Focus:** Outer button hitbox stays locked while a crisp black-and-white Minecraft wireframe outline (`inset: -4px`) snaps around the tile and the inner surface brightens (`brightness(1.09)`) with a playful `0.42s` wobble (`mcBlockWiggle`).
- **Breaking Suspense (`480ms`, `120ms` under reduced motion):** Clicking triggers intense `0.11s` mining vibration (`mcBlockBreakShake`), stepped 3-stage `steps(1)` black pixel cracks (`0ms`, `140ms`, `280ms`), procedural crunch audio, and golden + tier-tinted canvas debris before the Reveal Modal erupts.
- **Opened State:** Surface recesses into a dark tier-coded chamber (`opacity: 0.8` on Common Oak tiles so remaining golden chests and opened major prizes stay visually dominant) showing the small `#` corner number, crisp 16×16 tier gem/chest icon, short Thai prize label, and optional gold-bordered student winner tag; the most recently opened box wears a crisp `2px solid #fef08a` outer highlight ring (`inset: -3px`), and clicking any opened box re-opens its Reveal Modal to inspect or edit the winner's name.

## Do's and Don'ts

### Do:
- **Do** keep every interactive primitive, panel, icon pixel, and canvas particle strictly orthogonal (`0px` radius) under The Zero-Radius Voxel Rule.
- **Do** reserve Enchanted Violet, Diamond Cyan, Emerald Green, and Oak Brown strictly for reward-tier identity under The Rarity Metal Isolation Rule.
- **Do** use `Press Start 2P` or `Silkscreen` with `tabular-nums` for numbers and rarity badges while rendering all Thai headings, labels, and blessings in `Chakra Petch` 600–700.
- **Do** pair raised interactive controls with top-left bright bevels and bottom-right dark bevels, inverting bevel polarity for recessed inputs, Hotbar wells, pressed buttons, and opened blocks.
- **Do** keep hover wiggle and mining shake animations on the inner chest surface only so the outer click hitbox never shifts under the pointer.
- **Do** honor `prefers-reduced-motion` by disabling continuous wiggle, shake, sheen, pulse, and glint animations and shortening break delay to `120ms` while keeping crisp static states, reduced particles, and clear tier feedback intact.

### Don't:
- **Don't** introduce vertical or horizontal scrolling on the main 21-box game board at 1280×720 or 1920×1080—scrolling belongs strictly inside utility modals.
- **Don't** substitute native OS emojis for the handcrafted 16×16 crisp-edge pixel SVG icon set.
- **Don't** apply soft rounded pill corners (`border-radius >= 6px`), frosted glass dashboard cards, or blurred neon glows to buttons or Treasure Chests.
- **Don't** apply `Press Start 2P` or `Silkscreen` to Thai sentences—neither bitmap font carries Thai glyphs, causing jagged fallback mismatches.
- **Don't** rely on external audio MP3 URLs or third-party font CDNs at runtime; keep fonts self-hosted and audio procedurally synthesized via Web Audio API so offline classrooms never break.
- **Don't** reuse destructive Crimson Red (`#991b1b` / `#ef4444`) on non-destructive navigation or confirmation buttons.
