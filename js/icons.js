// Handcrafted 16x16 crisp-edge Minecraft pixel art SVG icons (no emoji substitutes)

function svg(body, viewBox = '0 0 16 16', extraClass = '') {
  const cls = extraClass ? ` class="pixel-icon ${extraClass}"` : ' class="pixel-icon"';
  return `<svg${cls} viewBox="${viewBox}" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${body}</svg>`;
}

export const ICONS = Object.freeze({
  // Legendary: Enchanted Netherite-Diamond Crowned Star Gem
  legendary: svg(`
    <rect x="7" y="0" width="2" height="2" fill="#FDE047"/>
    <rect x="6" y="2" width="4" height="1" fill="#FACC15"/>
    <rect x="2" y="2" width="1" height="1" fill="#E879F9"/>
    <rect x="13" y="2" width="1" height="1" fill="#E879F9"/>
    <rect x="4" y="3" width="8" height="1" fill="#1E102E"/>
    <rect x="3" y="4" width="1" height="2" fill="#1E102E"/>
    <rect x="12" y="4" width="1" height="2" fill="#1E102E"/>
    <rect x="2" y="6" width="1" height="4" fill="#1E102E"/>
    <rect x="13" y="6" width="1" height="4" fill="#1E102E"/>
    <rect x="3" y="10" width="1" height="2" fill="#1E102E"/>
    <rect x="12" y="10" width="1" height="2" fill="#1E102E"/>
    <rect x="4" y="12" width="2" height="1" fill="#1E102E"/>
    <rect x="10" y="12" width="2" height="1" fill="#1E102E"/>
    <rect x="6" y="13" width="4" height="1" fill="#1E102E"/>
    <rect x="4" y="4" width="8" height="8" fill="#6D28D9"/>
    <rect x="3" y="6" width="10" height="4" fill="#7E22CE"/>
    <rect x="5" y="4" width="6" height="2" fill="#C084FC"/>
    <rect x="4" y="6" width="3" height="2" fill="#F0ABFC"/>
    <rect x="5" y="5" width="2" height="2" fill="#FFFFFF"/>
    <rect x="7" y="6" width="4" height="4" fill="#A855F7"/>
    <rect x="6" y="7" width="4" height="2" fill="#FACC15"/>
    <rect x="7" y="6" width="2" height="4" fill="#FDE047"/>
    <rect x="7" y="7" width="2" height="2" fill="#FEF9C3"/>
    <rect x="9" y="10" width="3" height="2" fill="#4C1D95"/>
    <rect x="6" y="12" width="4" height="1" fill="#581C87"/>
    <rect x="1" y="11" width="1" height="1" fill="#FDE047"/>
    <rect x="14" y="12" width="1" height="1" fill="#38BDF8"/>
    <rect x="14" y="5" width="1" height="1" fill="#FDE047"/>
  `, '0 0 16 16', 'pixel-icon--legendary'),

  // Epic: Classic Minecraft Diamond
  epic: svg(`
    <rect x="5" y="2" width="6" height="1" fill="#0B3E47"/>
    <rect x="3" y="3" width="2" height="1" fill="#0B3E47"/>
    <rect x="11" y="3" width="2" height="1" fill="#0B3E47"/>
    <rect x="2" y="4" width="1" height="5" fill="#0B3E47"/>
    <rect x="13" y="4" width="1" height="5" fill="#0B3E47"/>
    <rect x="3" y="9" width="1" height="2" fill="#0B3E47"/>
    <rect x="12" y="9" width="1" height="2" fill="#0B3E47"/>
    <rect x="4" y="11" width="2" height="1" fill="#0B3E47"/>
    <rect x="10" y="11" width="2" height="1" fill="#0B3E47"/>
    <rect x="6" y="12" width="4" height="1" fill="#0B3E47"/>
    <rect x="5" y="3" width="6" height="1" fill="#7CF6FA"/>
    <rect x="3" y="4" width="10" height="5" fill="#2DE2E6"/>
    <rect x="4" y="9" width="8" height="2" fill="#18B3BD"/>
    <rect x="6" y="11" width="4" height="1" fill="#108894"/>
    <rect x="4" y="4" width="3" height="2" fill="#BDFDFF"/>
    <rect x="5" y="4" width="2" height="1" fill="#FFFFFF"/>
    <rect x="4" y="6" width="2" height="2" fill="#82F8FA"/>
    <rect x="9" y="6" width="3" height="3" fill="#19B5BF"/>
    <rect x="8" y="9" width="3" height="2" fill="#118E99"/>
    <rect x="1" y="2" width="1" height="1" fill="#BDFDFF"/>
    <rect x="14" y="11" width="1" height="1" fill="#7CF6FA"/>
  `, '0 0 16 16', 'pixel-icon--epic'),

  // Rare: Classic Minecraft Emerald with Gold gleam
  rare: svg(`
    <rect x="6" y="1" width="4" height="1" fill="#093B1D"/>
    <rect x="4" y="2" width="2" height="1" fill="#093B1D"/>
    <rect x="10" y="2" width="2" height="1" fill="#093B1D"/>
    <rect x="3" y="3" width="1" height="10" fill="#093B1D"/>
    <rect x="12" y="3" width="1" height="10" fill="#093B1D"/>
    <rect x="4" y="13" width="2" height="1" fill="#093B1D"/>
    <rect x="10" y="13" width="2" height="1" fill="#093B1D"/>
    <rect x="6" y="14" width="4" height="1" fill="#093B1D"/>
    <rect x="6" y="2" width="4" height="1" fill="#86FFAD"/>
    <rect x="4" y="3" width="8" height="10" fill="#22C55E"/>
    <rect x="6" y="13" width="4" height="1" fill="#13843E"/>
    <rect x="5" y="4" width="6" height="8" fill="#34E87A"/>
    <rect x="5" y="4" width="2" height="3" fill="#BBFFD1"/>
    <rect x="6" y="4" width="1" height="2" fill="#FFFFFF"/>
    <rect x="9" y="7" width="2" height="5" fill="#16A34A"/>
    <rect x="6" y="10" width="4" height="2" fill="#15803D"/>
    <rect x="1" y="4" width="1" height="2" fill="#FACC15"/>
    <rect x="14" y="10" width="1" height="2" fill="#FACC15"/>
    <rect x="13" y="2" width="1" height="1" fill="#FDE047"/>
  `, '0 0 16 16', 'pixel-icon--rare'),

  // Common: Open Wooden Chest with warm pixel heart
  common: svg(`
    <rect x="2" y="6" width="12" height="8" fill="#2B180B"/>
    <rect x="3" y="7" width="10" height="6" fill="#A06530"/>
    <rect x="3" y="7" width="10" height="1" fill="#C98948"/>
    <rect x="3" y="12" width="10" height="1" fill="#73451D"/>
    <rect x="3" y="9" width="10" height="1" fill="#3D220F"/>
    <rect x="7" y="8" width="2" height="3" fill="#E5E7EB"/>
    <rect x="7" y="10" width="2" height="1" fill="#9CA3AF"/>
    <rect x="5" y="2" width="2" height="1" fill="#FF6B81"/>
    <rect x="9" y="2" width="2" height="1" fill="#FF6B81"/>
    <rect x="4" y="3" width="8" height="2" fill="#FF4757"/>
    <rect x="5" y="3" width="1" height="1" fill="#FFC2C9"/>
    <rect x="5" y="5" width="6" height="1" fill="#E02E3F"/>
    <rect x="6" y="6" width="4" height="1" fill="#B81D2D"/>
  `, '0 0 16 16', 'pixel-icon--common'),

  // Brand emblem: Festive Lucky Chest
  brandChest: svg(`
    <rect x="1" y="2" width="14" height="12" fill="#1A1006"/>
    <rect x="2" y="3" width="12" height="10" fill="#EAB308"/>
    <rect x="2" y="3" width="12" height="2" fill="#FDE047"/>
    <rect x="2" y="11" width="12" height="2" fill="#A16207"/>
    <rect x="2" y="7" width="12" height="1" fill="#713F12"/>
    <rect x="7" y="3" width="2" height="10" fill="#DC2626"/>
    <rect x="2" y="6" width="12" height="2" fill="#EF4444"/>
    <rect x="6" y="6" width="4" height="3" fill="#FEF08A"/>
    <rect x="7" y="7" width="2" height="1" fill="#92400E"/>
  `),

  // Pixel Heart (small indicator)
  heart: svg(`
    <rect x="3" y="3" width="4" height="1" fill="#1F0B10"/>
    <rect x="9" y="3" width="4" height="1" fill="#1F0B10"/>
    <rect x="2" y="4" width="12" height="5" fill="#FF4757"/>
    <rect x="3" y="9" width="10" height="2" fill="#E02E3F"/>
    <rect x="5" y="11" width="6" height="2" fill="#C91F31"/>
    <rect x="7" y="13" width="2" height="1" fill="#9E1625"/>
    <rect x="4" y="5" width="2" height="2" fill="#FFB3BC"/>
  `),

  // Sound On
  soundOn: svg(`
    <rect x="2" y="6" width="3" height="4" fill="currentColor"/>
    <rect x="5" y="5" width="2" height="6" fill="currentColor"/>
    <rect x="7" y="3" width="2" height="10" fill="currentColor"/>
    <rect x="11" y="6" width="1" height="4" fill="#55FF55"/>
    <rect x="13" y="4" width="1" height="8" fill="#55FF55"/>
  `),

  // Sound Off
  soundOff: svg(`
    <rect x="2" y="6" width="3" height="4" fill="currentColor"/>
    <rect x="5" y="5" width="2" height="6" fill="currentColor"/>
    <rect x="7" y="3" width="2" height="10" fill="currentColor"/>
    <rect x="11" y="5" width="1" height="1" fill="#FF5555"/>
    <rect x="12" y="6" width="1" height="1" fill="#FF5555"/>
    <rect x="13" y="7" width="1" height="2" fill="#FF5555"/>
    <rect x="14" y="5" width="1" height="1" fill="#FF5555"/>
    <rect x="13" y="6" width="1" height="1" fill="#FF5555"/>
    <rect x="12" y="9" width="1" height="1" fill="#FF5555"/>
    <rect x="11" y="10" width="1" height="1" fill="#FF5555"/>
    <rect x="14" y="10" width="1" height="1" fill="#FF5555"/>
  `),

  // Fullscreen Enter
  fullscreen: svg(`
    <rect x="2" y="2" width="4" height="2" fill="currentColor"/>
    <rect x="2" y="2" width="2" height="4" fill="currentColor"/>
    <rect x="10" y="2" width="4" height="2" fill="currentColor"/>
    <rect x="12" y="2" width="2" height="4" fill="currentColor"/>
    <rect x="2" y="12" width="4" height="2" fill="currentColor"/>
    <rect x="2" y="10" width="2" height="4" fill="currentColor"/>
    <rect x="10" y="12" width="4" height="2" fill="currentColor"/>
    <rect x="12" y="10" width="2" height="4" fill="currentColor"/>
  `),

  // Fullscreen Exit
  exitFullscreen: svg(`
    <rect x="4" y="4" width="2" height="2" fill="currentColor"/>
    <rect x="2" y="5" width="4" height="1" fill="currentColor"/>
    <rect x="5" y="2" width="1" height="4" fill="currentColor"/>
    <rect x="10" y="4" width="2" height="2" fill="currentColor"/>
    <rect x="10" y="5" width="4" height="1" fill="currentColor"/>
    <rect x="10" y="2" width="1" height="4" fill="currentColor"/>
    <rect x="4" y="10" width="2" height="2" fill="currentColor"/>
    <rect x="2" y="10" width="4" height="1" fill="currentColor"/>
    <rect x="5" y="10" width="1" height="4" fill="currentColor"/>
    <rect x="10" y="10" width="2" height="2" fill="currentColor"/>
    <rect x="10" y="10" width="4" height="1" fill="currentColor"/>
    <rect x="10" y="10" width="1" height="4" fill="currentColor"/>
  `),

  // Settings (Pixel Redstone Gear)
  settings: svg(`
    <rect x="7" y="1" width="2" height="2" fill="currentColor"/>
    <rect x="7" y="13" width="2" height="2" fill="currentColor"/>
    <rect x="1" y="7" width="2" height="2" fill="currentColor"/>
    <rect x="13" y="7" width="2" height="2" fill="currentColor"/>
    <rect x="3" y="3" width="2" height="2" fill="currentColor"/>
    <rect x="11" y="3" width="2" height="2" fill="currentColor"/>
    <rect x="3" y="11" width="2" height="2" fill="currentColor"/>
    <rect x="11" y="11" width="2" height="2" fill="currentColor"/>
    <rect x="4" y="4" width="8" height="8" fill="currentColor"/>
    <rect x="6" y="6" width="4" height="4" fill="#1F2433"/>
  `),

  // Summary / Trophy (crisp dark pixel outline for high contrast on any surface)
  summary: svg(`
    <rect x="3" y="1" width="10" height="1" fill="#1A1006"/>
    <rect x="1" y="2" width="2" height="6" fill="#1A1006"/>
    <rect x="13" y="2" width="2" height="6" fill="#1A1006"/>
    <rect x="3" y="8" width="2" height="2" fill="#1A1006"/>
    <rect x="11" y="8" width="2" height="2" fill="#1A1006"/>
    <rect x="5" y="10" width="1" height="2" fill="#1A1006"/>
    <rect x="10" y="10" width="1" height="2" fill="#1A1006"/>
    <rect x="3" y="12" width="10" height="1" fill="#1A1006"/>
    <rect x="3" y="13" width="1" height="2" fill="#1A1006"/>
    <rect x="12" y="13" width="1" height="2" fill="#1A1006"/>
    <rect x="3" y="15" width="10" height="1" fill="#1A1006"/>
    <rect x="4" y="2" width="8" height="2" fill="#FACC15"/>
    <rect x="2" y="3" width="2" height="4" fill="#EAB308"/>
    <rect x="12" y="3" width="2" height="4" fill="#EAB308"/>
    <rect x="4" y="4" width="8" height="5" fill="#FDE047"/>
    <rect x="5" y="4" width="2" height="3" fill="#FEF9C3"/>
    <rect x="6" y="9" width="4" height="2" fill="#CA8A04"/>
    <rect x="7" y="11" width="2" height="2" fill="#EAB308"/>
    <rect x="4" y="13" width="8" height="2" fill="#B45309"/>
  `),

  // Reset / Shuffle
  reset: svg(`
    <rect x="4" y="2" width="7" height="2" fill="currentColor"/>
    <rect x="2" y="4" width="2" height="4" fill="currentColor"/>
    <rect x="11" y="3" width="2" height="2" fill="currentColor"/>
    <rect x="10" y="1" width="2" height="2" fill="currentColor"/>
    <rect x="12" y="5" width="2" height="2" fill="currentColor"/>
    <rect x="12" y="8" width="2" height="4" fill="currentColor"/>
    <rect x="5" y="12" width="7" height="2" fill="currentColor"/>
    <rect x="3" y="11" width="2" height="2" fill="currentColor"/>
    <rect x="4" y="13" width="2" height="2" fill="currentColor"/>
    <rect x="2" y="9" width="2" height="2" fill="currentColor"/>
  `),

  // Close X
  close: svg(`
    <rect x="3" y="3" width="2" height="2" fill="currentColor"/>
    <rect x="5" y="5" width="2" height="2" fill="currentColor"/>
    <rect x="7" y="7" width="2" height="2" fill="currentColor"/>
    <rect x="9" y="9" width="2" height="2" fill="currentColor"/>
    <rect x="11" y="11" width="2" height="2" fill="currentColor"/>
    <rect x="11" y="3" width="2" height="2" fill="currentColor"/>
    <rect x="9" y="5" width="2" height="2" fill="currentColor"/>
    <rect x="5" y="9" width="2" height="2" fill="currentColor"/>
    <rect x="3" y="11" width="2" height="2" fill="currentColor"/>
  `),

  // Checkmark
  check: svg(`
    <rect x="2" y="8" width="2" height="2" fill="#55FF55"/>
    <rect x="4" y="10" width="2" height="2" fill="#55FF55"/>
    <rect x="6" y="11" width="2" height="2" fill="#55FF55"/>
    <rect x="8" y="9" width="2" height="2" fill="#55FF55"/>
    <rect x="10" y="7" width="2" height="2" fill="#55FF55"/>
    <rect x="12" y="5" width="2" height="2" fill="#55FF55"/>
    <rect x="13" y="3" width="2" height="2" fill="#55FF55"/>
  `),
});

export function getTierIcon(tier) {
  return ICONS[tier] || ICONS.common;
}

export function getCrackSvg() {
  return `<svg class="crack-overlay" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
    <g class="crack-stage crack-stage-1">
      <rect x="7" y="7" width="2" height="2" fill="#120B04"/>
      <rect x="6" y="6" width="1" height="1" fill="#120B04"/>
      <rect x="9" y="8" width="1" height="1" fill="#120B04"/>
    </g>
    <g class="crack-stage crack-stage-2">
      <rect x="5" y="5" width="1" height="1" fill="#120B04"/>
      <rect x="4" y="4" width="1" height="2" fill="#120B04"/>
      <rect x="10" y="9" width="1" height="2" fill="#120B04"/>
      <rect x="8" y="5" width="1" height="2" fill="#120B04"/>
      <rect x="6" y="9" width="1" height="2" fill="#120B04"/>
    </g>
    <g class="crack-stage crack-stage-3">
      <rect x="2" y="3" width="2" height="1" fill="#0B0602"/>
      <rect x="11" y="11" width="2" height="1" fill="#0B0602"/>
      <rect x="13" y="12" width="1" height="2" fill="#0B0602"/>
      <rect x="9" y="3" width="2" height="2" fill="#0B0602"/>
      <rect x="11" y="2" width="2" height="1" fill="#0B0602"/>
      <rect x="4" y="11" width="2" height="2" fill="#0B0602"/>
      <rect x="2" y="13" width="2" height="1" fill="#0B0602"/>
      <rect x="11" y="6" width="3" height="1" fill="#0B0602"/>
      <rect x="2" y="8" width="3" height="1" fill="#0B0602"/>
    </g>
  </svg>`;
}
