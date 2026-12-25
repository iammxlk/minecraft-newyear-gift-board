import { TIERS, TOTAL_BOXES, sanitizeSettings } from './defaultData.js';

export function fisherYatesShuffle(items, rng = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function buildPrizeDeck(settings) {
  const safe = sanitizeSettings(settings);
  const deck = [];

  for (let i = 0; i < TIERS.legendary.count; i += 1) {
    deck.push({
      tier: 'legendary',
      slotIndex: i,
      consolationIndex: null,
      title: safe.prizes.legendary.title,
      subtitle: safe.prizes.legendary.subtitle,
      message: 'แตกแล้ว!! ดวงดีเกินต้าน ออกมารับของขวัญพิเศษจากครูบิวได้เลย!',
    });
  }

  for (let i = 0; i < TIERS.epic.count; i += 1) {
    deck.push({
      tier: 'epic',
      slotIndex: i,
      consolationIndex: null,
      title: safe.prizes.epic.title,
      subtitle: safe.prizes.epic.subtitle,
      message: 'ว้ายย ได้รางวัล!! ดวงมาแรงมาก ออกมารับของขวัญจากครูบิวได้เลย!',
    });
  }

  for (let i = 0; i < TIERS.rare.count; i += 1) {
    deck.push({
      tier: 'rare',
      slotIndex: i,
      consolationIndex: null,
      title: safe.prizes.rare.title,
      subtitle: safe.prizes.rare.subtitle,
      message: 'เฮ้ย ไม่เกลือเว้ย!! ออกมารับของขวัญจากครูอาร์ทได้เลย!',
    });
  }

  for (let i = 0; i < TIERS.common.count; i += 1) {
    deck.push({
      tier: 'common',
      slotIndex: i,
      consolationIndex: i,
      title: 'ของปลอบใจ + คำอวยพรปีใหม่',
      subtitle: 'WOODEN CHEST',
      message: safe.consolations[i],
    });
  }

  return deck;
}

export function createBoard(settings, rng = Math.random, round = 1) {
  const deck = buildPrizeDeck(settings);
  const shuffled = fisherYatesShuffle(deck, rng);

  const boxes = shuffled.map((item, idx) => ({
    number: idx + 1,
    tier: item.tier,
    slotIndex: item.slotIndex,
    consolationIndex: item.consolationIndex,
    title: item.title,
    subtitle: item.subtitle,
    message: item.message,
    opened: false,
    openedAt: null,
    winner: '',
  }));

  return {
    round,
    createdAt: Date.now(),
    boxes,
  };
}

export function openBox(board, boxNumber) {
  if (!Number.isInteger(boxNumber) || boxNumber < 1 || boxNumber > TOTAL_BOXES) {
    throw new RangeError(`Box number must be an integer between 1 and ${TOTAL_BOXES}`);
  }

  const index = boxNumber - 1;
  const target = board.boxes[index];
  if (target.opened) {
    return { board, box: target, alreadyOpened: true };
  }

  const updatedBox = {
    ...target,
    opened: true,
    openedAt: Date.now(),
  };

  const boxes = board.boxes.map((b, i) => (i === index ? updatedBox : b));
  return {
    board: { ...board, boxes },
    box: updatedBox,
    alreadyOpened: false,
  };
}

export function setWinner(board, boxNumber, winnerName) {
  if (!Number.isInteger(boxNumber) || boxNumber < 1 || boxNumber > TOTAL_BOXES) {
    throw new RangeError(`Box number must be an integer between 1 and ${TOTAL_BOXES}`);
  }
  const trimmed = typeof winnerName === 'string' ? winnerName.trim().slice(0, 60) : '';
  const boxes = board.boxes.map((box) =>
    box.number === boxNumber ? { ...box, winner: trimmed } : box
  );
  return { ...board, boxes };
}

export function revealAllBoxes(board) {
  const now = Date.now();
  const boxes = board.boxes.map((box) =>
    box.opened ? box : { ...box, opened: true, openedAt: now }
  );
  return { ...board, boxes };
}

const MAJOR_MESSAGES = Object.freeze({
  legendary: 'แตกแล้ว!! ดวงดีเกินต้าน ออกมารับของขวัญพิเศษจากครูบิวได้เลย!',
  epic: 'ว้ายย ได้รางวัล!! ดวงมาแรงมาก ออกมารับของขวัญจากครูบิวได้เลย!',
  rare: 'เฮ้ย ไม่เกลือเว้ย!! ออกมารับของขวัญจากครูอาร์ทได้เลย!',
});

export function applySettingsToBoard(board, settings) {
  const safe = sanitizeSettings(settings);
  const boxes = board.boxes.map((box) => {
    if (box.tier === 'common') {
      const idx =
        Number.isInteger(box.consolationIndex) &&
        box.consolationIndex >= 0 &&
        box.consolationIndex < TIERS.common.count
          ? box.consolationIndex
          : 0;
      return {
        ...box,
        title: 'ของปลอบใจ + คำอวยพรปีใหม่',
        subtitle: 'WOODEN CHEST',
        message: safe.consolations[idx],
      };
    }

    const prizeConfig = safe.prizes[box.tier];
    if (!prizeConfig) return box;
    return {
      ...box,
      title: prizeConfig.title,
      subtitle: prizeConfig.subtitle,
      message: MAJOR_MESSAGES[box.tier] || box.message,
    };
  });

  return { ...board, boxes };
}

export function getBoardStats(board) {
  const total = board.boxes.length;
  let opened = 0;
  const majorRemaining = {
    legendary: 0,
    epic: 0,
    rare: 0,
  };
  const majorTotal = {
    legendary: TIERS.legendary.count,
    epic: TIERS.epic.count,
    rare: TIERS.rare.count,
  };

  for (const box of board.boxes) {
    if (box.opened) {
      opened += 1;
    } else if (box.tier in majorRemaining) {
      majorRemaining[box.tier] += 1;
    }
  }

  const majorBoxes = board.boxes
    .filter((box) => TIERS[box.tier]?.isMajor)
    .sort((a, b) => {
      const rankDiff = TIERS[a.tier].rank - TIERS[b.tier].rank;
      return rankDiff !== 0 ? rankDiff : a.number - b.number;
    });

  const allMajorFound =
    majorRemaining.legendary === 0 &&
    majorRemaining.epic === 0 &&
    majorRemaining.rare === 0;

  return {
    total,
    opened,
    remaining: total - opened,
    majorRemaining,
    majorTotal,
    allMajorFound,
    majorBoxes,
  };
}
