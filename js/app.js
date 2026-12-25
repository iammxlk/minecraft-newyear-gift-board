import { TIERS, createDefaultSettings } from './defaultData.js';
import {
  createBoard,
  openBox,
  setWinner,
  revealAllBoxes,
  applySettingsToBoard,
  getBoardStats,
} from './gameEngine.js';
import {
  loadSettings,
  saveSettings,
  loadBoard,
  saveBoard,
  loadMuted,
  saveMuted,
} from './storage.js';
import { ICONS, getTierIcon, getCrackSvg } from './icons.js';
import { SoundEngine } from './audioEngine.js';
import { MinecraftFX } from './fxCanvas.js';

const BREAK_DELAY_MS = 480;

const state = {
  settings: loadSettings(),
  board: null,
  isBreaking: false,
  breakTimer: null,
  lastOpenedBoxNumber: null,
  activeRevealBoxNumber: null,
  revealAllArmed: false,
  toastTimer: null,
  lastTriggerEl: null,
};

const modalCloseTimers = new Map();

const sound = new SoundEngine(loadMuted());
const fx = new MinecraftFX(
  document.getElementById('bg-canvas'),
  document.getElementById('fx-canvas')
);

const dom = {
  appShell: document.getElementById('app-shell'),
  grid: document.getElementById('gift-grid'),
  xpBar: document.getElementById('xp-bar'),
  xpBarFill: document.getElementById('xp-bar-fill'),
  remainingCount: document.getElementById('remaining-count'),
  slotLegendary: document.getElementById('slot-legendary'),
  slotEpic: document.getElementById('slot-epic'),
  slotRare: document.getElementById('slot-rare'),
  countLegendary: document.getElementById('count-legendary'),
  countEpic: document.getElementById('count-epic'),
  countRare: document.getElementById('count-rare'),

  btnMute: document.getElementById('btn-mute'),
  iconMute: document.getElementById('icon-mute'),
  labelMute: document.getElementById('label-mute'),
  btnFullscreen: document.getElementById('btn-fullscreen'),
  iconFullscreen: document.getElementById('icon-fullscreen'),
  labelFullscreen: document.getElementById('label-fullscreen'),
  btnSettings: document.getElementById('btn-settings'),
  btnSummary: document.getElementById('btn-summary'),
  btnReset: document.getElementById('btn-reset'),

  revealModal: document.getElementById('reveal-modal'),
  revealPanel: document.getElementById('reveal-panel'),
  revealIcon: document.getElementById('reveal-icon'),
  revealTitle: document.getElementById('reveal-title'),
  revealBoxNum: document.getElementById('reveal-box-num'),
  revealTierBadge: document.getElementById('reveal-tier-badge'),
  revealMessage: document.getElementById('reveal-message'),
  winnerCapture: document.getElementById('winner-capture'),
  winnerInput: document.getElementById('winner-input'),
  btnRevealClose: document.getElementById('btn-reveal-close'),

  settingsModal: document.getElementById('settings-modal'),
  settingsForm: document.getElementById('settings-form'),
  inputLegendaryTitle: document.getElementById('input-legendary-title'),
  inputEpicTitle: document.getElementById('input-epic-title'),
  inputRareTitle: document.getElementById('input-rare-title'),
  settingsConsolations: document.getElementById('settings-consolations'),
  btnSettingsDefaults: document.getElementById('btn-settings-defaults'),

  resetModal: document.getElementById('reset-modal'),
  resetStatusSummary: document.getElementById('reset-status-summary'),
  btnConfirmReset: document.getElementById('btn-confirm-reset'),

  summaryModal: document.getElementById('summary-modal'),
  summaryProgressText: document.getElementById('summary-progress-text'),
  summaryMajorTbody: document.getElementById('summary-major-tbody'),
  summaryMiniGrid: document.getElementById('summary-mini-grid'),
  btnRevealAll: document.getElementById('btn-reveal-all'),

  liveRegion: document.getElementById('live-region'),
  toast: document.getElementById('toast'),
  modalScrim: document.getElementById('modal-scrim'),
};

function mountStaticIcons() {
  document.getElementById('brand-emblem').innerHTML = ICONS.brandChest;
  document.getElementById('icon-slot-legendary').innerHTML = ICONS.legendary;
  document.getElementById('icon-slot-epic').innerHTML = ICONS.epic;
  document.getElementById('icon-slot-rare').innerHTML = ICONS.rare;
  document.getElementById('icon-settings').innerHTML = ICONS.settings;
  document.getElementById('icon-summary').innerHTML = ICONS.summary;
  document.getElementById('icon-reset').innerHTML = ICONS.reset;

  document.getElementById('icon-settings-heading').innerHTML = ICONS.settings;
  document.getElementById('icon-set-legendary').innerHTML = ICONS.legendary;
  document.getElementById('icon-set-epic').innerHTML = ICONS.epic;
  document.getElementById('icon-set-rare').innerHTML = ICONS.rare;
  document.getElementById('icon-reset-heading').innerHTML = ICONS.reset;
  document.getElementById('icon-summary-heading').innerHTML = ICONS.summary;

  document.querySelectorAll('.icon-close-slot').forEach((el) => {
    el.innerHTML = ICONS.close;
  });

  syncMuteButton();
  syncFullscreenButton();
}

function showToast(message) {
  dom.toast.textContent = message;
  dom.toast.classList.add('is-visible');
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => {
    dom.toast.classList.remove('is-visible');
  }, 2400);
}

function announce(message) {
  dom.liveRegion.textContent = '';
  requestAnimationFrame(() => {
    dom.liveRegion.textContent = message;
  });
}

function syncMuteButton() {
  const muted = sound.isMuted();
  dom.iconMute.innerHTML = muted ? ICONS.soundOff : ICONS.soundOn;
  dom.labelMute.textContent = muted ? 'ปิดเสียง' : 'เสียง';
  dom.btnMute.setAttribute('aria-pressed', String(muted));
  dom.btnMute.classList.toggle('mc-btn--muted', muted);
}

function syncFullscreenButton() {
  const isFull = Boolean(document.fullscreenElement);
  dom.iconFullscreen.innerHTML = isFull ? ICONS.exitFullscreen : ICONS.fullscreen;
  dom.labelFullscreen.textContent = isFull ? 'ออกเต็มจอ' : 'เต็มจอ';
  dom.btnFullscreen.title = isFull ? 'ออกจากโหมดเต็มจอ' : 'เปิดเต็มจอ (Fullscreen)';
}

function renderHud() {
  const stats = getBoardStats(state.board);

  dom.remainingCount.textContent = String(stats.remaining);
  dom.xpBar.setAttribute('aria-valuenow', String(stats.remaining));
  const pct = (stats.remaining / stats.total) * 100;
  dom.xpBarFill.style.width = `${pct}%`;

  const updateSlot = (slotEl, countEl, rem, total) => {
    const depleted = rem === 0;
    slotEl.classList.toggle('is-depleted', depleted);
    countEl.textContent = depleted ? 'ออกครบแล้ว' : `${rem} / ${total}`;
  };

  updateSlot(
    dom.slotLegendary,
    dom.countLegendary,
    stats.majorRemaining.legendary,
    stats.majorTotal.legendary
  );
  updateSlot(
    dom.slotEpic,
    dom.countEpic,
    stats.majorRemaining.epic,
    stats.majorTotal.epic
  );
  updateSlot(
    dom.slotRare,
    dom.countRare,
    stats.majorRemaining.rare,
    stats.majorTotal.rare
  );
}

function createBoxElement(box) {
  const boxNumber = box.number;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'gift-box';
  btn.dataset.boxNumber = String(boxNumber);
  btn.style.setProperty('--glint-delay', `${((boxNumber - 1) % 7) * 0.65}s`);

  updateBoxElement(btn, box);

  btn.addEventListener('mouseenter', () => {
    const liveBox = state.board?.boxes?.[boxNumber - 1];
    if (liveBox && !liveBox.opened && !state.isBreaking) {
      sound.playHover();
    }
  });

  btn.addEventListener('click', () => handleBoxClick(boxNumber, btn));
  return btn;
}

function updateBoxElement(btn, box) {
  const isLast = box.opened && state.lastOpenedBoxNumber === box.number;
  btn.className = `gift-box${box.opened ? ` is-opened tier-${box.tier}` : ''}${isLast ? ' is-last-opened' : ''}`;

  if (!box.opened) {
    btn.setAttribute('aria-label', `เปิดกล่องของขวัญหมายเลข ${box.number}`);
    btn.innerHTML = `
      <span class="gift-box__surface">
        <span class="gift-box__lid" aria-hidden="true"></span>
        <span class="gift-box__clasp" aria-hidden="true"></span>
        <span class="gift-box__rivets" aria-hidden="true"></span>
        <span class="gift-box__num">${box.number}</span>
        ${getCrackSvg()}
      </span>
    `;
    return;
  }

  const tierInfo = TIERS[box.tier];
  const shortText = tierInfo.isMajor ? tierInfo.shortLabel : 'คำอวยพร';
  const winnerHtml = box.winner
    ? `<span class="gift-box__winner-tag" title="${escapeAttr(box.winner)}">${escapeHtml(box.winner)}</span>`
    : '';

  btn.setAttribute(
    'aria-label',
    `กล่องหมายเลข ${box.number} เปิดแล้ว: ${box.tier === 'common' ? box.message : box.title}${box.winner ? ` คนได้รางวัล ${box.winner}` : ''}`
  );
  btn.innerHTML = `
    <span class="gift-box__surface">
      <span class="gift-box__corner-num">#${box.number}</span>
      <span class="gift-box__opened-icon">${getTierIcon(box.tier)}</span>
      <span class="gift-box__opened-label">${escapeHtml(shortText)}</span>
      ${winnerHtml}
    </span>
  `;
}

function renderBoard() {
  dom.grid.innerHTML = '';
  const fragment = document.createDocumentFragment();
  for (const box of state.board.boxes) {
    fragment.appendChild(createBoxElement(box));
  }
  dom.grid.appendChild(fragment);
  renderHud();
}

function syncSingleBoxDom(boxNumber) {
  const box = state.board.boxes[boxNumber - 1];
  const btn = dom.grid.querySelector(`[data-box-number="${boxNumber}"]`);
  if (btn && box) {
    updateBoxElement(btn, box);
  }
  renderHud();
}

function syncLastOpenedHighlight(nextBoxNumber) {
  const prev = state.lastOpenedBoxNumber;
  state.lastOpenedBoxNumber = nextBoxNumber;
  if (prev !== null && prev !== nextBoxNumber) {
    syncSingleBoxDom(prev);
  }
  if (nextBoxNumber !== null) {
    syncSingleBoxDom(nextBoxNumber);
  }
}

function getAllModals() {
  return [dom.revealModal, dom.settingsModal, dom.resetModal, dom.summaryModal];
}

function getOpenModal() {
  return getAllModals().find((el) => !el.hidden && el.classList.contains('is-open'));
}

function openModalElement(backdropEl) {
  const pendingTimer = modalCloseTimers.get(backdropEl);
  if (pendingTimer) {
    clearTimeout(pendingTimer);
    modalCloseTimers.delete(backdropEl);
  }

  if (!getOpenModal() && document.activeElement instanceof HTMLElement) {
    state.lastTriggerEl = document.activeElement;
  }

  dom.appShell.inert = true;
  dom.modalScrim.hidden = false;
  backdropEl.hidden = false;

  requestAnimationFrame(() => {
    dom.modalScrim.classList.add('is-open');
    backdropEl.classList.add('is-open');
  });
}

function closeModalElement(backdropEl) {
  if (!backdropEl || backdropEl.hidden) return;
  backdropEl.classList.remove('is-open');

  if (backdropEl === dom.summaryModal) {
    state.revealAllArmed = false;
  }

  const anyOtherOpen = getAllModals().some(
    (el) => el !== backdropEl && !el.hidden && el.classList.contains('is-open')
  );
  if (!anyOtherOpen) {
    dom.modalScrim.classList.remove('is-open');
    dom.appShell.inert = false;
  }

  const prevTimer = modalCloseTimers.get(backdropEl);
  if (prevTimer) clearTimeout(prevTimer);

  const timer = setTimeout(() => {
    modalCloseTimers.delete(backdropEl);
    if (!backdropEl.classList.contains('is-open')) {
      backdropEl.hidden = true;
    }
    if (!dom.modalScrim.classList.contains('is-open')) {
      dom.modalScrim.hidden = true;
    }
    if (!getOpenModal() && state.lastTriggerEl?.isConnected) {
      state.lastTriggerEl.focus({ preventScroll: true });
      state.lastTriggerEl = null;
    }
  }, 220);

  modalCloseTimers.set(backdropEl, timer);
}

function handleBoxClick(boxNumber, btnEl) {
  sound.unlock();

  if (state.isBreaking) return;
  const currentBox = state.board.boxes[boxNumber - 1];
  if (!currentBox) return;

  if (currentBox.opened) {
    sound.playClick();
    showRevealModal(currentBox, false);
    return;
  }

  state.isBreaking = true;
  btnEl.classList.add('is-breaking');
  sound.playBlockBreak();

  const rect = btnEl.getBoundingClientRect();
  fx.spawnBlockBreak(rect, currentBox.tier);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const waitMs = reduced ? 120 : BREAK_DELAY_MS;

  state.breakTimer = setTimeout(() => {
    state.breakTimer = null;
    const result = openBox(state.board, boxNumber);
    state.board = result.board;
    saveBoard(state.board);

    state.isBreaking = false;
    syncLastOpenedHighlight(boxNumber);

    if (result.box.tier === 'legendary') {
      sound.playLegendaryFanfare();
      fx.spawnTierBurst('legendary');
      fx.launchFireworks(6200);
    } else if (result.box.tier === 'epic') {
      sound.playXpLevelUp(true);
      fx.spawnTierBurst('epic');
    } else if (result.box.tier === 'rare') {
      sound.playXpLevelUp(false);
      fx.spawnTierBurst('rare');
    } else {
      sound.playConsolation();
      fx.spawnTierBurst('common');
    }

    showRevealModal(result.box, true);
  }, waitMs);
}

function showRevealModal(box, isFreshOpen) {
  const tierInfo = TIERS[box.tier];
  state.activeRevealBoxNumber = box.number;

  dom.revealPanel.className = `modal-panel modal-panel--reveal tier-${box.tier}`;
  dom.revealIcon.innerHTML = getTierIcon(box.tier);
  dom.revealBoxNum.textContent = `กล่อง #${box.number}`;
  dom.revealTierBadge.textContent = `${tierInfo.badge} • ${tierInfo.materialLabel}`;
  dom.btnRevealClose.textContent = isFreshOpen ? 'เปิดกล่องต่อไป' : 'ปิด';

  if (box.tier === 'common') {
    dom.revealTitle.textContent = 'ของปลอบใจ + คำอวยพรปีใหม่';
    dom.revealMessage.textContent = box.message;
  } else {
    dom.revealTitle.textContent = box.title;
    dom.revealMessage.textContent = box.message;
  }

  if (tierInfo.isMajor) {
    dom.winnerCapture.hidden = false;
    dom.winnerInput.value = box.winner || '';
  } else {
    dom.winnerCapture.hidden = true;
    dom.winnerInput.value = '';
  }

  openModalElement(dom.revealModal);

  if (isFreshOpen) {
    announce(`เปิดกล่องหมายเลข ${box.number}: ${box.tier === 'common' ? box.message : box.title}`);
  }

  requestAnimationFrame(() => {
    if (tierInfo.isMajor) {
      dom.winnerInput.focus();
    } else {
      dom.btnRevealClose.focus();
    }
  });
}

function closeRevealModal() {
  fx.stopFireworks();
  state.activeRevealBoxNumber = null;
  closeModalElement(dom.revealModal);
}

// Settings Modal
function openSettingsModal() {
  if (state.isBreaking) return;
  sound.playClick();
  dom.inputLegendaryTitle.value = state.settings.prizes.legendary.title;
  dom.inputEpicTitle.value = state.settings.prizes.epic.title;
  dom.inputRareTitle.value = state.settings.prizes.rare.title;

  dom.settingsConsolations.innerHTML = '';
  state.settings.consolations.forEach((msg, index) => {
    const row = document.createElement('div');
    row.className = 'consolation-item';
    row.innerHTML = `
      <label class="consolation-item__idx tabular" for="consolation-${index}">${index + 1}.</label>
      <input
        type="text"
        id="consolation-${index}"
        name="consolation-${index}"
        class="mc-input"
        maxlength="140"
        value="${escapeAttr(msg)}"
      />
    `;
    dom.settingsConsolations.appendChild(row);
  });

  openModalElement(dom.settingsModal);
  requestAnimationFrame(() => dom.inputLegendaryTitle.focus());
}

function handleSettingsSubmit(event) {
  event.preventDefault();
  sound.playClick();

  const consolations = Array.from({ length: 16 }, (_, idx) => {
    const input = document.getElementById(`consolation-${idx}`);
    return input ? input.value : '';
  });

  const nextSettings = saveSettings({
    prizes: {
      legendary: {
        title: dom.inputLegendaryTitle.value,
        subtitle: state.settings.prizes.legendary.subtitle,
      },
      epic: {
        title: dom.inputEpicTitle.value,
        subtitle: state.settings.prizes.epic.subtitle,
      },
      rare: {
        title: dom.inputRareTitle.value,
        subtitle: state.settings.prizes.rare.subtitle,
      },
    },
    consolations,
  });

  state.settings = nextSettings;
  state.board = applySettingsToBoard(state.board, nextSettings);
  saveBoard(state.board);
  renderBoard();

  closeModalElement(dom.settingsModal);
  showToast('บันทึกเรียบร้อย');
}

function handleRestoreDefaults() {
  sound.playClick();
  const defaults = createDefaultSettings();
  dom.inputLegendaryTitle.value = defaults.prizes.legendary.title;
  dom.inputEpicTitle.value = defaults.prizes.epic.title;
  dom.inputRareTitle.value = defaults.prizes.rare.title;

  defaults.consolations.forEach((msg, idx) => {
    const input = document.getElementById(`consolation-${idx}`);
    if (input) input.value = msg;
  });
  showToast('ดึงข้อความเดิมกลับมาแล้ว กดบันทึกด้วยนะ');
}

// Reset Modal
function openResetModal() {
  if (state.isBreaking) return;
  sound.playClick();
  const stats = getBoardStats(state.board);
  const winnersCount = stats.majorBoxes.filter((b) => b.winner).length;
  dom.resetStatusSummary.textContent = `ตอนนี้เปิดไปแล้ว ${stats.opened} / ${stats.total} กล่อง • จดชื่อคนได้รางวัลไว้ ${winnersCount} คน (รอบที่ ${state.board.round})`;
  openModalElement(dom.resetModal);
  requestAnimationFrame(() => dom.btnConfirmReset.focus());
}

function executeReset() {
  if (state.breakTimer) {
    clearTimeout(state.breakTimer);
    state.breakTimer = null;
  }
  state.isBreaking = false;
  state.lastOpenedBoxNumber = null;

  sound.playReset();
  fx.stopFireworks();
  const nextRound = (state.board?.round || 1) + 1;
  state.board = createBoard(state.settings, Math.random, nextRound);
  saveBoard(state.board);
  renderBoard();
  closeModalElement(dom.resetModal);
  showToast(`เริ่มรอบที่ ${nextRound} แล้ว! สุ่มกล่องใหม่ครบ 21 ช่อง`);
  announce(`เริ่มรอบที่ ${nextRound} และสุ่มตำแหน่งกล่องของขวัญทั้ง 21 ช่องใหม่แล้ว`);
}

// Summary & Reveal All Modal
function renderSummaryContent() {
  const stats = getBoardStats(state.board);
  const majorLeft =
    stats.majorRemaining.legendary + stats.majorRemaining.epic + stats.majorRemaining.rare;
  dom.summaryProgressText.innerHTML = `เปิดไปแล้ว <strong>${stats.opened} / ${stats.total}</strong> กล่อง • รางวัลใหญ่ยังเหลือ <strong>${majorLeft} / 5</strong> ชิ้น`;

  state.revealAllArmed = false;
  if (stats.remaining === 0) {
    dom.btnRevealAll.disabled = true;
    dom.btnRevealAll.textContent = 'เปิดครบหมดแล้ว';
  } else {
    dom.btnRevealAll.disabled = false;
    dom.btnRevealAll.textContent = `เปิดเฉลยที่เหลือทั้งหมด (${stats.remaining} กล่อง)`;
  }

  dom.summaryMajorTbody.innerHTML = '';
  for (const box of stats.majorBoxes) {
    const tierInfo = TIERS[box.tier];
    const tr = document.createElement('tr');

    const statusHtml = box.opened
      ? '<span class="summary-status--open">เปิดแล้ว</span>'
      : '<span class="summary-status--hidden">ยังไม่เปิด</span>';

    const boxDisplay = box.opened ? `#${box.number}` : '?';

    tr.innerHTML = `
      <td><span class="summary-box-chip tabular">${boxDisplay}</span></td>
      <td>
        <div class="summary-tier-cell">
          ${getTierIcon(box.tier)}
          <span>${escapeHtml(box.title)}</span>
          <span class="tier-pill tier-pill--${box.tier}">${tierInfo.badge}</span>
        </div>
      </td>
      <td>${statusHtml}</td>
      <td class="winner-cell"></td>
    `;

    const winnerCell = tr.querySelector('.winner-cell');
    if (box.opened) {
      const input = document.createElement('input');
      input.type = 'text';
      input.className = 'mc-input summary-winner-input';
      input.maxLength = 60;
      input.value = box.winner || '';
      input.placeholder = 'พิมพ์ชื่อหรือเลขที่...';
      input.setAttribute('aria-label', `ชื่อคนได้รางวัลกล่องหมายเลข ${box.number}`);
      input.addEventListener('input', () => {
        state.board = setWinner(state.board, box.number, input.value);
        saveBoard(state.board);
        syncSingleBoxDom(box.number);
      });
      winnerCell.appendChild(input);
    } else {
      winnerCell.innerHTML = '<span class="summary-status--hidden">รอเปิด</span>';
    }

    dom.summaryMajorTbody.appendChild(tr);
  }

  // 21-box compact overview map (hover shows revealed text)
  dom.summaryMiniGrid.innerHTML = '';
  for (const box of state.board.boxes) {
    const cell = document.createElement('div');
    cell.className = `mini-cell${box.opened ? ` tier-${box.tier}` : ' is-hidden'}`;
    if (box.opened) {
      cell.title =
        box.tier === 'common'
          ? `#${box.number}: ${box.message}`
          : `#${box.number}: ${box.title}${box.winner ? ` (${box.winner})` : ''}`;
    } else {
      cell.title = `#${box.number}: ยังไม่เปิด`;
    }
    cell.innerHTML = box.opened
      ? `
          <span class="mini-cell__num tabular">#${box.number}</span>
          <span>${getTierIcon(box.tier)}</span>
        `
      : `
          <span class="mini-cell__num tabular">#${box.number}</span>
          <span>?</span>
        `;
    dom.summaryMiniGrid.appendChild(cell);
  }
}

function openSummaryModal() {
  if (state.isBreaking) return;
  sound.playClick();
  renderSummaryContent();
  openModalElement(dom.summaryModal);
}

function handleRevealAllClick() {
  const stats = getBoardStats(state.board);
  if (stats.remaining === 0) return;

  if (!state.revealAllArmed) {
    sound.playClick();
    state.revealAllArmed = true;
    dom.btnRevealAll.textContent = `กดซ้ำอีกทีเพื่อเฉลยเลย (${stats.remaining} กล่อง)`;
    return;
  }

  sound.playXpLevelUp(true);
  state.board = revealAllBoxes(state.board);
  saveBoard(state.board);
  renderBoard();
  renderSummaryContent();
  showToast('เฉลยครบทั้ง 21 กล่องแล้ว!');
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeAttr(str) {
  return escapeHtml(str);
}

function bindEvents() {
  window.addEventListener('pointerdown', () => sound.unlock(), { once: true });

  dom.btnMute.addEventListener('click', () => {
    const nextMuted = !sound.isMuted();
    sound.setMuted(nextMuted);
    saveMuted(nextMuted);
    syncMuteButton();
    if (!nextMuted) {
      sound.playClick();
    }
    showToast(nextMuted ? 'ปิดเสียงแล้ว' : 'เปิดเสียงแล้ว');
  });

  dom.btnFullscreen.addEventListener('click', async () => {
    sound.playClick();
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      showToast('กดเต็มจอไม่ได้ ลองกด F11 แทนนะ');
    }
  });

  document.addEventListener('fullscreenchange', () => {
    syncFullscreenButton();
    fx.resize();
  });

  dom.btnSettings.addEventListener('click', openSettingsModal);
  dom.btnSummary.addEventListener('click', openSummaryModal);
  dom.btnReset.addEventListener('click', openResetModal);

  dom.winnerInput.addEventListener('input', () => {
    if (state.activeRevealBoxNumber === null) return;
    state.board = setWinner(state.board, state.activeRevealBoxNumber, dom.winnerInput.value);
    saveBoard(state.board);
    syncSingleBoxDom(state.activeRevealBoxNumber);
  });

  dom.winnerInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      sound.playClick();
      closeRevealModal();
    }
  });

  dom.btnRevealClose.addEventListener('click', () => {
    sound.playClick();
    closeRevealModal();
  });

  dom.settingsForm.addEventListener('submit', handleSettingsSubmit);
  dom.btnSettingsDefaults.addEventListener('click', handleRestoreDefaults);
  dom.btnConfirmReset.addEventListener('click', executeReset);
  dom.btnRevealAll.addEventListener('click', handleRevealAllClick);

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sound.playClick();
      const targetId = btn.getAttribute('data-close-modal');
      closeModalElement(document.getElementById(targetId));
    });
  });

  getAllModals().forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target !== backdrop) return;
      sound.playClick();
      if (backdrop === dom.revealModal) {
        closeRevealModal();
      } else {
        closeModalElement(backdrop);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const openModal = getOpenModal();
      if (openModal) {
        e.preventDefault();
        sound.playClick();
        if (openModal === dom.revealModal) {
          closeRevealModal();
        } else {
          closeModalElement(openModal);
        }
      }
    }
  });
}

function init() {
  mountStaticIcons();

  const savedBoard = loadBoard(state.settings);
  if (savedBoard) {
    state.board = savedBoard;
  } else {
    state.board = createBoard(state.settings, Math.random, 1);
    saveBoard(state.board);
  }

  renderBoard();
  bindEvents();
  fx.start();
}

init();
