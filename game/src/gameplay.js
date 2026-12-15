import { cases } from './scenes.js';
import { WIDTH, HEIGHT } from './scene-art.js';

export const HINT_DURATION = 3500;
export const MAX_HINTS = 3;
export const MISS_DURATION = 780;
const DEFAULT_MESSAGE = 'Click either image to inspect a difference.';

export const caseNumber = index => String(index + 1).padStart(2, '0');
export const formatTime = seconds => {
  const rounded = Math.max(0, Math.ceil(seconds));
  return [Math.floor(rounded / 60), rounded % 60].map(part => String(part).padStart(2, '0')).join(':');
};

function hitDistance(clue, x, y) {
  return ((x - clue.x) / clue.rx) ** 2 + ((y - clue.y) / clue.ry) ** 2;
}

export class Investigation {
  constructor(notify) {
    this.notify = notify;
    this.completed = new Set();
    this.modal = null;
    this.loupe = false;
    this.start(0);
  }

  get scene() { return cases[this.index]; }
  get multiplier() { return Math.min(4, 1 + Math.max(0, this.streak - 1)); }
  get remaining() { return this.scene.differences.length - this.found.size; }

  start(index) {
    this.index = (index + cases.length) % cases.length;
    this.phase = 'playing';
    this.modal = null;
    this.time = this.scene.seconds;
    this.found = new Map();
    this.streak = 0;
    this.score = 0;
    this.hints = MAX_HINTS;
    this.hintIndex = 0;
    this.hint = null;
    this.misses = [];
    this.message = DEFAULT_MESSAGE;
    this.tone = '';
    this.cursor = { x: WIDTH / 2, y: HEIGHT / 2, visible: false };
    this.preview = false;
  }

  nextUnsolved() {
    for (let offset = 1; offset <= cases.length; offset++) {
      const index = (this.index + offset) % cases.length;
      if (!this.completed.has(index)) return index;
    }
    return null;
  }

  messageWithTone(message, tone = '') {
    this.message = message;
    this.tone = tone;
  }

  inspect(x, y, now) {
    if (this.phase !== 'playing' || this.modal) return;
    let nearest = null;
    let distance = 1;
    for (const clue of this.scene.differences) {
      const localDistance = hitDistance(clue, x, y);
      if (localDistance <= distance) {
        nearest = clue;
        distance = localDistance;
      }
    }
    if (!nearest) {
      this.misses.push({ x, y, at: now });
      this.streak = 0;
      this.time = Math.max(0, this.time - 5);
      this.messageWithTone('No difference here. −5 seconds.', 'miss');
      this.notify('miss');
      if (this.time === 0) this.finish(false);
      return;
    }
    if (this.found.has(nearest.id)) {
      this.messageWithTone('That clue is already marked.');
      return;
    }
    this.found.set(nearest.id, now);
    if (this.hint?.clue === nearest) this.hint = null;
    this.streak++;
    this.score += 100 * this.multiplier;
    this.messageWithTone(`${nearest.label} found. +${100 * this.multiplier}`, 'good');
    this.notify('find', this.multiplier);
    if (!this.remaining) this.finish(true);
  }

  radar(now) {
    if (this.phase !== 'playing' || this.modal || !this.hints || this.hint) return;
    const options = this.scene.differences.filter(clue => !this.found.has(clue.id));
    this.hint = { clue: options[this.hintIndex++ % options.length], at: now };
    this.hints--;
    this.messageWithTone('Radar pulse active on both plates.', 'good');
    this.notify('hint');
  }

  finish(won) {
    this.phase = won ? 'clear' : 'timeout';
    this.modal = this.phase;
    this.hint = null;
    if (won) {
      this.completed.add(this.index);
      this.score += Math.ceil(this.time) * 5;
      this.notify('clear');
    }
  }

  update(elapsed, now) {
    this.misses = this.misses.filter(miss => now - miss.at < MISS_DURATION);
    if (this.hint && now - this.hint.at >= HINT_DURATION) {
      this.hint = null;
      if (this.message.startsWith('Radar')) this.messageWithTone(DEFAULT_MESSAGE);
    }
    if (this.phase !== 'playing' || this.modal || this.preview) return;
    const previous = Math.ceil(this.time);
    this.time = Math.max(0, this.time - elapsed);
    const seconds = Math.ceil(this.time);
    if (seconds !== previous && seconds > 0 && seconds <= 15) this.notify('tick', seconds);
    if (!this.time) this.finish(false);
  }

  move(x, y, visible = true) {
    this.cursor.x = Math.max(0, Math.min(WIDTH, x));
    this.cursor.y = Math.max(0, Math.min(HEIGHT, y));
    this.cursor.visible = visible;
  }

  stagePreview(params, now) {
    const number = (key, fallback, limit) => {
      const parsed = Number.parseInt(params.get(key), 10);
      return Number.isFinite(parsed) ? Math.min(limit, Math.max(0, parsed)) : fallback;
    };
    this.start(Math.max(1, number('case', 1, cases.length)) - 1);
    this.preview = params.get('shot') === '1';
    const modal = params.get('modal');
    const count = modal === 'clear' ? this.scene.differences.length : number('found', 0, this.scene.differences.length);
    this.time = number('time', this.time, this.scene.seconds);
    for (const clue of this.scene.differences.slice(0, count)) {
      this.found.set(clue.id, now - 1500);
      this.streak++;
      this.score += 100 * this.multiplier;
    }
    this.loupe = params.get('loupe') === '1';
    const target = this.scene.differences[count] ?? this.scene.differences[0];
    if (params.get('hint') === '1' && this.remaining) {
      this.hints--;
      this.hint = { clue: target, at: now - 600 };
      this.messageWithTone('Radar pulse active on both plates.', 'good');
    }
    if (this.loupe) {
      const focus = this.hint ? this.scene.differences[count + 1] ?? this.scene.differences[0] : target;
      this.move(focus.x, focus.y);
    }
    if (!this.remaining) this.finish(true);
    else if (!this.time || modal === 'timeout') {
      this.time = 0;
      this.finish(false);
    } else if (modal === 'select') this.modal = 'select';
    return now;
  }
}
