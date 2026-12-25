import { TIERS, TOTAL_BOXES, createDefaultSettings, sanitizeSettings } from './defaultData.js';
import { applySettingsToBoard } from './gameEngine.js';

export const STORAGE_KEYS = Object.freeze({
  settings: 'mc_ny_gift_board_settings_v3',
  board: 'mc_ny_gift_board_state_v3',
  muted: 'mc_ny_gift_board_muted_v3',
});

function getStorage(storageLike) {
  if (storageLike) return storageLike;
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return null;
}

export function loadSettings(storageLike) {
  const store = getStorage(storageLike);
  if (!store) return createDefaultSettings();
  try {
    const raw = store.getItem(STORAGE_KEYS.settings);
    if (!raw) return createDefaultSettings();
    const parsed = JSON.parse(raw);
    return sanitizeSettings(parsed);
  } catch {
    return createDefaultSettings();
  }
}

export function saveSettings(settings, storageLike) {
  const sanitized = sanitizeSettings(settings);
  const store = getStorage(storageLike);
  if (store) {
    try {
      store.setItem(STORAGE_KEYS.settings, JSON.stringify(sanitized));
    } catch {
      // Ignore quota / private browsing errors gracefully
    }
  }
  return sanitized;
}

function isValidBoard(board) {
  if (!board || typeof board !== 'object' || !Array.isArray(board.boxes)) {
    return false;
  }
  if (board.boxes.length !== TOTAL_BOXES) {
    return false;
  }

  const counts = { legendary: 0, epic: 0, rare: 0, common: 0 };
  const seenNumbers = new Set();

  for (const box of board.boxes) {
    if (!box || typeof box !== 'object') return false;
    if (!Number.isInteger(box.number) || box.number < 1 || box.number > TOTAL_BOXES) {
      return false;
    }
    if (seenNumbers.has(box.number)) return false;
    seenNumbers.add(box.number);

    if (!(box.tier in counts)) return false;
    counts[box.tier] += 1;
  }

  return (
    counts.legendary === TIERS.legendary.count &&
    counts.epic === TIERS.epic.count &&
    counts.rare === TIERS.rare.count &&
    counts.common === TIERS.common.count
  );
}

export function loadBoard(settings, storageLike) {
  const store = getStorage(storageLike);
  if (!store) return null;
  try {
    const raw = store.getItem(STORAGE_KEYS.board);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!isValidBoard(parsed)) return null;

    const normalized = {
      round: Number.isInteger(parsed.round) && parsed.round > 0 ? parsed.round : 1,
      createdAt: typeof parsed.createdAt === 'number' ? parsed.createdAt : Date.now(),
      boxes: parsed.boxes
        .map((box, index) => ({
          number: box.number,
          tier: box.tier,
          slotIndex: Number.isInteger(box.slotIndex) ? box.slotIndex : index,
          consolationIndex:
            box.tier === 'common' && Number.isInteger(box.consolationIndex)
              ? box.consolationIndex
              : null,
          title: typeof box.title === 'string' ? box.title : '',
          subtitle: typeof box.subtitle === 'string' ? box.subtitle : '',
          message: typeof box.message === 'string' ? box.message : '',
          opened: Boolean(box.opened),
          openedAt: typeof box.openedAt === 'number' ? box.openedAt : null,
          winner: typeof box.winner === 'string' ? box.winner.trim().slice(0, 60) : '',
        }))
        .sort((a, b) => a.number - b.number),
    };

    return applySettingsToBoard(normalized, settings);
  } catch {
    return null;
  }
}

export function saveBoard(board, storageLike) {
  const store = getStorage(storageLike);
  if (!store) return;
  try {
    store.setItem(STORAGE_KEYS.board, JSON.stringify(board));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadMuted(storageLike) {
  const store = getStorage(storageLike);
  if (!store) return false;
  try {
    return store.getItem(STORAGE_KEYS.muted) === 'true';
  } catch {
    return false;
  }
}

export function saveMuted(muted, storageLike) {
  const store = getStorage(storageLike);
  if (!store) return;
  try {
    store.setItem(STORAGE_KEYS.muted, muted ? 'true' : 'false');
  } catch {
    // Ignore storage errors
  }
}
