import { HEIGHT, WIDTH } from './scene-art.js';

export const MAX_HINTS = 3;
export const RECHARGE_STREAK = 4;
export const HINT_DURATION = 4300;

export function triggerSectorHint(game, now) {
  if (!game.hints || game.hint) return null;
  const options = game.round.clues.filter(clue => !game.found.has(clue.id));
  if (!options.length) return null;
  const clue = options[game.hintIndex++ % options.length];
  // Quantized sectors deliberately keep the beam away from the exact hit center.
  const x = Math.round((clue.x - 54) / 92) * 92 + 54;
  const y = Math.round((clue.y - 51) / 79) * 79 + 51;
  const quadrant = (clue.y < HEIGHT / 2 ? 'N' : 'S') + (clue.x < WIDTH / 2 ? 'W' : 'E');
  game.hints--;
  game.hint = { id: clue.id, x, y, label: `SECTOR ${quadrant} · ${clue.category}`, at: now };
  return game.hint;
}

export function rechargeHintOnStreak(game) {
  if (game.hints === MAX_HINTS) return false;
  game.recharge++;
  if (game.recharge < RECHARGE_STREAK) return false;
  game.recharge = 0;
  game.hints++;
  return true;
}

export function drawThermalHintSweep(c, hint, age, animate) {
  const phase = animate ? Math.max(0, age) / 560 : 1.3;
  const x = hint.x + Math.sin(phase) * 8;
  const y = hint.y + Math.cos(phase * .81) * 6;
  const radius = 85;
  const alpha = Math.max(.05, Math.min(1, (HINT_DURATION - age) / 490));
  c.save();
  c.globalAlpha = alpha;
  const heat = c.createRadialGradient(x, y, 4, x, y, radius + 9);
  heat.addColorStop(0, '#ffd17045');
  heat.addColorStop(.55, '#f3a74429');
  heat.addColorStop(1, '#eeb35d00');
  c.fillStyle = heat;
  c.fillRect(x - 94, y - 94, 188, 188);
  c.translate(x, y);
  c.strokeStyle = '#ffd88cb8';
  c.lineWidth = 1.35;
  for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    c.beginPath();
    c.moveTo(dx * 56, dy * 53);
    c.lineTo(dx * 72, dy * 53);
    c.lineTo(dx * 72, dy * 38);
    c.stroke();
  }
  c.rotate(Math.sin(phase * .88) * .71 - .75);
  const beam = c.createConicGradient(-.36, 0, 0);
  beam.addColorStop(0, '#ffd88300');
  beam.addColorStop(.10, '#ffd88342');
  beam.addColorStop(.12, '#ffe1a90b');
  beam.addColorStop(1, '#ffd88300');
  c.beginPath();
  c.moveTo(0, 0);
  c.arc(0, 0, radius, -.36, .43);
  c.closePath();
  c.fillStyle = beam;
  c.fill();
  c.beginPath();
  c.arc(0, 0, radius, -.34, .41);
  c.strokeStyle = '#ffca746a';
  c.stroke();
  c.restore();
  c.save();
  c.globalAlpha = alpha;
  c.font = 'bold 9.5px Consolas, monospace';
  const textWidth = c.measureText(hint.label).width + 18;
  const left = Math.min(WIDTH - textWidth - 8, Math.max(8, x - textWidth / 2));
  const top = Math.max(12, Math.min(HEIGHT - 26, y - 69));
  c.fillStyle = '#30271ce8';
  c.fillRect(left, top, textWidth, 15);
  c.strokeStyle = '#be9257';
  c.strokeRect(left + .5, top + .5, textWidth - 1, 14);
  c.fillStyle = '#ffe2a7';
  c.textAlign = 'center';
  c.fillText(hint.label, left + textWidth / 2, top + 11);
  c.restore();
}
