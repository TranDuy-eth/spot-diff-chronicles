import { HINT_DURATION, MISS_DURATION } from './gameplay.js';
import { HEIGHT, TAU, WIDTH } from './scene-art.js';
import { renderScene } from './scenes.js';

const SCALE = 2;
const TEAL = '#91ffdc';
const DARK = '#153038';

function ring(c, x, y, rx, ry, color, width) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, TAU);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}

function marker(c, clue, age, animate) {
  const { x, y } = clue;
  const rx = Math.max(13, clue.rx + 2);
  const ry = Math.max(12, Math.min(clue.ry + 2, 31));
  const settle = animate ? Math.max(0, 1 - age / 280) : 0;
  const spread = 8 * settle;
  ring(c, x, y, rx + spread, ry + spread, '#11353de0', 5);
  ring(c, x, y, rx + spread, ry + spread, TEAL, 2);
  ring(c, x, y, rx + spread + 4, ry + spread + 4, '#b0ffe6a6', .9);
  const bx = x + rx * .72, by = y - ry * .72;
  c.beginPath();
  c.arc(bx, by, 7.8, 0, TAU);
  c.fillStyle = TEAL;
  c.fill();
  c.lineWidth = 1.4;
  c.strokeStyle = DARK;
  c.stroke();
  c.beginPath();
  c.moveTo(bx - 3.4, by + .1);
  c.lineTo(bx - .9, by + 2.6);
  c.lineTo(bx + 3.8, by - 2.6);
  c.lineWidth = 1.7;
  c.stroke();
  if (!animate || age >= 720) return;
  c.save();
  c.globalAlpha = Math.max(0, 1 - age / 720);
  for (let i = 0; i < 15; i++) {
    const angle = i * TAU / 15 + .2;
    const distance = 15 + age * (.032 + (i % 4) * .023);
    const px = x + Math.cos(angle) * (distance + rx * .46);
    const py = y + Math.sin(angle) * (distance + ry * .46);
    c.fillStyle = i % 3 ? TEAL : '#ffdfa4';
    c.fillRect(px, py, i % 2 ? 2 : 3.5, i % 2 ? 2 : 3.5);
  }
  c.restore();
}

function radar(c, hint, age, animate) {
  const { clue } = hint;
  const size = Math.max(31, Math.min(55, Math.max(clue.rx, clue.ry) + 12));
  const cycle = animate ? (age % 1150) / 1150 : .45;
  c.save();
  c.globalAlpha = Math.min(1, (HINT_DURATION - age) / 330);
  const light = c.createRadialGradient(clue.x, clue.y, 0, clue.x, clue.y, size + 15);
  light.addColorStop(0, '#ffd7883b');
  light.addColorStop(1, '#ffd78800');
  c.fillStyle = light;
  c.fillRect(clue.x - size - 15, clue.y - size - 15, (size + 15) * 2, (size + 15) * 2);
  c.setLineDash([5, 5]);
  ring(c, clue.x, clue.y, size, size, '#211d25b8', 4);
  ring(c, clue.x, clue.y, size, size, '#ffe2a2', 1.6);
  c.setLineDash([]);
  c.globalAlpha *= 1 - cycle;
  ring(c, clue.x, clue.y, size * (.66 + cycle * .58), size * (.66 + cycle * .58), '#fff0b7', 2.1);
  c.restore();
}

function missRipple(c, miss, age, animate) {
  const progress = animate ? Math.max(0, Math.min(1, age / MISS_DURATION)) : .24;
  c.save();
  c.globalAlpha = 1 - progress;
  const radius = 9 + progress * 30;
  ring(c, miss.x, miss.y, radius + 4, radius + 4, '#46232a', 3.5);
  ring(c, miss.x, miss.y, radius, radius, '#ff808d', 2.5);
  c.font = 'bold 14px Consolas, monospace';
  c.textAlign = 'center';
  c.strokeStyle = '#40252b';
  c.lineWidth = 3;
  const y = Math.max(16, miss.y - radius - 5);
  c.strokeText('−5s', miss.x, y);
  c.fillStyle = '#ffc1be';
  c.fillText('−5s', miss.x, y);
  c.restore();
}

function crosshair(c, x, y, size) {
  const draw = (color, width) => {
    c.beginPath();
    for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
      c.moveTo(x + dx * (size - 5), y + dy * (size - 5));
      c.lineTo(x + dx * size, y + dy * size);
    }
    c.lineWidth = width;
    c.strokeStyle = color;
    c.stroke();
  };
  draw('#172435', 3.3);
  draw('#fff4cc', 1.5);
}

function magnifier(c, artwork, x, y) {
  const radius = 53;
  const boxX = Math.max(radius + 8, Math.min(WIDTH - radius - 8, x + (x > WIDTH * .72 ? -77 : 77)));
  const boxY = Math.max(radius + 8, Math.min(HEIGHT - radius - 8, y));
  c.save();
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(boxX, boxY);
  c.strokeStyle = '#ffe5a4d9';
  c.lineWidth = 1.4;
  c.stroke();
  c.beginPath();
  c.arc(boxX, boxY, radius, 0, TAU);
  c.fillStyle = '#15252f';
  c.fill();
  c.clip();
  c.drawImage(artwork, boxX - x * 2, boxY - y * 2, WIDTH * 2, HEIGHT * 2);
  crosshair(c, boxX, boxY, 11);
  c.restore();
  ring(c, boxX, boxY, radius + 2, radius + 2, '#102631', 6);
  ring(c, boxX, boxY, radius, radius, '#ffe5a4', 2.2);
  c.fillStyle = '#18333b';
  c.fillRect(boxX - 13, boxY + 43, 26, 14);
  c.fillStyle = '#ffe5a4';
  c.font = 'bold 10px Consolas, monospace';
  c.textAlign = 'center';
  c.fillText('2×', boxX, boxY + 53);
}

export class ComparisonRenderer {
  constructor(canvases, animate) {
    this.animate = animate;
    this.index = -1;
    this.lastStillFrame = '';
    this.plates = canvases.map(canvas => {
      const art = document.createElement('canvas');
      canvas.width = art.width = WIDTH * SCALE;
      canvas.height = art.height = HEIGHT * SCALE;
      const context = canvas.getContext('2d', { alpha: false });
      context.scale(SCALE, SCALE);
      const artwork = art.getContext('2d', { alpha: false });
      artwork.scale(SCALE, SCALE);
      return { context, art, artwork };
    });
  }

  render(game, now) {
    const { x, y, visible } = game.cursor;
    const newFind = [...game.found.values()].some(foundAt => now - foundAt < 720);
    const motion = this.animate && (newFind || game.hint || game.misses.length);
    const stillFrame = JSON.stringify([game.index, [...game.found.keys()], game.hint?.clue.id,
      game.misses.length, game.loupe, visible, visible || game.loupe ? [x, y] : null]);
    if (!motion && stillFrame === this.lastStillFrame) return;
    this.lastStillFrame = motion ? '' : stillFrame;
    if (this.index !== game.index) {
      this.index = game.index;
      this.plates.forEach(({ artwork }, index) => renderScene(artwork, game.index, Boolean(index)));
    }
    for (const { context, art } of this.plates) {
      context.drawImage(art, 0, 0, WIDTH, HEIGHT);
      for (const clue of game.scene.differences) {
        if (game.found.has(clue.id)) marker(context, clue, now - game.found.get(clue.id), this.animate);
      }
      if (game.hint) radar(context, game.hint, now - game.hint.at, this.animate);
      for (const miss of game.misses) missRipple(context, miss, now - miss.at, this.animate);
      if (visible) crosshair(context, x, y, 15);
      if (game.loupe) magnifier(context, art, x, y);
    }
  }
}
