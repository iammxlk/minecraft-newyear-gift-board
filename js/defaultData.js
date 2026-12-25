export const TOTAL_BOXES = 21;

export const TIERS = Object.freeze({
  legendary: Object.freeze({
    id: 'legendary',
    count: 1,
    badge: 'LEGENDARY',
    shortLabel: 'ครูบิวพิเศษ',
    materialLabel: 'Enchanted Netherite',
    isMajor: true,
    rank: 1,
  }),
  epic: Object.freeze({
    id: 'epic',
    count: 2,
    badge: 'EPIC',
    shortLabel: 'ครูบิวปกติ',
    materialLabel: 'Diamond',
    isMajor: true,
    rank: 2,
  }),
  rare: Object.freeze({
    id: 'rare',
    count: 2,
    badge: 'RARE',
    shortLabel: 'ครูอาร์ท',
    materialLabel: 'Emerald',
    isMajor: true,
    rank: 3,
  }),
  common: Object.freeze({
    id: 'common',
    count: 16,
    badge: 'COMMON',
    shortLabel: 'ปลอบใจ',
    materialLabel: 'Wooden Chest',
    isMajor: false,
    rank: 4,
  }),
});

export const DEFAULT_PRIZES = Object.freeze({
  legendary: Object.freeze({
    title: 'รางวัลพิเศษจากครูบิว',
    subtitle: 'ENCHANTED NETHERITE',
  }),
  epic: Object.freeze({
    title: 'รางวัลปกติจากครูบิว',
    subtitle: 'DIAMOND CHEST',
  }),
  rare: Object.freeze({
    title: 'รางวัลจากครูอาร์ท',
    subtitle: 'EMERALD CHEST',
  }),
});

export const DEFAULT_CONSOLATIONS = Object.freeze([
  'ขุดเจอถ่านเฉยเลย แต่ไม่เป็นไร รับขนมปลอบใจไปกินก่อน เกรด 4 ปีนี้มาแน่!',
  'ไม่ได้เพชรแต่ได้บัฟโชคดีทั้งปี แถมขนมปลอบใจอีกชิ้น เติมหลอดหิวให้เต็ม!',
  'สาธุ ขอให้ปีใหม่ครีปเปอร์ไม่ระเบิดบ้าน การบ้านเสร็จทันก่อนครูเดินเก็บ!',
  'ปีนี้ขอให้ชีวิตไม่ตกหลุมลาวา สอบผ่านฉลุยเหมือนเปิดโหมด Creative',
  'รับบัฟ Luck เต็มแม็กซ์ ตื่นทันเสียงออดทุกเช้า ไม่โดนเช็กสายตลอดเทอม!',
  'เกือบได้เพชรแล้วอีกบล็อกเดียว! เอาขนมปลอบใจไปก่อน เดี๋ยวดวงดีตอนสอบแทน',
  'เจอกล่องเกลือแต่อย่าเพิ่งเศร้านะ ขอให้ค่าขนมปีนี้ไหลมาเทมาเหมือนฟาร์มมรกต',
  'ปีใหม่นี้ขอให้ชีวิตลื่นๆ 120 FPS ไม่มีแลค ไม่มีงานค้าง ไม่มีสอบซ่อม!',
  'ตีบวกสมองติด Unbreaking III อ่านหนังสือรอบเดียวจำแม่นยันวันสอบไฟนอล',
  'ซอมบี้ตีไม่เข้า สเกเลตันยิงไม่โดน ขอให้ปีนี้แข็งแรงสุดๆ ไม่ป่วยก่อนวันหยุด',
  'ขอให้เพื่อนในห้องรักกันเหนียวแน่นกว่าบล็อก Bedrock แต่อย่าแกล้งกันในเกมนะ',
  'รับแอปเปิลทองคำทิพย์ไป 1 ลูก พร้อมขนมปลอบใจของจริง 1 ชิ้น กินแล้วหายเหนื่อย!',
  'ปักทอร์ชตรงไหนก็สว่าง คิดโจทย์ไม่ออกเดี๋ยวไอเดียก็เด้งเองเหมือนวงจร Redstone',
  'ขนาด Warden ยังต้องหลบให้ ปีนี้ไม่ว่าจะเจอวิชาโหดแค่ไหนก็ผ่านได้สบายๆ',
  'Enderman ยังไม่กล้าสบตา ขอให้ปีใหม่มีแต่ความมั่นใจ ทำอะไรก็ปังทุกเรื่อง',
  'วาร์ปข้ามปีแบบตัวตึง! ถึงกล่องนี้จะออกปลอบใจ แต่ขอให้เรื่องจริงปีนี้เฮงสุดๆ',
]);

export function createDefaultSettings() {
  return {
    prizes: {
      legendary: { ...DEFAULT_PRIZES.legendary },
      epic: { ...DEFAULT_PRIZES.epic },
      rare: { ...DEFAULT_PRIZES.rare },
    },
    consolations: [...DEFAULT_CONSOLATIONS],
  };
}

function cleanText(value, fallback) {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

export function sanitizeSettings(raw) {
  const defaults = createDefaultSettings();
  if (!raw || typeof raw !== 'object') {
    return defaults;
  }

  const rawPrizes = raw.prizes && typeof raw.prizes === 'object' ? raw.prizes : {};
  const prizes = {
    legendary: {
      title: cleanText(rawPrizes.legendary?.title, defaults.prizes.legendary.title),
      subtitle: cleanText(rawPrizes.legendary?.subtitle, defaults.prizes.legendary.subtitle),
    },
    epic: {
      title: cleanText(rawPrizes.epic?.title, defaults.prizes.epic.title),
      subtitle: cleanText(rawPrizes.epic?.subtitle, defaults.prizes.epic.subtitle),
    },
    rare: {
      title: cleanText(rawPrizes.rare?.title, defaults.prizes.rare.title),
      subtitle: cleanText(rawPrizes.rare?.subtitle, defaults.prizes.rare.subtitle),
    },
  };

  const rawConsolations = Array.isArray(raw.consolations) ? raw.consolations : [];
  const consolations = defaults.consolations.map((fallback, index) =>
    cleanText(rawConsolations[index], fallback)
  );

  return { prizes, consolations };
}
