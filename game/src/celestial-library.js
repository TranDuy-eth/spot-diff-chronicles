import { book, bottle, dial, lantern, moon, plaque, randomSequence, shadow, TAU } from './scene-art.js';

function celestialStacks(a, x, is) {
  a.arch(x, 10, 145, 259, '#3a3149', '#b58a70', 2.5);
  a.arch(x + 8, 21, 129, 240, '#554153', '#8c6870', 2);
  const random = randomSequence(x + 114);
  const colors = ['#996e75', '#69878b', '#ad886b', '#8e8398', '#a87569', '#74918b'];
  for (let row = 0; row < 4; row++) {
    const y = 79 + row * 52;
    for (let i = 0; i < 10; i++) {
      const height = 11 + random() * 23;
      if (row === 1 && i === 9 && x < 200 && is('volume')) continue;
      const color = x > 200 && row === 0 && i === 7 && is('atlas') ? '#b6909d' : colors[(row + i) % colors.length];
      book(a, x + 12 + i * 12, y, 10, height, color, (i + row) % 3 === 1 || (x < 200 && row === 2 && i === 3 && is('spine')));
    }
    a.rect(x + 6, y, 134, 5, '#a77c70');
    a.path([[x + 8, y + 1], [x + 135, y + 1]], null, '#e2b68b');
    for (let i = 0; i < 7; i++) a.ellipse(x + 17 + i * 18, y + 3, 1.3, 1.3, '#e9bb91');
  }
}

function orrery(a, is) {
  const c = a.ctx;
  a.ellipse(300, 269, 66, 10, '#362f4b');
  a.path([[291, 226], [285, 261], [314, 261], [307, 226]], '#be9077', '#6c5067', 2);
  a.ellipse(299, 212, 53, 37, '#70546b', '#e8c89b', 2);
  for (const angle of [.15, -.43, .69, 1.23]) {
    a.ellipse(299, 211, 49, 14, null, '#d3ad8399', 1.4, angle);
  }
  for (const [i, x, y, radius] of [[0, 277, 203, 5], [1, 316, 228, 7], [2, 334, 189, 4], [3, 287, 183, 3.2]]) {
    const shift = i === 2 && is('planet') ? 8 : 0;
    a.ellipse(x + shift, y + shift * .35, radius, radius, ['#c68b8a', '#c5ae79', '#9bc1b0', '#dc9d80'][i], '#664c68');
  }
  a.glow(299, 212, 28, '#fac48a', .6);
  a.ellipse(299, 211, 10, 10, '#f0b784', '#ffe0a9');
  c.beginPath();
  c.arc(299, 211, 55, is('arc') ? -2.7 : -2.4, -.98);
  c.lineWidth = 2.2;
  c.strokeStyle = '#efd1a0';
  c.stroke();
  dial(a, 299, 260, 11, is('drive') ? .73 : .02);
}

export function drawLibrary(a, is) {
  a.rect(0, 0, 600, 380, a.gradient(0, 0, 600, 380, '#41466a', '#594c67', '#655069', '#352e49'));
  a.arch(176, -12, 248, 259, '#4c455f', '#bd907b', 8);
  a.arch(189, -5, 222, 246, a.gradient(190, 32, 401, 238, '#37496b', '#4e6287', '#8d748c'), '#ddaa83', 1.5);
  a.glow(297, 111, 119, '#9492bc', .55);
  const random = randomSequence(809);
  for (let i = 0; i < 94; i++) {
    const x = 195 + random() * 210, y = 43 + random() * 158;
    a.ellipse(x, y, i % 8 ? .7 : 1.3, i % 7 ? .7 : 1.3, i % 3 ? '#f8e2bca1' : '#ace4d599');
  }
  moon(a, 306, 68, 13, true);
  for (const [x, y, radius] of [[232, 80, 5], [265, 108, 4], [345, 91, 6], [368, 120, 3]]) {
    a.path([[x - radius, y], [x + radius, y]], null, is('star') && x === 345 ? '#a6dbd7' : '#ffe0ae', 1.4);
    a.path([[x, y - radius], [x, y + radius]], null, '#f3d6c8', 1.15);
  }
  for (const x of [241, 359]) a.path([[x, 37], [x, 227]], null, '#b08e897d', 2);
  a.path([[190, 138], [410, 138]], null, '#c1a0938f', 2);
  a.path([[205, 148], [224, 143], [is('pane') ? 239 : 234, 140]], null, '#f2dfc4aa', 1.8);
  celestialStacks(a, 26, is);
  celestialStacks(a, 429, is);
  for (const [x, y] of [[177, 119], [422, 119]]) lantern(a, x, y, 10);
  a.path([[0, 279], [210, 236], [388, 236], [600, 275], [600, 380], [0, 380]], a.gradient(0, 236, 0, 380, '#826678', '#594963', '#413852'));
  for (let i = 0; i < 12; i++) {
    const x = -117 + i * 73;
    a.path([[298 + (x - 298) * .14, 240], [x, 380]], null, '#d2a1806b', 1.8);
  }
  for (const y of [258, 275, 300, 329, 367]) a.path([[0, y], [600, y]], null, '#a1788288');
  for (const side of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const x = 300 + side * (65 + i * 18), y = 277 + i * 6.6;
      a.path([[x - 5, y], [x, y - 2.5], [x + 5, y], [x, y + 2.5]], null, '#deb09291', 1.15);
    }
    const x = 300 + side * 159;
    a.path([[x - 12, 244], [x + 12, 244], [x + 9, 264], [x - 9, 264]], '#856a7a', '#57445e', 1.4);
    a.ellipse(x, 244, 12, 3, '#bd9486', '#e7b99b');
    for (let i = -2; i <= 2; i++) a.path([[x + i * 4, 248], [x + i * 3, 261]], null, '#c99d8d83');
  }
  orrery(a, is);
  for (const [x, y] of [[109, 299], [472, 299]]) {
    a.ellipse(x, y + 3, 58, 11, '#343049a0');
    a.ellipse(x, y, 55, 10, '#a57b79', '#d2a48a', 2);
    a.path([[x, y + 3], [x - 5, y + 39]], null, '#63495e', 8);
  }
  for (let i = 0; i < 7; i++) bottle(a, 62 + i * 10, 296 - i % 2 * 5, 6, 10 + i % 3 * 3, i === 3 && is('ink') ? '#c58b94' : '#739e9d');
  a.path([[445, 293], [469, 275], [490, 282], [501, 280], [507, 294], [485, 304]], '#d9be9c', '#5c485f', 1.6);
  a.path([[469, 275], [485, 304]], null, '#9e7475', 1.3);
  for (let i = 0; i < (is('script') ? 3 : 4); i++) a.path([[453 + i * 3, 291 + i], [467 + i * 3, 283 + i]], null, '#9e777d', 1.2);
  plaque(a, 394, 173, 28, is('shelf') ? 'L·14' : 'L·11');
  plaque(a, 193, 199, 27, is('rune') ? 'XI' : 'IX');
  shadow(a, 206, 314, 29, is('candle') ? 1 : -1);
  a.rect(202, 303, 7, 12, '#e4c6a0');
  a.ellipse(205, 301, 2.3, 4.3, '#f5b784');
  const rungs = is('ladder') ? 5 : 6;
  a.path([[24, 80], [44, 259], [63, 258], [42, 80]], null, '#bf947e', 2.4);
  for (let i = 0; i < rungs; i++) a.path([[28 + i * 2.8, 149 + i * 16], [49 + i * 2.7, 150 + i * 16]], null, '#dbab87', 2.2);
  for (let i = 0; i < 9; i++) {
    const angle = i * TAU / 9, x = 300 + Math.cos(angle) * 46, y = 342 + Math.sin(angle) * 11;
    a.ellipse(x, y, 3.3, 2, i === 1 && is('mosaic') ? '#91c9b2' : '#deaa87');
  }
  a.ellipse(300, 342, 45, 10, null, '#dab39b', 1.1);
  a.path([[286, 343], [300, 337], [314, 343]], null, '#e2bc9a');
  a.path([[534, 321], [557, 318], [568, 333], [546, 338]], '#a77d7e', '#4f3e57');
  a.path([[540, 323], [is('binding') ? 546 : 559, 333]], null, '#e4b98d', 1.7);
}
