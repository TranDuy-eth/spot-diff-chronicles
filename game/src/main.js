import { CaseAudio } from './audio.js';
import { DIFFICULTY_TIERS } from './difficulty-sets.js';
import { Investigation, caseNumber, formatTime } from './gameplay.js';
import { MAX_HINTS, RECHARGE_STREAK } from './hint-compass.js';
import { connectInput } from './input.js';
import { ComparisonRenderer } from './renderer.js';
import { campaign, worlds } from './scenes.js';
import { computeFrameUrgency, drawEscapementTimerGauge } from './time-pressure.js';

const byId = id => document.getElementById(id);
const archive = byId('archive');
const dialog = byId('case-dialog');
const plates = [byId('original'), byId('altered')];
const gauge = byId('escapement').getContext('2d');
gauge.scale(2, 2);
const sound = new CaseAudio();
const game = new Investigation((event, value) => sound.play(event, value));
const renderer = new ComparisonRenderer(plates, !matchMedia('(prefers-reduced-motion: reduce)').matches);
let previousFrame = performance.now();
let openModal = null;
let displayedRound = null;
let previousFound = -1;
let previousGauge = '';

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(text, className, click) {
  const node = element('button', text, className);
  node.addEventListener('click', click);
  return node;
}

function setText(id, text) {
  const node = byId(id);
  if (node.textContent !== text) node.textContent = text;
}

function selectRound(index, tier = game.round.tier) {
  sound.unlock();
  game.start(index, tier);
  previousFrame = performance.now();
  syncDialog();
  plates[0].focus({ preventScroll: true });
}

function leavePreview() {
  if (!game.preview) return;
  game.preview = false;
  previousFrame = performance.now();
}

const actions = {
  inspect(x, y) {
    leavePreview();
    sound.unlock();
    game.inspect(x, y, performance.now());
  },
  hint() {
    leavePreview();
    sound.unlock();
    game.compass(performance.now());
  },
  loupe() {
    if (game.modal) return;
    leavePreview();
    game.loupe = !game.loupe;
    if (game.loupe) game.cursor.visible = true;
  },
  audio() { sound.toggle(); },
  restart() { selectRound(game.round.worldIndex); },
  next() { selectRound(...game.nextRound()); },
  tier() { selectRound(game.round.worldIndex, game.round.tier + 1); },
  select: selectRound,
};

const worldTabs = worlds.map((world, index) => {
  const tab = button('', 'case-tab', () => selectRound(index));
  tab.append(element('span', caseNumber(index), 'case-number'), element('span', world.shortTitle));
  tab.setAttribute('aria-label', `World ${index + 1}, ${world.title}`);
  byId('case-strip').append(tab);
  return tab;
});

const tierTabs = DIFFICULTY_TIERS.map(({ numeral, name, count }, tier) => {
  const tab = button(numeral, 'button tier-button', () => selectRound(game.round.worldIndex, tier));
  tab.setAttribute('aria-label', `Set ${numeral}, ${name}, ${count} differences`);
  byId('tiers').append(tab);
  return tab;
});
byId('tiers').append(element('kbd', 'Tab', 'tier-key'));

function updateHud(urgency) {
  const { round, world } = game;
  const total = round.clues.length;
  if (displayedRound !== round) {
    displayedRound = round;
    previousFound = -1;
    setText('case-code', `WORLD ${caseNumber(round.worldIndex)} · ${world.region}`);
    setText('case-title', world.title);
    setText('set-code', `SET ${round.difficulty.numeral} · ${total} DIFFS`);
    setText('tier-name', round.id === 'exhibition' ? 'EXHIBITION' : round.difficulty.name.toUpperCase());
    worldTabs.forEach((tab, index) => tab.setAttribute('aria-current', String(index === round.worldIndex)));
    tierTabs.forEach((tab, index) => tab.setAttribute('aria-current', String(index === round.tier)));
    byId('case-progress').replaceChildren(...Array.from({ length: total }, () => document.createElement('i')));
  }
  const found = game.found.size;
  if (previousFound !== found) {
    previousFound = found;
    setText('found', `FOUND ${found} / ${total}`);
    setText('remaining', `${game.remaining} REMAINING`);
    [...byId('case-progress').children].forEach((pip, index) => pip.classList.toggle('found', index < found));
  }
  if (archive.dataset.urgency !== urgency.name) archive.dataset.urgency = urgency.name;
  const clock = formatTime(game.time);
  setText('clock', clock);
  const gaugeState = `${round.id}:${clock}:${urgency.name}`;
  if (previousGauge !== gaugeState) {
    previousGauge = gaugeState;
    drawEscapementTimerGauge(gauge, Math.ceil(game.time) / round.difficulty.seconds, urgency);
  }
  setText('score', String(game.score).padStart(4, '0'));
  setText('combo', `×${game.multiplier}`);
  const progress = game.hints < MAX_HINTS ? ` · ↻${game.recharge}/${RECHARGE_STREAK}` : '';
  setText('hint-count', `${game.hints}/${MAX_HINTS}${progress}`);
  const hintButton = byId('hint');
  hintButton.disabled = !game.hints || Boolean(game.hint) || game.phase !== 'playing';
  hintButton.toggleAttribute('data-active', Boolean(game.hint));
  byId('loupe').setAttribute('aria-pressed', String(game.loupe));
  byId('audio').setAttribute('aria-pressed', String(sound.enabled));
  setText('audio-label', sound.enabled ? 'Sound on' : 'Sound off');
  setText('feedback', game.hint?.label ?? game.message);
  byId('feedback').dataset.tone = game.hint ? 'hint' : game.tone;
}

function buildArchive() {
  setText('dialog-kicker', 'PARALLAX / WORLD ARCHIVE');
  setText('dialog-title', 'Choose a world');
  setText('dialog-description', 'Eight worlds, three forgery sets each. Use 1–8 to jump to a world.');
  const list = element('div', '', 'dialog-cases');
  worlds.forEach((world, index) => {
    const entry = button('', 'button dialog-case', () => selectRound(index));
    const clears = campaign.filter(round => round.worldIndex === index && game.completed.has(round.id)).length;
    entry.append(element('span', caseNumber(index), 'case-number'), element('span', world.shortTitle),
      element('span', `${clears}/3 SETS`, 'difficulty'));
    list.append(entry);
  });
  byId('dialog-content').replaceChildren(list);
  byId('dialog-actions').replaceChildren(button('Back to plate', 'button', closeDialog));
}

function buildReport() {
  const won = game.modal === 'clear';
  const complete = game.completed.size === campaign.length;
  setText('dialog-kicker', `WORLD ${caseNumber(game.round.worldIndex)} · SET ${game.round.difficulty.numeral}`);
  setText('dialog-title', won ? (complete ? 'Championship complete' : 'Set cleared') : 'Time expired');
  setText('dialog-description', won ? game.world.title : `${game.remaining} remaining in ${game.world.title}.`);
  const report = element('div', '', 'report-grid');
  for (const [label, value] of [['FOUND', `${game.found.size} / ${game.round.clues.length}`], ['SCORE', game.score],
    ['SETS CLEARED', `${game.completed.size} / ${campaign.length}`]]) {
    const card = element('div', label, 'report-card');
    card.append(element('strong', value));
    report.append(card);
  }
  byId('dialog-content').replaceChildren(report);
  const options = [];
  if (won && !complete) options.push(button('Next set →', 'button primary', actions.next));
  options.push(button(won ? 'Replay set' : 'Retry set', won && !complete ? 'button' : 'button primary', actions.restart));
  options.push(button('World archive', 'button', openArchive));
  byId('dialog-actions').replaceChildren(...options);
}

function syncDialog() {
  if (game.modal === openModal) return;
  openModal = game.modal;
  if (!openModal) {
    if (dialog.open) dialog.close();
    return;
  }
  if (openModal === 'select') buildArchive();
  else buildReport();
  if (!dialog.open) dialog.showModal();
  byId('dialog-actions').querySelector('button')?.focus({ preventScroll: true });
}

function closeDialog() {
  game.modal = null;
  previousFrame = performance.now();
  syncDialog();
}

function openArchive() {
  game.modal = 'select';
  syncDialog();
}

byId('case-select').addEventListener('click', openArchive);
byId('dialog-close').addEventListener('click', closeDialog);
dialog.addEventListener('cancel', event => {
  event.preventDefault();
  closeDialog();
});
byId('hint').addEventListener('click', actions.hint);
byId('loupe').addEventListener('click', actions.loupe);
byId('restart').addEventListener('click', actions.restart);
byId('audio').addEventListener('click', actions.audio);
window.addEventListener('pointerdown', () => sound.unlock(), { once: true });
window.addEventListener('keydown', () => sound.unlock(), { once: true });
document.addEventListener('visibilitychange', () => { previousFrame = performance.now(); });
connectInput(plates, game, actions);

const previewTime = game.stagePreview(new URLSearchParams(location.search), performance.now());
function frame(now) {
  const clock = game.preview ? previewTime : now;
  game.update(document.hidden ? 0 : Math.max(0, now - previousFrame) / 1000, clock);
  previousFrame = now;
  const urgency = computeFrameUrgency(game.time);
  renderer.render(game, urgency, clock);
  updateHud(urgency);
  syncDialog();
  window.__shotReady = true;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
