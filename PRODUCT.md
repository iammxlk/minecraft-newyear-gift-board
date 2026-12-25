# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static Web App (HTML5, CSS3, Vanilla ES Modules, HTML5 Canvas, Web Audio API, `localStorage`) — zero build step, opens directly via local HTTP server or static hosting (GitHub Pages / Vercel) and runs reliably in classrooms even with unstable internet.

## Users

- **Primary operator:** Classroom teacher (Kru Bew & Kru Art) projecting the board at the front of the room and clicking numbered boxes as students call out numbers.
- **Primary audience:** Students seated from the front row to the back of the classroom watching on a 16:9 projector (`1280×720` or `1920×1080`) during a fast-paced New Year party gift draw.

## Product Purpose

Deliver a fast, high-suspense, projector-legible **21-box New Year Gift Board** in a **Minecraft x New Year Party** theme so a classroom gift exchange finishes smoothly with theatrical excitement, zero scrolling, and zero external audio breakage.

## Positioning

A purpose-built classroom party game board that combines authentic Minecraft block-breaking tactility, Web Audio API procedural sound effects, canvas pixel fireworks, and real-time big-prize tracking HUD — tailored specifically to Kru Bew & Kru Art's exact 21-gift prize pool and teacher control workflow.

## Operating Context

- Projected onto a classroom screen or TV at 16:9 (`1280×720` and `1920×1080`), often in a dimmed or semi-lit classroom.
- Must fit all 21 boxes (7×3 grid), the top prize-tracker HUD, and teacher controls inside a single viewport (`100dvh`) with zero vertical or horizontal scrollbars.
- Operated live in front of students: accidental page refresh must not wipe active game progress or recorded winner names (auto-saved to `localStorage`); accidental reset must be prevented via a confirmation dialog; keyboard shortcuts (`Escape` to dismiss modals) speed up pacing.

## Capabilities and Constraints

- **Exact 21-box pool (numbered 1–21, Fisher-Yates shuffled on start/reset):**
  1. **รางวัลพิเศษจากครูบิว** (1 item) — Legendary (`Enchanted Diamond / Netherite`)
  2. **รางวัลปกติจากครูบิว** (2 items) — Epic (`Diamond`)
  3. **รางวัลจากครูอาร์ท** (2 items) — Rare (`Emerald / Gold`)
  4. **คำอวยพรปีใหม่และของปลอบใจ** (16 items) — Common (`Wooden Chest`), 16 unique humorous Thai messages blended with Minecraft terminology.
- **Game juice & feedback:** Hover focus frame + subtle shake; ~0.5s block-breaking pixel particles on click; large high-contrast Reveal Modal; Enchanted purple-gold aura + fullscreen Canvas pixel fireworks for the Legendary prize; opened boxes stay visibly revealed with dimmed block state and tier icon.
- **Procedural Audio (Web Audio API only, zero external MP3 dependencies):** UI menu click, block-breaking crunch, XP orb / Level Up chime (Epic & Rare), grand Fanfare + fireworks burst (Legendary), playful consolation chime (Common), plus toolbar Mute/Unmute toggle.
- **Teacher controls:** Top HUD showing remaining unopened count + remaining counts per major prize tier (1 / 2 / 2); top-right toolbar with Mute/Unmute, Fullscreen toggle, Settings editor (customize prize titles and all 16 consolation messages saved to `localStorage`), Reset & Reshuffle (with confirmation popup), and Summary / Reveal All modal; optional student name/number input inside the Reveal Modal for the 5 major prizes so winners appear in the end-of-game summary table.
- **Offline resilience:** No runtime dependency on external audio files; self-hosted pixel/Thai fonts with crisp fallbacks.

## Brand Commitments

- **Pinned Theme:** Minecraft x New Year Party — Minecraft night sky (square pixel moon, pixel stars, gentle falling pixel snow, snowy grass ground), Lucky Block / Treasure Chest pixel blocks with black Minecraft focus outline, `Press Start 2P` / `Silkscreen` pixel numerals/headings paired with `Chakra Petch` / `Kanit` modern angular Thai typography, Minecraft Hotbar/Boss Bar inspired HUD.
- **Language:** Thai primary UI and copy with concise Minecraft/English game terms where authentic (`LEGENDARY`, `EPIC`, `RARE`, `COMMON`, `LEVEL UP!`, `XP`).

## Evidence on Hand

- Exact prize structure, teacher names (ครูบิว, ครูอาร์ท), and sample humorous Thai+Minecraft blessing tone supplied directly in the user brief.
- All pixel art icons, block textures, particle FX, fireworks, and Web Audio waveforms will be authored directly in code (SVG / Canvas / Web Audio) with no third-party stock assets required.

## Product Principles

1. **Back-row legibility first:** Every box number, HUD counter, and revealed reward title must read effortlessly from 10 meters away on a 1280×720 projector.
2. **One-screen zero-scroll lock:** The entire 7×3 board, HUD, and snowy horizon belong inside a single 16:9 viewport with zero overflow.
3. **Earned rarity drama:** Feedback intensity scales strictly by tier — quick chuckle on Common, sparkling XP Level-Up on Rare/Epic, unforgettable Enchanted + Fireworks spectacle on Legendary.
4. **Teacher-proof live reliability:** Auto-save state on every click, confirm before destructive resets, instant reveal-all when class time runs out, and zero external audio failures.

## Accessibility & Inclusion

- Keyboard navigable boxes and controls with visible high-contrast focus states; `Escape` closes active modals.
- `prefers-reduced-motion` reduces shake/particle intensity while preserving crisp state clarity and reveal celebration.
- High-contrast text (≥4.5:1 body, ≥3:1 large display) on dark Minecraft slate/night surfaces; audio respects explicit Mute state.
