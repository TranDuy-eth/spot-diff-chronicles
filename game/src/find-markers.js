import { HEIGHT, TAU, WIDTH } from './scene-art.js';

export const MISS_DURATION = 1000;
export const FIND_DURATION = 1350;
const MINT = '#a0f2cc';
const GOLD = '#f4cf8b';
const OUTLINE = '#142a2d';

function arc(c, x, y, rx, ry, start, end, color, width) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, start, end);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}

function badge(c, x, y, w, h, border, fill) {
  c.beginPath();
  c.roundRect(x, y, w, h, 3.5);
  c.fillStyle = fill;
  c.fill();
  c.strokeStyle = border;
  c.lineWidth = 1;
  c.stroke();
}

export function drawSatisfyingFindMark(c, clue, find, age, active, nearbyClues, aspectCorrection) {
  const { x, y } = clue;
  const close = nearbyClues.some(other => other !== clue && Math.hypot(x - other.x, y - other.y) < 32);
  const rx = Math.max(8, Math.min(close ? 9.5 : 17, clue.rx * .72));
  const ry = Math.max(6.5, Math.min(close ? 7.5 : 13, clue.ry * .7));
  c.save();
  c.translate(x, y);
  c.scale(1, aspectCorrection);
  c.translate(-x, -y);
  for (const start of [.26, Math.PI + .26]) {
    arc(c, x, y, rx, ry, start, start + 2.62, OUTLINE, 3.6);
    arc(c, x, y, rx, ry, start, start + 2.62, MINT, 1.45);
    arc(c, x, y, rx + 2.8, ry + 2.8, start + .25, start + 2.35, GOLD, .95);
  }
  const neighbors = nearbyClues.filter(other => other !== clue && Math.hypot(x - other.x, y - other.y) < 48);
  const badgeWidth = find.order > 9 ? 20 : 16;
  const placements = [[1, -1], [-1, -1], [1, 1], [-1, 1]].map(([dx, dy]) => {
    const bx = x + dx * (rx + 5), by = y + dy * (ry + 4);
    const score = Math.min(90, ...neighbors.map(other => Math.hypot(bx - other.x, by - other.y)));
    return { bx, by, score: bx < 12 || bx > WIDTH - 12 || by < 9 || by > HEIGHT - 9 ? -1 : score };
  });
  const { bx, by } = placements.reduce((best, point) => point.score > best.score ? point : best);
  badge(c, bx - badgeWidth / 2, by - 6, badgeWidth, 12, GOLD, active ? GOLD : '#143637ed');
  c.font = 'bold 9px Consolas, monospace';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = active ? '#302626' : '#eff0c6';
  c.fillText(`#${find.order}`, bx, by + .3);
  if (active && age < 720) {
    const pops = Math.max(0, age) / 720;
    c.globalAlpha = 1 - pops;
    arc(c, x, y, rx + 3 + pops * 35, ry + 3 + pops * 28, 0, TAU, GOLD, 1.4);
    for (let i = 0; i < 23; i++) {
      const angle = i * TAU / 23 + .24;
      const vx = Math.cos(angle), vy = Math.sin(angle);
      const distance = i % 4 * 4 + 23 + pops * (26 + i % 7 * 4);
      const px = x + vx * distance, py = y + vy * distance * .76;
      c.strokeStyle = i % 4 ? '#ffe4a3' : MINT;
      c.lineWidth = i % 3 ? 1.5 : 2.4;
      c.beginPath();
      c.moveTo(px, py);
      c.lineTo(px + vx * (3 + i % 5), py + vy * (2 + i % 3));
      c.stroke();
    }
  }
  c.restore();
}

export function drawLatestFindCallout(c, clue, find, age, animate, aspectCorrection) {
  const alpha = Math.max(0, Math.min(1, (FIND_DURATION - age) / 280));
  if (!alpha) return;
  const headline = `+${find.points} · ${clue.label}`;
  c.save();
  c.translate(0, clue.y);
  c.scale(1, aspectCorrection);
  c.translate(0, -clue.y);
  c.globalAlpha = alpha;
  c.font = 'bold 12px Consolas, monospace';
  const width = Math.max(143, c.measureText(headline).width + 22);
  const x = Math.max(10, Math.min(WIDTH - width - 10, clue.x - width * .5));
  const drift = animate ? Math.min(14, Math.max(0, age) * .019) : 8;
  const y = clue.y < 64 ? clue.y + 29 + drift : clue.y - 48 - drift;
  badge(c, x, y, width, 30, GOLD, '#202d2af5');
  c.fillStyle = GOLD;
  c.fillText(headline, x + 10, y + 12);
  c.font = 'bold 8.5px Consolas, monospace';
  c.fillStyle = MINT;
  c.fillText(`${clue.category.toUpperCase()}  ·  x${find.multiplier}`, x + 10, y + 24);
  c.restore();
}

export function drawMissPenaltyRipple(c, miss, age, animate, aspectCorrection) {
  const progress = animate ? Math.max(0, Math.min(1, age / MISS_DURATION)) : .28;
  const radius = 12 + progress * 47;
  c.save();
  c.translate(miss.x, miss.y);
  c.scale(1, aspectCorrection);
  c.translate(-miss.x, -miss.y);
  c.globalAlpha = 1 - progress * .87;
  arc(c, miss.x, miss.y, radius, radius, 0, TAU, '#52273e', 4);
  arc(c, miss.x, miss.y, radius, radius, 0, TAU, '#ff7a84', 2);
  arc(c, miss.x, miss.y, radius * .7, radius * .7, 0, TAU, '#ff9a89', 1);
  const x = Math.min(WIDTH - 48, Math.max(48, miss.x));
  const y = Math.max(16, miss.y - radius - 6);
  badge(c, x - 35, y - 12, 70, 17, '#ff8991', '#542834ee');
  c.font = 'bold 11px Consolas, monospace';
  c.textAlign = 'center';
  c.fillStyle = '#ffdfce';
  c.fillText('−4s MISS', x, y);
  c.restore();
}
