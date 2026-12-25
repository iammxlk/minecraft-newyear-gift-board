import test from 'node:test';
import assert from 'node:assert/strict';

import {
  TIERS,
  createDefaultSettings,
  sanitizeSettings,
} from '../js/defaultData.js';
import {
  fisherYatesShuffle,
  createBoard,
  openBox,
  setWinner,
  revealAllBoxes,
  applySettingsToBoard,
  getBoardStats,
} from '../js/gameEngine.js';

function createSeededRng(seed) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

test('createDefaultSettings provides 3 major prize configs and 16 unique Thai blessings', () => {
  const settings = createDefaultSettings();
  assert.equal(TIERS.legendary.count, 1);
  assert.equal(TIERS.epic.count, 2);
  assert.equal(TIERS.rare.count, 2);
  assert.equal(TIERS.common.count, 16);

  assert.ok(settings.prizes.legendary.title.includes('ครูบิว'));
  assert.ok(settings.prizes.epic.title.includes('ครูบิว'));
  assert.ok(settings.prizes.rare.title.includes('ครูอาร์ท'));

  assert.equal(settings.consolations.length, 16);
  const uniqueMessages = new Set(settings.consolations.map((m) => m.trim()));
  assert.equal(uniqueMessages.size, 16);
  for (const msg of uniqueMessages) {
    assert.ok(msg.length >= 10, `Expected non-trivial blessing message, got "${msg}"`);
  }
});

test('fisherYatesShuffle returns a new array without mutating input and is deterministic with seeded rng', () => {
  const input = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const snapshot = [...input];

  const shuffledA = fisherYatesShuffle(input, createSeededRng(42));
  const shuffledB = fisherYatesShuffle(input, createSeededRng(42));
  const shuffledC = fisherYatesShuffle(input, createSeededRng(99));

  assert.deepEqual(input, snapshot, 'Must not mutate original array');
  assert.deepEqual(shuffledA, shuffledB, 'Same seed produces identical order');
  assert.notDeepEqual(shuffledA, input, 'Shuffled order differs from input');
  assert.notDeepEqual(shuffledA, shuffledC, 'Different seed produces different order');
  assert.deepEqual([...shuffledA].sort((a, b) => a - b), input, 'Contains exact same elements');
});

test('createBoard builds exactly 21 numbered boxes with strict 1/2/2/16 tier counts and unique blessings', () => {
  const settings = createDefaultSettings();
  const board = createBoard(settings, createSeededRng(2026));

  assert.equal(board.boxes.length, 21);
  assert.deepEqual(
    board.boxes.map((b) => b.number),
    Array.from({ length: 21 }, (_, idx) => idx + 1)
  );

  const counts = { legendary: 0, epic: 0, rare: 0, common: 0 };
  const commonTexts = new Set();

  for (const box of board.boxes) {
    counts[box.tier] = (counts[box.tier] || 0) + 1;
    assert.equal(box.opened, false);
    assert.equal(box.winner, '');
    if (box.tier === 'common') {
      commonTexts.add(box.message);
    }
  }

  assert.deepEqual(counts, { legendary: 1, epic: 2, rare: 2, common: 16 });
  assert.equal(commonTexts.size, 16, 'All 16 common boxes must carry unique messages');
});

test('createBoard reshuffles positions across different rounds', () => {
  const settings = createDefaultSettings();
  const board1 = createBoard(settings, createSeededRng(101));
  const board2 = createBoard(settings, createSeededRng(202));

  const sig1 = board1.boxes.map((b) => `${b.tier}:${b.consolationIndex ?? b.slotIndex}`);
  const sig2 = board2.boxes.map((b) => `${b.tier}:${b.consolationIndex ?? b.slotIndex}`);
  assert.notDeepEqual(sig1, sig2);
});

test('openBox opens target box once, flags alreadyOpened on second call, and updates stats', () => {
  const settings = createDefaultSettings();
  const initial = createBoard(settings, createSeededRng(7));

  const first = openBox(initial, 5);
  assert.equal(first.alreadyOpened, false);
  assert.equal(first.box.number, 5);
  assert.equal(first.box.opened, true);
  assert.equal(initial.boxes[4].opened, false, 'Original board remains immutable');

  const second = openBox(first.board, 5);
  assert.equal(second.alreadyOpened, true);
  assert.equal(second.box.number, 5);

  const stats = getBoardStats(first.board);
  assert.equal(stats.total, 21);
  assert.equal(stats.opened, 1);
  assert.equal(stats.remaining, 20);

  assert.throws(() => openBox(initial, 0), RangeError);
  assert.throws(() => openBox(initial, 22), RangeError);
});

test('setWinner records trimmed winner names and exposes them in getBoardStats', () => {
  const settings = createDefaultSettings();
  let board = createBoard(settings, createSeededRng(1234));

  const legendaryBox = board.boxes.find((b) => b.tier === 'legendary');
  const openRes = openBox(board, legendaryBox.number);
  board = setWinner(openRes.board, legendaryBox.number, '  น้องมินต์ เลขที่ 14  ');

  const updated = board.boxes.find((b) => b.number === legendaryBox.number);
  assert.equal(updated.winner, 'น้องมินต์ เลขที่ 14');

  const stats = getBoardStats(board);
  assert.equal(stats.majorRemaining.legendary, 0);
  assert.equal(stats.majorRemaining.epic, 2);
  assert.equal(stats.majorRemaining.rare, 2);
  assert.equal(stats.allMajorFound, false);

  const legendarySummary = stats.majorBoxes.find((b) => b.number === legendaryBox.number);
  assert.equal(legendarySummary.winner, 'น้องมินต์ เลขที่ 14');
});

test('revealAllBoxes marks every box opened while keeping prior winners intact', () => {
  const settings = createDefaultSettings();
  let board = createBoard(settings, createSeededRng(55));
  const epicBox = board.boxes.find((b) => b.tier === 'epic');

  board = openBox(board, epicBox.number).board;
  board = setWinner(board, epicBox.number, 'เด็กชายต้น');
  const revealed = revealAllBoxes(board);

  const stats = getBoardStats(revealed);
  assert.equal(stats.opened, 21);
  assert.equal(stats.remaining, 0);
  assert.equal(stats.majorRemaining.legendary, 0);
  assert.equal(stats.majorRemaining.epic, 0);
  assert.equal(stats.majorRemaining.rare, 0);
  assert.equal(stats.allMajorFound, true);

  const keptEpic = revealed.boxes.find((b) => b.number === epicBox.number);
  assert.equal(keptEpic.winner, 'เด็กชายต้น');
});

test('applySettingsToBoard updates titles and messages in place without reshuffling or losing state, sanitizing blanks', () => {
  const defaults = createDefaultSettings();
  let board = createBoard(defaults, createSeededRng(888));
  const originalOrder = board.boxes.map((b) => `${b.tier}:${b.consolationIndex ?? b.slotIndex}`);
  const firstBox = board.boxes[0];
  board = openBox(board, firstBox.number).board;

  const customSettings = sanitizeSettings({
    prizes: {
      legendary: { title: 'รางวัลใหญ่ปีใหม่จากครูบิว!', subtitle: 'Netherite Edition' },
      epic: { title: '   ', subtitle: '' }, // blank -> fallback to default
      rare: { title: 'กล่องสุ่มลับครูอาร์ท', subtitle: 'Emerald Drop' },
    },
    consolations: [
      'คำอวยพรแต่งเองข้อ 1',
      '   ', // blank -> fallback to default index 1
    ],
  });

  assert.equal(customSettings.prizes.epic.title, defaults.prizes.epic.title);
  assert.equal(customSettings.consolations[0], 'คำอวยพรแต่งเองข้อ 1');
  assert.equal(customSettings.consolations[1], defaults.consolations[1]);
  assert.equal(customSettings.consolations.length, 16);

  const updatedBoard = applySettingsToBoard(board, customSettings);
  const newOrder = updatedBoard.boxes.map((b) => `${b.tier}:${b.consolationIndex ?? b.slotIndex}`);
  assert.deepEqual(newOrder, originalOrder, 'Order must stay unchanged');
  assert.equal(updatedBoard.boxes[0].opened, true, 'Opened status must stay preserved');

  const leg = updatedBoard.boxes.find((b) => b.tier === 'legendary');
  assert.equal(leg.title, 'รางวัลใหญ่ปีใหม่จากครูบิว!');
  const c0 = updatedBoard.boxes.find((b) => b.tier === 'common' && b.consolationIndex === 0);
  assert.equal(c0.message, 'คำอวยพรแต่งเองข้อ 1');
});
