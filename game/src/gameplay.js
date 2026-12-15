import { DIFFICULTY_TIERS } from './difficulty-sets.js';
import { FIND_DURATION, MISS_DURATION } from './find-markers.js';
import { HINT_DURATION, MAX_HINTS, rechargeHintOnStreak, triggerSectorHint } from './hint-compass.js';
import { WIDTH, HEIGHT } from './scene-art.js';
import { campaign, worlds } from './scenes.js';

const DEFAULT_MESSAGE = 'Inspect either plate.';
const MISS_PENALTY = 4;
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
export const caseNumber = index => String(index + 1).padStart(2, '0');
export const formatTime = time => {
  const seconds = Math.max(0, Math.ceil(time));
  return [Math.floor(seconds / 60), seconds % 60].map(part => String(part).padStart(2, '0')).join(':');
};

export function hitTestClue(clues, x, y) {
  let nearest = null;
  let distance = 1;
  for (const clue of clues) {
    const delta = ((x - clue.x) / clue.rx) ** 2 + ((y - clue.y) / clue.ry) ** 2;
    if (delta <= distance) {
      nearest = clue;
      distance = delta;
    }
  }
  return nearest;
}

export class Investigation {
  constructor(notify = () => {}) {
    this.notify = notify;
    this.completed = new Set();
    this.loupe = false;
    this.start(0, 0);
  }

  get world() { return worlds[this.round.worldIndex]; }
  get multiplier() { return clamp(this.streak, 1, 5); }
  get remaining() { return this.round.clues.length - this.found.size; }

  start(index, tier) {
    const worldIndex = (index + worlds.length) % worlds.length;
    const finalTier = (tier + DIFFICULTY_TIERS.length) % DIFFICULTY_TIERS.length;
    this.round = campaign[worldIndex * DIFFICULTY_TIERS.length + finalTier];
    this.phase = 'playing';
    this.modal = null;
    this.time = this.round.difficulty.seconds;
    this.found = new Map();
    this.latest = null;
    this.streak = 0;
    this.score = 0;
    this.hints = MAX_HINTS;
    this.recharge = 0;
    this.hintIndex = 0;
    this.hint = null;
    this.miss = null;
    this.message = DEFAULT_MESSAGE;
    this.tone = '';
    this.cursor = { x: WIDTH / 2, y: HEIGHT / 2, visible: this.loupe };
    this.preview = false;
  }

  nextRound() {
    const { worldIndex, tier } = this.round;
    return tier < DIFFICULTY_TIERS.length - 1 ? [worldIndex, tier + 1] : [(worldIndex + 1) % worlds.length, 0];
  }

  registerFind(clue, now, loud) {
    this.streak++;
    const base = clue.category === 'Reflection Lie' ? 56 : clue.category === 'Mechanism Angle' ? 48 : 40;
    const record = { clue, at: now, order: this.found.size + 1, multiplier: this.multiplier, points: base * this.multiplier };
    this.found.set(clue.id, record);
    this.score += record.points;
    if (this.hint?.id === clue.id) this.hint = null;
    if (!loud) return;
    this.latest = record;
    const recharged = rechargeHintOnStreak(this);
    this.message = recharged ? 'Compass charge restored.' : `+${record.points} · ${clue.label}`;
    this.tone = 'good';
    this.notify('find', record.multiplier);
  }

  inspect(x, y, now) {
    if (this.phase !== 'playing' || this.modal) return;
    const clue = hitTestClue(this.round.clues, x, y);
    if (!clue) {
      this.miss = { x, y, at: now };
      this.latest = null;
      this.time = Math.max(0, this.time - MISS_PENALTY);
      this.streak = this.recharge = 0;
      this.message = '−4s MISS';
      this.tone = 'miss';
      this.notify('miss');
      if (!this.time) this.finish(false);
      return;
    }
    if (this.found.has(clue.id)) return;
    this.registerFind(clue, now, true);
    if (!this.remaining) this.finish(true);
  }

  compass(now) {
    if (this.phase !== 'playing' || this.modal) return;
    const hint = triggerSectorHint(this, now);
    if (!hint) return;
    this.message = hint.label;
    this.tone = 'hint';
    this.notify('hint');
  }

  finish(won) {
    this.phase = this.modal = won ? 'clear' : 'timeout';
    this.hint = null;
    if (won) {
      if (this.round.id !== 'exhibition') this.completed.add(this.round.id);
      this.score += Math.ceil(this.time) * 5;
      this.notify('clear');
    }
  }

  update(elapsed, now) {
    if (this.miss && now - this.miss.at >= MISS_DURATION) this.miss = null;
    if (this.latest && now - this.latest.at >= FIND_DURATION) this.latest = null;
    if (this.hint && now - this.hint.at >= HINT_DURATION) {
      this.hint = null;
      if (this.tone === 'hint') {
        this.message = DEFAULT_MESSAGE;
        this.tone = '';
      }
    }
    if (this.phase !== 'playing' || this.modal || this.preview) return;
    const previous = Math.ceil(this.time);
    this.time = Math.max(0, this.time - elapsed);
    const seconds = Math.ceil(this.time);
    if (seconds !== previous && seconds > 0 && seconds <= 19) this.notify('tick', seconds);
    if (!this.time) this.finish(false);
  }

  move(x, y, visible = true) {
    this.cursor = { x: clamp(x, 0, WIDTH), y: clamp(y, 0, HEIGHT), visible };
  }

  stagePreview(params, now) {
    const number = (key, fallback, low, high) => {
      const parsed = Number(params.get(key) ?? fallback);
      return Number.isInteger(parsed) ? clamp(parsed, low, high) : fallback;
    };
    const flag = key => params.get(key) === '1';
    const mapTier = DIFFICULTY_TIERS.findIndex(({ numeral }) => numeral === params.get('set')?.toUpperCase());
    this.start(number('case', 1, 1, worlds.length) - 1,
      mapTier < 0 ? number('set', 1, 1, DIFFICULTY_TIERS.length) - 1 : mapTier);
    this.preview = flag('shot');
    if (this.preview && flag('cover') && this.round.id === '1-1') {
      this.round = { ...this.round, id: 'exhibition', clues: this.world.differences.slice(0, 12) };
    }
    const modal = params.get('modal');
    const count = modal === 'clear' ? this.round.clues.length : number('found', 0, 0, this.round.clues.length);
    this.time = number('time', this.time, 0, this.time);
    for (const [i, clue] of this.round.clues.slice(0, count).entries()) {
      const latest = flag('latest') && i === count - 1;
      this.registerFind(clue, now - (latest ? 190 : 1600), latest);
    }
    if (flag('hint') && this.remaining) this.compass(now - 1000);
    this.loupe = flag('loupe');
    if (this.loupe) {
      const clue = this.round.clues[count + Number(flag('hint'))] ?? this.round.clues[0];
      this.move(clue.x, clue.y);
    }
    if (flag('miss')) {
      this.miss = { x: 324, y: 320, at: now - 310 };
      this.streak = this.recharge = 0;
      this.message = '−4s MISS';
      this.tone = 'miss';
    }
    if (!this.remaining) this.finish(true);
    else if (!this.time || modal === 'timeout') {
      this.time = 0;
      this.finish(false);
    } else if (modal === 'select') this.modal = 'select';
    return now;
  }
}
