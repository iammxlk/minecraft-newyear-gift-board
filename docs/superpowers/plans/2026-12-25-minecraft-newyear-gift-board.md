# Minecraft x New Year Party 21-Box Gift Board Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task with strict TDD for core logic and live 16:9 browser verification before completion. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a zero-scroll, 16:9 projector-ready classroom party game web app ("บอร์ดเปิดกล่องของขวัญปีใหม่ 21 ช่อง" in a Minecraft x New Year Party theme) with exact Fisher-Yates prize distribution (1 Legendary, 2 Epic, 2 Rare, 16 unique Common), procedural Web Audio API sound effects, Canvas night sky/snow/particles/fireworks, and teacher management tools persisted in `localStorage`.

**Architecture:** Static ES Modules web app (`index.html`, `styles/fonts.css`, `styles/tokens.css`, `styles/main.css`, and focused modules under `js/`) with zero runtime build step and zero external audio files. Core state and Fisher-Yates logic live in pure deterministic ES modules (`js/defaultData.js`, `js/gameEngine.js`, `js/storage.js`) tested via Node's built-in `node --test` runner; visual rendering splits cleanly into pixel SVG iconography (`js/icons.js`), 2D Canvas FX (`js/fxCanvas.js`), procedural Web Audio synthesis (`js/audioEngine.js`), and DOM controller (`js/app.js`).

**Tech Stack:** HTML5, CSS3 Custom Properties, Vanilla ES Modules, HTML5 Canvas 2D, Web Audio API, `localStorage`, self-hosted WOFF2 fonts (`Press Start 2P`, `Silkscreen`, `Chakra Petch`), Node 24 native test runner (`node --test`).

**Spec:** `PRODUCT.md` and `.impeccable/surfaces/` surface brief for `index.html`.

## Global Constraints

- Exact 21-box pool (numbers 1–21) in a 7×3 grid, shuffled via unbiased Fisher-Yates on new game and reset:
  - 1 × `legendary`: รางวัลพิเศษจากครูบิว (`Enchanted Diamond / Netherite`)
  - 2 × `epic`: รางวัลปกติจากครูบิว (`Diamond`)
  - 2 × `rare`: รางวัลจากครูอาร์ท (`Emerald / Gold`)
  - 16 × `common`: คำอวยพรปีใหม่และของปลอบใจ (`Wooden Chest`), 16 unique humorous Thai+Minecraft messages
- Zero page scrollbars (`scrollHeight <= clientHeight` and `scrollWidth <= clientWidth`) at both `1280×720` and `1920×1080`.
- 100% Web Audio API procedural sound (no external `.mp3`/`.wav` URLs), with toolbar Mute/Unmute toggle.
- Auto-save active board state, opened statuses, winner names, and custom Settings in `localStorage`.
- Confirm dialog before Reset & Reshuffle; `Escape` closes active modals; `prefers-reduced-motion` supported.
- Never copy the Impeccable Direction Contract into any HTML, CSS, JS, comment, or served asset.

## Review Focus

1. **Rapid double-click / simultaneous clicks during the ~500ms breaking animation:** Clicking the same box twice or clicking a second box mid-break must not double-open, duplicate sounds, or corrupt box state; `isBreaking` lock prevents concurrent opens while still allowing already-opened boxes to be inspected after breaking completes.
2. **Corrupted or outdated `localStorage` data:** Malformed JSON, wrong box count (!= 21), missing tiers, or truncated consolation list in `localStorage` must gracefully fall back to valid defaults without crashing or violating the 1+2+2+16 invariant.
3. **Editing Settings with blank inputs or mid-game changes:** Empty reward titles or blank consolation entries submitted in Settings must fall back to defaults (never rendering blank modals), and saving Settings mid-game must update labels in place without losing opened states or reshuffling hidden prizes.
4. **Long winner names or edited prize titles at `1280×720`:** Overlong student names or edited titles inside opened boxes and the Summary table must truncate gracefully (`text-overflow: ellipsis`) without breaking the 7×3 grid height or causing viewport overflow.
5. **AudioContext autoplay restriction & mute state:** First user gesture must safely resume `AudioContext` without throwing in headless/restricted browsers; when muted, zero audio nodes fire and Fireworks/Reveal animations continue normally.

---

### Task 1: Fonts, Project Scaffold, and Default Prize Data + Pure Game Engine (TDD)

**Files:**
- Create: `assets/fonts/*` and `styles/fonts.css`
- Create: `tests/gameEngine.test.mjs`
- Create: `js/defaultData.js`
- Create: `js/gameEngine.js`

**Interfaces:**
- Produces `js/defaultData.js`:
  - `TIERS` (`legendary`, `epic`, `rare`, `common` metadata with `id`, `count`, `label`, `badge`, `isMajor`)
  - `createDefaultSettings() -> Settings` (`{ prizes: { legendary, epic, rare }, consolations: string[16] }`)
  - `sanitizeSettings(raw) -> Settings`
- Produces `js/gameEngine.js`:
  - `fisherYatesShuffle(items, rng = Math.random) -> Array` (returns shuffled shallow copy, never mutates input)
  - `createBoard(settings, rng = Math.random) -> BoardState` (`{ boxes: Box[21], createdAt, round }`)
  - `openBox(board, boxNumber) -> { board: BoardState, box: Box, alreadyOpened: boolean }`
  - `setWinner(board, boxNumber, winnerName) -> BoardState`
  - `revealAllBoxes(board) -> BoardState`
  - `applySettingsToBoard(board, settings) -> BoardState`
  - `getBoardStats(board) -> { total, opened, remaining, majorRemaining: { legendary, epic, rare }, majorTotal: { legendary, epic, rare }, allMajorFound: boolean, winners: Array }`

- [ ] **Step 1: Fetch self-hosted fonts (`Press Start 2P`, `Silkscreen`, `Chakra Petch` incl. Thai subset) and generate `styles/fonts.css`**
- [ ] **Step 2: Write failing unit tests in `tests/gameEngine.test.mjs`** covering:
  - `createDefaultSettings()` has 16 unique non-empty Thai consolation messages
  - `createBoard()` produces 21 boxes numbered 1..21 with exact counts: 1 `legendary`, 2 `epic`, 2 `rare`, 16 `common` (all 16 unique)
  - `fisherYatesShuffle()` is unbiased/deterministic with seeded RNG and does not mutate input
  - `createBoard()` produces a different prize layout across resets (different RNG)
  - `openBox()` marks box opened once, preserves `alreadyOpened: true` on second click, rejects invalid numbers
  - `setWinner()` stores trimmed winner name on major prizes and persists in `getBoardStats().winners`
  - `revealAllBoxes()` marks all 21 boxes opened while preserving existing opened order & winner names
  - `applySettingsToBoard()` updates prize titles and consolation messages in place without changing positions or opened flags; falls back to defaults on blank inputs
- [ ] **Step 3: Run `node --test tests/gameEngine.test.mjs` and verify RED (fails because modules do not exist yet)**
- [ ] **Step 4: Implement `js/defaultData.js` and `js/gameEngine.js`**
- [ ] **Step 5: Run `node --test tests/gameEngine.test.mjs` and verify GREEN**

---

### Task 2: Persistent Storage Layer (TDD)

**Files:**
- Create: `tests/storage.test.mjs`
- Create: `js/storage.js`

**Interfaces:**
- Consumes: `createDefaultSettings`, `sanitizeSettings` from `js/defaultData.js`; `createBoard` from `js/gameEngine.js`
- Produces `js/storage.js`:
  - `STORAGE_KEYS` (`settings`, `board`, `muted`)
  - `loadSettings(storageLike) -> Settings`
  - `saveSettings(settings, storageLike) -> Settings`
  - `loadBoard(settings, storageLike) -> BoardState | null` (validates exact 21 boxes + 1/2/2/16 tier counts, returns `null` if invalid/corrupt)
  - `saveBoard(board, storageLike) -> void`
  - `loadMuted(storageLike) -> boolean`
  - `saveMuted(muted, storageLike) -> void`

- [ ] **Step 1: Write failing unit tests in `tests/storage.test.mjs`** covering valid save/load round-trips, corrupted JSON recovery, tampered box-count rejection (e.g. 20 boxes or wrong tier counts returns `null`), and mute boolean persistence.
- [ ] **Step 2: Run `node --test tests/storage.test.mjs` and verify RED**
- [ ] **Step 3: Implement `js/storage.js`**
- [ ] **Step 4: Run `node --test` (full suite) and verify GREEN**

---

### Task 3: Handcrafted Pixel SVG Icons, Procedural Web Audio Engine, and Canvas 2D FX

**Files:**
- Create: `js/icons.js`
- Create: `js/audioEngine.js`
- Create: `js/fxCanvas.js`

**Interfaces:**
- Produces `js/icons.js`:
  - `ICONS` map of crisp `shape-rendering="crispEdges"` pixel-art SVGs: `legendary`, `epic`, `rare`, `common`, `chestClosed`, `chestOpen`, `soundOn`, `soundOff`, `fullscreen`, `exitFullscreen`, `settings`, `summary`, `reset`, `crackStage(1|2|3)`
- Produces `js/audioEngine.js`:
  - `class SoundEngine` with `setMuted(bool)`, `isMuted()`, `unlock()`, `playClick()`, `playHover()`, `playBlockBreak()`, `playXpLevelUp()`, `playLegendaryFanfare()`, `playConsolation()`, `playReset()`
- Produces `js/fxCanvas.js`:
  - `class MinecraftFX` driving `#bg-canvas` (pixel square moon, twinkling stars, layered falling snow, distant voxel pines) and `#fx-canvas` (block-break pixel debris burst from a DOMRect, rarity sparkle burst, fullscreen multi-wave pixel Fireworks with rockets & gravity trails); respects `prefers-reduced-motion` and pauses cleanly when `document.hidden`

- [ ] **Step 1: Implement `js/icons.js`** with consistent 16×16 crisp pixel-grid SVG art (zero emoji icons).
- [ ] **Step 2: Implement `js/audioEngine.js`** with Web Audio API procedural synthesis and clean gain envelopes.
- [ ] **Step 3: Implement `js/fxCanvas.js`** with dual-layer DPI-aware Canvas 2D rendering and clean lifecycle methods (`start()`, `spawnBlockBreak(rect, tier)`, `launchFireworks(durationMs)`, `stopFireworks()`).

---

### Task 4: Minecraft x New Year Party UI, 16:9 Locked Styling, and Controller

**Files:**
- Create: `styles/tokens.css`
- Create: `styles/main.css`
- Create: `index.html`
- Create: `js/app.js`

**Interfaces:**
- Consumes: `defaultData.js`, `gameEngine.js`, `storage.js`, `icons.js`, `audioEngine.js`, `fxCanvas.js`
- Implements:
  - Locked `100dvh` 16:9 layout (`overflow: hidden` on root) with Top Minecraft HUD (title + remaining XP bar + 3 Hotbar major-prize slots + 5 teacher buttons), 7×3 Gift Box Grid (21 blocks), and Bottom snowy grass ground strip.
  - Block hover black selection frame + inner-surface wiggle animation (`prefers-reduced-motion` compliant), ~480ms progressive crack overlay + pixel debris breaking beat.
  - Reveal Modal with tier-specific framing (Enchanted purple-gold animated shimmer + Canvas fireworks on Legendary), large Thai typography, optional winner name/number input for the 5 major prizes.
  - Teacher modals: Settings (edit 3 major prize titles + all 16 blessings, Restore Defaults, Save to `localStorage`), Reset Confirmation, Summary & Reveal All table with inline winner display/edit.
  - Keyboard shortcuts (`Escape` closes open modal, `Enter` saves winner & closes Reveal modal when focused in input).

- [ ] **Step 1: Write `styles/tokens.css` and `styles/main.css`** honoring `craft-floor.md` (themed selection/caret/scrollbars/focus rings, tabular numerals, high contrast, zero eyebrow kickers, zero emoji icon substitutions).
- [ ] **Step 2: Write semantic, accessible `index.html`** with ARIA live regions and modal dialogs.
- [ ] **Step 3: Write `js/app.js`** wiring all state transitions, animations, audio triggers, `localStorage` auto-save, Fullscreen API, and modals.

---

### Task 5: Live 16:9 Browser Verification, Full 21-Box Exhaustive Gameplay Test, and Impeccable Quality Gate

- [ ] **Step 1: Run full Node test suite (`node --test`)** and confirm 0 failures.
- [ ] **Step 2: Start local static HTTP server** (Python `http.server` or Node HTTP server) serving the workspace cleanly.
- [ ] **Step 3: Run `impeccable detect --json` and `impeccable first-viewport`** against the served page and inspect captures.
- [ ] **Step 4: Delegate live interactive E2E test to `browser` subagent** across `1280×720` and `1920×1080`:
  - Verify zero vertical & horizontal scrollbars (`scrollHeight <= innerHeight`, `scrollWidth <= innerWidth`) and crisp legibility.
  - Test Settings edit + `localStorage` persistence across reload.
  - Open **all 21 boxes** sequentially, record winner names on big prizes, verify exact counts (1 Legendary, 2 Epic, 2 Rare, 16 unique Common), verify Enchanted Legendary reveal + Fireworks, verify HUD counters hit `0`, verify Summary table lists all 5 major prizes + recorded winners.
  - Test Reset Confirmation dialog -> Reset & Reshuffle -> verify board resets to 21 unopened boxes and prize positions are reshuffled!
- [ ] **Step 5: Spawn independent fresh finish reviewer subagent** to audit screenshots, craft floor, and Direction Contract, apply any material fixes if flagged, and write `DESIGN.md` + `.impeccable/design.json`.
