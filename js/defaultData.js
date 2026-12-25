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
  'ว้ายยย เกลือ!! แต่ไม่เป็นไร รับขนมปลอบใจไปกินก่อน ปีใหม่ขอให้เกรด 4 วิ่งเข้าหาแบบไม่ต้องวิ่งตาม',
  'ไม่ได้ของใหญ่แต่ได้ใจครูนะจ๊ะ ปีนี้ขอให้ตื่นทันคาบแรกทุกวัน ไม่โดนหักคะแนนสาย!',
  'ดวงดีตอนเปิดกล่องอาจไม่มี แต่ขอให้ดวงดีตอนเดาข้อสอบแทนละกัน สู้ๆ!',
  'เปิดมาเจอความว่างเปล่า... ล้อเล่น! รับขนมปลอบใจไป 1 ชิ้น ขอให้ปีนี้เงินในกระเป๋าตุงตลอดปี',
  'ขอให้ปีใหม่นี้หลับเต็มอิ่มทุกคืน แต่ไม่เผลอหลับในห้องเรียนนะ ครูเห็นหมด!',
  'ยินดีด้วย! คุณคือผู้โชคดี... ที่ได้คำอวยพรเฉยๆ เอาเป็นว่าปีนี้ขอให้ไม่มีงานค้าง ไม่มีสอบซ่อม!',
  'ปีนี้ขอให้กินเท่าไหร่ก็ไม่อ้วน ยกเว้นขนมปลอบใจชิ้นนี้ กินไปก่อนเดี๋ยวค่อยลดปีหน้า!',
  'เกือบได้รางวัลใหญ่แล้วอีกนิดเดียวจริงๆ (อีกนิดเดียวที่แปลว่าคนละกล่อง) ขอให้ปีนี้เฮงๆ รวยๆ นะ!',
  'ขอให้ปีใหม่นี้ส่งงานทันก่อนเดดไลน์ทุกวิชา ไม่ต้องปั่นตอนตีสองอีกต่อไป!',
  'รางวัลใหญ่อยู่กล่องข้างๆ รึเปล่าน้าา เอาคำอวยพรไปก่อน ขอให้ยิ้มได้ทุกวัน เจอแต่คนดีๆ ตลอดปี',
  'ปีนี้ขอให้ค่าขนมขึ้นแบบงงๆ มีเงินกินชาบูหมูกระทะครบทุกเดือนแบบไม่ต้องรอสิ้นเดือน!',
  'ไม่ได้รางวัลครูบิว ไม่ได้รางวัลครูอาร์ท แต่ได้คำอวยพรสุดปัง ขอให้ปีนี้สมหวังทุกเรื่องที่แอบเล็งไว้!',
  'โอ๋ๆ ไม่ร้องนะคนเก่ง รับของปลอบใจไปกินย้อมใจ ขอให้ปีนี้สอบผ่านฉลุยทุกตัวแบบงงๆ',
  'เปิดมาลุ้นแทบตาย สรุปได้คำอวยพร! ขอให้ปีใหม่สุขภาพแข็งแรง ไม่ป่วยตอนวันหยุดยาวก็พอ!',
  'ปีนี้ขอให้คนที่แอบชอบทักมาก่อน... แต่ถ้ายังไม่มีก็ขอให้ได้กินของอร่อยทุกมื้อแทนละกัน!',
  'กล่องนี้ไม่มีของแพง มีแต่ความจริงใจล้วนๆ ขอให้ปีใหม่ชีวิตปังๆ มีแต่เรื่องดีๆ วิ่งชนทั้งปี!',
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
