export const WIDTH = 600;
export const HEIGHT = 380;
export const TAU = Math.PI * 2;

export function randomSequence(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

export class Illustration {
  constructor(context) { this.ctx = context; }

  gradient(x1, y1, x2, y2, ...colors) {
    const gradient = this.ctx.createLinearGradient(x1, y1, x2, y2);
    colors.forEach((color, index) => gradient.addColorStop(index / (colors.length - 1), color));
    return gradient;
  }

  rect(x, y, width, height, fill) {
    this.ctx.fillStyle = fill;
    this.ctx.fillRect(x, y, width, height);
  }

  path(points, fill, stroke, width = 1) {
    const c = this.ctx;
    c.beginPath();
    c.moveTo(...points[0]);
    for (const point of points.slice(1)) c.lineTo(...point);
    if (fill) {
      c.closePath();
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke();
    }
  }

  ellipse(x, y, rx, ry, fill, stroke, width = 1, rotation = 0) {
    const c = this.ctx;
    c.beginPath();
    c.ellipse(x, y, rx, ry, rotation, 0, TAU);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
  }

  glow(x, y, radius, color, strength = .65) {
    const c = this.ctx;
    const light = c.createRadialGradient(x, y, 0, x, y, radius);
    light.addColorStop(0, color);
    light.addColorStop(1, '#0000');
    c.save();
    c.globalAlpha = strength;
    c.fillStyle = light;
    c.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    c.restore();
  }

  text(value, x, y, size, color, font = 'Georgia') {
    this.ctx.fillStyle = color;
    this.ctx.font = `bold ${size}px ${font}`;
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'alphabetic';
    this.ctx.fillText(value, x, y);
  }

  arch(x, y, width, height, fill, stroke, lineWidth = 1) {
    const c = this.ctx;
    const rise = width * .44;
    c.beginPath();
    c.moveTo(x, y + height);
    c.lineTo(x, y + rise);
    c.bezierCurveTo(x, y - rise * .32, x + width, y - rise * .32, x + width, y + rise);
    c.lineTo(x + width, y + height);
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lineWidth; c.stroke(); }
  }
}

export function lantern(a, x, y, size, color = '#ffd392') {
  a.path([[x, y - size * 1.55], [x, y - size * .75]], null, '#442b29', 2);
  a.glow(x, y, size * 3.2, color, .46);
  a.ellipse(x, y, size * .72, size, a.gradient(x - size, y, x + size, y, '#944030', color, '#b76339'), '#542d2d', 1.4);
  a.ellipse(x, y, size * .39, size * .96, null, '#703a3b99');
  a.rect(x - size * .4, y - size, size * .8, 3, '#543631');
  a.rect(x - size * .38, y + size - 1, size * .76, 3, '#543631');
  a.path([[x, y + size], [x, y + size * 1.45]], null, '#cc7950', 1.5);
}

export function moon(a, x, y, radius, crescent = false) {
  const c = a.ctx;
  c.save();
  if (crescent) {
    c.beginPath();
    c.arc(x, y, radius, 0, TAU);
    c.moveTo(x + radius * 1.24, y - radius * .36);
    c.arc(x + radius * .39, y - radius * .36, radius * .85, 0, TAU);
    c.clip('evenodd');
  }
  a.ellipse(x, y, radius, radius, '#ffe5af');
  a.ellipse(x - radius * .42, y + radius * .18, radius * .24, radius * .15, '#ecb78755');
  a.ellipse(x + radius * .18, y - radius * .34, radius * .17, radius * .11, '#ecb78755');
  c.restore();
}

export function dial(a, x, y, radius, angle, face = '#f4d492') {
  a.ellipse(x + 2, y + 4, radius + 2, radius + 2, '#090e18a0');
  a.ellipse(x, y, radius, radius, a.gradient(x - radius, y - radius, x + radius, y + radius, '#f5d294', '#64474b'), '#201f2b', 2);
  a.ellipse(x, y, radius * .81, radius * .81, face, '#503d42');
  for (let i = 0; i < 12; i++) {
    const theta = i * TAU / 12;
    const dx = Math.sin(theta) * radius, dy = -Math.cos(theta) * radius;
    const inner = i % 3 === 0 ? .53 : .66;
    a.path([[x + dx * inner, y + dy * inner], [x + dx * .73, y + dy * .73]], null, '#604452', i % 3 === 0 ? 2 : 1);
  }
  a.path([[x, y + radius * .28], [x, y], [x + Math.sin(angle) * radius * .62, y - Math.cos(angle) * radius * .62]], null, '#533143', 2.8);
  a.ellipse(x, y, radius * .11, radius * .11, '#b14f46');
}

export function crate(a, x, y, width, height, color = '#a26549') {
  a.path([[x, y], [x + 9, y - 7], [x + width + 9, y - 7], [x + width, y]], '#d39159', '#54343a');
  a.path([[x + width, y], [x + width + 9, y - 7], [x + width + 9, y + height - 8], [x + width, y + height]], '#613e39');
  a.rect(x, y, width, height, color);
  a.path([[x + 3, y + height - 3], [x + width - 3, y + 4]], null, '#e4a26e78', 4);
  a.path([[x, y + height], [x, y], [x + width, y], [x + width, y + height], [x, y + height]], null, '#573237', 2);
  a.path([[x + 1, y + height * .42], [x + width - 1, y + height * .42]], null, '#5935409c');
}

export function finishIllustration(a, seed) {
  const c = a.ctx;
  const grain = randomSequence(seed);
  c.save();
  for (let i = 0; i < 6500; i++) {
    const x = grain() * WIDTH;
    const y = grain() * HEIGHT;
    const size = .4 + grain() * 1.25;
    a.rect(x, y, size, size * .7, i % 2 ? '#f7d6a51a' : '#140e2427');
  }
  const vignette = c.createRadialGradient(300, 172, 124, 300, 179, 374);
  vignette.addColorStop(0, '#12142400');
  vignette.addColorStop(1, '#130c2882');
  a.rect(0, 0, WIDTH, HEIGHT, vignette);
  c.restore();
}
