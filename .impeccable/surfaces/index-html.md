---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface Brief: Main Game Board (`index.html`)

- **Scope:** Single-viewport 16:9 classroom projector game board (`index.html`) + interactive overlay modals (Reveal, Settings, Reset Confirm, Summary).
- **Visitor Mode:** Experience (interactive party game stage operated live by a teacher in front of a classroom).
- **Audience & Job:** Classroom teacher clicking numbered boxes (1–21) while students read from the back row on a 1280×720 or 1920×1080 projector.
- **Constraints:** Zero page scrolling at 1280×720 and 1920×1080; exact 1+2+2+16 prize pool with Fisher-Yates shuffle; Web Audio API only (zero MP3s); `localStorage` auto-save and editable rewards/blessings; `prefers-reduced-motion` support.

## Direction contract

- **THESIS:** A full-viewport Minecraft midnight festival stage where 21 tactile golden Lucky Blocks sit between a Hotbar prize-tracker HUD and a snowy voxel horizon, refusing generic dashboard cards or scrolling web pages in favor of a projector-locked arcade game board.
- **OWN-WORLD:** Deep midnight voxel sky (`#081024`–`#1A2F5C`) with pixel square moon, twinkling stars, falling pixel snow, and snowy grass ground (`#F0F6FC` / `#6E4A2E`); bevelled golden Lucky Blocks (`#F7C948` / `#8E5710`) with crisp black Minecraft wireframe selection outlines; dark stone Hotbar slots (`#2B2B33`) and rarity metals — Enchanted Netherite-Violet/Gold (`#A855F7` / `#FACC15`), Diamond Cyan (`#2DE2E6`), Emerald (`#2CE870`), and Oak Chest (`#C48B4C`); `Press Start 2P` / `Silkscreen` pixel numerals paired with `Chakra Petch` angular Thai display typography.
- **STORY:** Students instantly see how many boxes and big prizes remain in the top Hotbar, shout a number 1–21, feel a 0.5-second block-cracking suspense beat with flying pixel debris, erupt at the huge rarity-staged reveal (with Enchanted glint + pixel fireworks for Kru Bew's Legendary gift), while the teacher optionally logs the winner's name and tracks all outcomes in one click.
- **FIRST VIEWPORT:** Locked `100dvh` 16:9 stage with zero scrollbars — Top compact HUD bar (left title + remaining box XP bar, center 3-slot major prize Hotbar counters, right 5-button teacher toolbar), Center hero 7×3 grid of 21 numbered pixel blocks filling ~78% of vertical space with primary click targets immediately ready, Bottom pixel snowy-grass ground strip anchoring the world.
- **FORM:** `seed: none (pinned)` — "ธีม Minecraft x New Year Party ... ฉากหลังเป็นท้องฟ้ายามค่ำคืนสไตล์ Minecraft (พระจันทร์สี่เหลี่ยม, ดาวพิกเซล, หิมะพิกเซลตกเบาๆ และพื้นหญ้าหิมะด้านล่าง) ... บอร์ดมีทั้งหมด 21 ช่อง (หมายเลข 1–21) จัดวางแบบ Grid ที่สมดุล (เช่น 7 คอลัมน์ x 3 แถว) ... HUD ด้านบนสไตล์ Minecraft Hotbar / Boss Bar ... พอดีใน 1 หน้าจอโดยไม่ต้องเลื่อนขึ้นลง"
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
