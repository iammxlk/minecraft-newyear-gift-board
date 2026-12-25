import test from 'node:test';
import assert from 'node:assert/strict';

import { createDefaultSettings } from '../js/defaultData.js';
import { createBoard, openBox, setWinner } from '../js/gameEngine.js';
import {
  STORAGE_KEYS,
  loadSettings,
  saveSettings,
  loadBoard,
  saveBoard,
  loadMuted,
  saveMuted,
} from '../js/storage.js';

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
  };
}

test('saveSettings and loadSettings persist custom edits and recover from corrupted JSON', () => {
  const mem = createMemoryStorage();
  const defaults = createDefaultSettings();
  const edited = {
    ...defaults,
    prizes: {
      ...defaults.prizes,
      legendary: { title: 'รางวัลทองคำครูบิว', subtitle: 'VIP' },
    },
  };

  saveSettings(edited, mem);
  const loaded = loadSettings(mem);
  assert.equal(loaded.prizes.legendary.title, 'รางวัลทองคำครูบิว');
  assert.equal(loaded.consolations.length, 16);

  // Corrupted JSON falls back safely
  mem.setItem(STORAGE_KEYS.settings, '{broken-json');
  const recovered = loadSettings(mem);
  assert.equal(recovered.prizes.legendary.title, defaults.prizes.legendary.title);
  assert.equal(recovered.consolations.length, 16);
});

test('saveBoard and loadBoard round-trip valid board state including winners', () => {
  const mem = createMemoryStorage();
  const settings = createDefaultSettings();
  let board = createBoard(settings);
  const leg = board.boxes.find((b) => b.tier === 'legendary');
  board = openBox(board, leg.number).board;
  board = setWinner(board, leg.number, 'น้องภูมิ ม.2/1');

  saveBoard(board, mem);
  const loaded = loadBoard(settings, mem);
  assert.ok(loaded);
  assert.equal(loaded.boxes.length, 21);
  const restoredLeg = loaded.boxes.find((b) => b.number === leg.number);
  assert.equal(restoredLeg.opened, true);
  assert.equal(restoredLeg.winner, 'น้องภูมิ ม.2/1');
});

test('loadBoard rejects tampered or invalid box counts and wrong tier distributions', () => {
  const mem = createMemoryStorage();
  const settings = createDefaultSettings();

  // Wrong count (only 20 boxes)
  const board = createBoard(settings);
  mem.setItem(STORAGE_KEYS.board, JSON.stringify({ ...board, boxes: board.boxes.slice(0, 20) }));
  assert.equal(loadBoard(settings, mem), null);

  // Wrong tier distribution (2 legendaries instead of 1)
  const tampered = createBoard(settings);
  tampered.boxes[0].tier = 'legendary';
  tampered.boxes[1].tier = 'legendary';
  mem.setItem(STORAGE_KEYS.board, JSON.stringify(tampered));
  assert.equal(loadBoard(settings, mem), null);

  // Corrupted JSON
  mem.setItem(STORAGE_KEYS.board, 'not-json');
  assert.equal(loadBoard(settings, mem), null);
});

test('saveMuted and loadMuted persist boolean mute state', () => {
  const mem = createMemoryStorage();
  assert.equal(loadMuted(mem), false);
  saveMuted(true, mem);
  assert.equal(loadMuted(mem), true);
  saveMuted(false, mem);
  assert.equal(loadMuted(mem), false);
});
