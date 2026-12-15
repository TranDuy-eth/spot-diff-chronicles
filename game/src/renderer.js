import { drawLatestFindCallout, drawMissPenaltyRipple, drawSatisfyingFindMark } from './find-markers.js';
import { drawThermalHintSweep } from './hint-compass.js';
import { HEIGHT, TAU, WIDTH } from './scene-art.js';
import { renderScene } from './scenes.js';
import { drawFramePressureVignette } from './time-pressure.js';

const SCALE = 2;
const ZOOM = 2.2;

function crosshair(c, x, y, size) {
  c.save();
  c.beginPath();
  for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
    c.moveTo(x + dx * (size - 5), y + dy * (size - 5));
    c.lineTo(x + dx * size, y + dy * size);
  }
  c.lineWidth = 3;
  c.strokeStyle = '#132632';
  c.stroke();
  c.lineWidth = 1.4;
  c.strokeStyle = '#ffefd0';
  c.stroke();
  c.restore();
}

function drawLoupe(c, art, x, y, aspectCorrection) {
  const radius = 51;
  const height = radius * aspectCorrection;
  const shift = x > WIDTH * .71 ? -70 : 70;
  const lensX = Math.max(radius + 9, Math.min(WIDTH - radius - 9, x + shift));
  const lensY = Math.max(height + 11, Math.min(HEIGHT - height - 11, y));
  c.save();
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(lensX, lensY);
  c.strokeStyle = '#f2cc85';
  c.lineWidth = 1.2;
  c.stroke();
  c.beginPath();
  c.ellipse(lensX, lensY, radius, height, 0, 0, TAU);
  c.fillStyle = '#192d37';
  c.fill();
  c.save();
  c.clip();
  c.drawImage(art, lensX - x * ZOOM, lensY - y * ZOOM, WIDTH * ZOOM, HEIGHT * ZOOM);
  crosshair(c, lensX, lensY, 10);
  c.restore();
  c.beginPath();
  c.ellipse(lensX, lensY, radius, height, 0, 0, TAU);
  c.strokeStyle = '#112931';
  c.lineWidth = 5;
  c.stroke();
  c.strokeStyle = '#f6d196';
  c.lineWidth = 2.15;
  c.stroke();
  c.fillStyle = '#203437';
  c.fillRect(lensX - 17, lensY + height - 7, 34, 12);
  c.fillStyle = '#ffe4a9';
  c.font = 'bold 9px Consolas, monospace';
  c.textAlign = 'center';
  c.fillText('2.2×', lensX, lensY + height + 2);
  c.restore();
}

export class ComparisonRenderer {
  constructor(canvases, animate) {
    this.animate = animate;
    this.artRound = null;
    this.composition = '';
    this.plates = canvases.map(canvas => {
      const art = document.createElement('canvas');
      canvas.width = art.width = WIDTH * SCALE;
      canvas.height = art.height = HEIGHT * SCALE;
      const context = canvas.getContext('2d', { alpha: false });
      const artwork = art.getContext('2d', { alpha: false });
      context.scale(SCALE, SCALE);
      artwork.scale(SCALE, SCALE);
      return { canvas, context, art, artwork };
    });
  }

  render(game, urgency, now) {
    const { round, cursor, latest, miss, hint, loupe } = game;
    const { x, y, visible } = cursor;
    const aspectCorrection = this.plates[0].canvas.clientWidth * HEIGHT / (this.plates[0].canvas.clientHeight * WIDTH) || 1;
    const motion = this.animate && !game.preview && (latest || miss || hint || urgency.name === 'critical');
    const composition = JSON.stringify([round.id, game.found.size, latest?.at, miss?.at, hint?.at, urgency.name, aspectCorrection,
      loupe, visible, (visible || loupe) && [x, y, aspectCorrection]]);
    if (!motion && composition === this.composition) return;
    this.composition = motion ? '' : composition;
    if (this.artRound !== round) {
      this.artRound = round;
      this.plates.forEach(({ artwork }, index) => renderScene(artwork, round.worldIndex, index ? round.clues : []));
    }
    this.plates.forEach(({ context, art }, index) => {
      context.drawImage(art, 0, 0, WIDTH, HEIGHT);
      drawFramePressureVignette(context, urgency, now, this.animate && !game.preview);
      if (hint) drawThermalHintSweep(context, hint, now - hint.at, this.animate);
      for (const find of game.found.values()) {
        drawSatisfyingFindMark(context, find.clue, find, now - find.at,
          find === latest && (this.animate || game.preview), round.clues, aspectCorrection);
      }
      if (miss) drawMissPenaltyRipple(context, miss, now - miss.at, this.animate, aspectCorrection);
      if (visible) crosshair(context, x, y, 12);
      if (loupe) drawLoupe(context, art, x, y, aspectCorrection);
      if (latest && index === 1) drawLatestFindCallout(context, latest.clue, latest, now - latest.at, this.animate, aspectCorrection);
    });
  }
}
