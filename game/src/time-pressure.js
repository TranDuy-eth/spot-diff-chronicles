import { HEIGHT, TAU, WIDTH } from './scene-art.js';

export function computeFrameUrgency(seconds) {
  if (seconds < 20) return { name: 'critical', bright: '#ff8c83', dim: '#9c454f' };
  if (seconds < 45) return { name: 'amber', bright: '#f6bd75', dim: '#917049' };
  return { name: 'calm', bright: '#a0dcc7', dim: '#527374' };
}

export function drawFramePressureVignette(c, urgency, now, animate) {
  if (urgency.name === 'calm') return;
  const critical = urgency.name === 'critical';
  const pulse = critical && animate ? .66 + .34 * Math.sin(now / 165 * Math.PI / 3) ** 4 : .83;
  c.save();
  c.globalAlpha = pulse;
  if (critical) {
    for (const [x, y, w, h, x2, y2] of [
      [0, 0, WIDTH, 45, 0, 45], [0, HEIGHT - 45, WIDTH, 45, 0, HEIGHT - 45],
      [0, 0, 49, HEIGHT, 49, 0], [WIDTH - 49, 0, 49, HEIGHT, WIDTH - 49, 0],
    ]) {
      const reversed = y === HEIGHT - 45 || x === WIDTH - 49;
      const fade = c.createLinearGradient(reversed && x ? WIDTH : x, reversed && y ? HEIGHT : y, x2, y2);
      fade.addColorStop(0, '#f5375278');
      fade.addColorStop(.48, '#e3324a36');
      fade.addColorStop(1, '#d9244400');
      c.fillStyle = fade;
      c.fillRect(x, y, w, h);
    }
  }
  const inset = critical ? 8 : 5;
  for (const [x, y, dx, dy] of [[inset, inset, 1, 1], [WIDTH - inset, inset, -1, 1],
    [inset, HEIGHT - inset, 1, -1], [WIDTH - inset, HEIGHT - inset, -1, -1]]) {
    c.beginPath();
    c.moveTo(x + dx * 22, y);
    c.lineTo(x, y);
    c.lineTo(x, y + dy * 18);
    c.lineWidth = critical ? 2.8 : 1.2;
    c.strokeStyle = urgency.bright;
    c.stroke();
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.moveTo(x + dx * (5 + i * 4), y + dy * 2);
      c.lineTo(x + dx * (2 + i * 4), y + dy * 6);
      c.lineWidth = 1;
      c.stroke();
    }
  }
  c.restore();
}

export function drawEscapementTimerGauge(c, fraction, urgency) {
  const r = 25, center = 30;
  c.clearRect(0, 0, 60, 60);
  c.beginPath();
  c.arc(center, center, r, 0, TAU);
  c.strokeStyle = urgency.dim;
  c.lineWidth = 1.4;
  c.stroke();
  for (let i = 0; i < 30; i++) {
    const angle = -Math.PI / 2 + i / 30 * TAU;
    const inner = i % 5 ? 20 : 17;
    c.beginPath();
    c.moveTo(center + Math.cos(angle) * inner, center + Math.sin(angle) * inner);
    c.lineTo(center + Math.cos(angle) * 23, center + Math.sin(angle) * 23);
    c.strokeStyle = i < fraction * 30 ? urgency.bright : urgency.dim;
    c.lineWidth = i % 5 ? 1 : 1.6;
    c.stroke();
  }
  const angle = -Math.PI / 2 + fraction * TAU;
  c.beginPath();
  c.moveTo(center - Math.cos(angle) * 4, center - Math.sin(angle) * 4);
  c.lineTo(center + Math.cos(angle) * 14, center + Math.sin(angle) * 14);
  c.lineWidth = 1.6;
  c.strokeStyle = urgency.bright;
  c.stroke();
  c.beginPath();
  c.arc(center, center, 2.5, 0, TAU);
  c.fillStyle = urgency.bright;
  c.fill();
}
