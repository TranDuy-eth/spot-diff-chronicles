import { CaseAudio } from './audio.js';
import { Investigation, MAX_HINTS, caseNumber, formatTime } from './gameplay.js';
import { connectInput } from './input.js';
import { ComparisonRenderer } from './renderer.js';
import { cases } from './scenes.js';

const byId = id => document.getElementById(id);
const archive = byId('archive');
const canvases = [byId('original'), byId('altered')];
const dialog = byId('case-dialog');
const sound = new CaseAudio();
const game = new Investigation((event, value) => sound.play(event, value));
const renderer = new ComparisonRenderer(canvases, !matchMedia('(prefers-reduced-motion: reduce)').matches);
let previousFrame = performance.now();
let openModal = null;
let displayedCase = -1;
let previousFound = -1;

function leavePreview() {
  if (!game.preview) return;
  game.preview = false;
  previousFrame = performance.now();
}

function button(text, className, click) {
  const element = document.createElement('button');
  element.className = className;
  element.textContent = text;
  element.addEventListener('click', click);
  return element;
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function setText(id, text) {
  const node = byId(id);
  if (node.textContent !== text) node.textContent = text;
}

function selectCase(index) {
  sound.unlock();
  game.start(index);
  previousFrame = performance.now();
  syncDialog();
  canvases[0].focus({ preventScroll: true });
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
    game.radar(performance.now());
  },
  loupe() {
    if (game.modal) return;
    leavePreview();
    game.loupe = !game.loupe;
    if (game.loupe) game.cursor.visible = true;
  },
  audio() { sound.toggle(); },
  restart() { selectCase(game.index); },
  next() { selectCase(game.index + 1); },
  select: selectCase,
};

const tabs = cases.map((scene, index) => {
  const tab = button('', 'case-tab', () => selectCase(index));
  tab.append(element('span', caseNumber(index), 'case-number'), element('span', scene.shortTitle));
  tab.setAttribute('aria-label', `Case ${caseNumber(index)}, ${scene.title}`);
  byId('case-strip').append(tab);
  return tab;
});

function updateHud() {
  const total = game.scene.differences.length;
  if (displayedCase !== game.index) {
    displayedCase = game.index;
    previousFound = -1;
    setText('case-code', `CASE ${caseNumber(game.index)} / ${game.scene.region}`);
    setText('case-title', game.scene.title);
    setText('case-brief', game.scene.briefing);
    tabs.forEach((tab, index) => tab.setAttribute('aria-current', String(index === game.index)));
    byId('case-progress').replaceChildren(...Array.from({ length: total }, () => document.createElement('i')));
  }
  const found = game.found.size;
  if (previousFound !== found) {
    previousFound = found;
    setText('found', `FOUND ${found} / ${total}`);
    setText('remaining', `${game.remaining} REMAINING`);
    [...byId('case-progress').children].forEach((pip, index) => pip.classList.toggle('found', index < found));
  }
  archive.dataset.urgency = game.time < 25 ? 'critical' : game.time < 45 ? 'amber' : 'calm';
  archive.toggleAttribute('data-preview', game.preview);
  setText('clock', formatTime(game.time));
  byId('timer-fill').style.width = `${game.time / game.scene.seconds * 100}%`;
  setText('score', String(game.score).padStart(4, '0'));
  setText('combo', `×${game.multiplier} STREAK`);
  setText('hint-count', `${game.hints}/${MAX_HINTS}`);
  byId('hint').disabled = !game.hints || Boolean(game.hint) || game.phase !== 'playing';
  byId('loupe').setAttribute('aria-pressed', String(game.loupe));
  byId('audio').setAttribute('aria-pressed', String(sound.enabled));
  setText('audio-icon', sound.enabled ? '♫' : '♪');
  setText('audio-label', sound.enabled ? 'Sound on' : 'Sound off');
  setText('feedback', game.message);
  byId('feedback').dataset.tone = game.tone;
}

function buildArchive() {
  setText('dialog-kicker', 'PARALLAX / CASE ARCHIVE');
  setText('dialog-title', 'Select a case');
  setText('dialog-description', 'The plates are filed by difficulty. Press 1–5 to jump to any case.');
  const list = element('div', '', 'dialog-cases');
  cases.forEach((scene, index) => {
    const entry = button('', 'button dialog-case', () => selectCase(index));
    const status = game.completed.has(index) ? 'CLEARED' : `${scene.differences.length} CLUES`;
    entry.append(element('span', caseNumber(index), 'case-number'), element('span', scene.title), element('span', status, 'difficulty'));
    list.append(entry);
  });
  byId('dialog-content').replaceChildren(list);
  byId('dialog-actions').replaceChildren(button('Back to case', 'button', closeDialog));
}

function buildReport() {
  const won = game.modal === 'clear';
  const next = game.nextUnsolved();
  setText('dialog-kicker', `CASE ${caseNumber(game.index)} / ${game.scene.region}`);
  setText('dialog-title', won ? (next === null ? 'Archive complete' : 'Case cleared') : 'Time expired');
  setText('dialog-description', won
    ? `${game.scene.title} · All ${game.found.size} alterations documented.`
    : `${game.remaining} ${game.remaining === 1 ? 'alteration remains' : 'alterations remain'} in ${game.scene.title}.`);
  const report = element('div', '', 'report-grid');
  const stats = [
    ['FOUND', `${game.found.size} / ${game.scene.differences.length}`],
    ['TIME LEFT', formatTime(game.time)],
    ['SCORE', String(game.score).padStart(4, '0')],
  ];
  for (const [label, value] of stats) {
    const card = element('div', label, 'report-card');
    card.append(element('strong', value));
    report.append(card);
  }
  byId('dialog-content').replaceChildren(report);
  const options = [];
  if (won && next !== null) options.push(button(`Open case ${caseNumber(next)} →`, 'button primary', () => selectCase(next)));
  options.push(button(won ? 'Replay case' : 'Retry case', won && next !== null ? 'button' : 'button primary', actions.restart));
  options.push(button('Case archive', 'button', openArchive));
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
connectInput(canvases, game, actions);

const params = new URLSearchParams(location.search);
const previewTime = game.stagePreview(params, performance.now());
function frame(now) {
  const clock = game.preview ? previewTime : now;
  game.update(document.hidden ? 0 : Math.max(0, now - previousFrame) / 1000, clock);
  previousFrame = now;
  renderer.render(game, clock);
  updateHud();
  syncDialog();
  window.__shotReady = true;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
