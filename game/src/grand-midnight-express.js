import { book, bottle, dial, lantern, plaque, randomSequence, shadow, TAU } from './scene-art.js';

function cabinWindow(a, x, y, w, h, seed, moon, alteredGlint = false) {
  const c = a.ctx;
  a.arch(x - 6, y - 6, w + 12, h + 12, '#69444e', '#d2a476', 3);
  a.arch(x, y, w, h, a.gradient(x, y, x, y + h, '#2d3d65', '#666687', '#a07a8b'), '#362d48', 2);
  c.save();
  a.arch(x + 1, y + 1, w - 2, h - 2, null);
  c.clip();
  const random = randomSequence(seed);
  for (let i = 0; i < 72; i++) {
    const sx = x + random() * w, sy = y + random() * h * .7;
    a.ellipse(sx, sy, .6 + random(), .7, '#fce4ba94');
  }
  if (moon) {
    a.glow(x + w * .57, y + h * .29, 33, '#ffe1bc', .73);
    a.ellipse(x + w * .57, y + h * .29, 12, 9, '#ffe0bd');
  }
  a.path([[x, y + h * .77], [x + w * .24, y + h * .63], [x + w * .44, y + h * .79], [x + w * .76, y + h * .60],
    [x + w, y + h * .73], [x + w, y + h], [x, y + h]], '#50445f');
  for (let i = 0; i < 16; i++) {
    const px = x + random() * w, py = y + h * (.8 + random() * .18);
    a.path([[px, py], [px + 4 + random() * 10, py]], null, '#e0ab8a8a', 1);
  }
  a.path([[x - 7, y + h * .5], [x + w, y + h * .13], [x + w, y + h * .27], [x, y + h * .67]], '#fff0d323');
  if (moon) {
    const glint = alteredGlint ? -.1 : .1;
    a.path([[x + w * .31, y + h * .72], [x + w * (.31 + glint), y + h * .68]], null, '#ffedcf9d', 2.1);
  }
  c.restore();
  a.path([[x + w / 2, y + 3], [x + w / 2, y + h], [x + w, y + h]], null, '#795561', 3);
}

function upholstery(a, x, y, w, h, color) {
  a.arch(x, y, w, h, a.gradient(x, y, x + w, y + h, '#b06c6f', color, '#4a3449'), '#5b3a4b', 3);
  for (let column = 1; column < 7; column++) {
    const u = x + w * column / 7;
    for (let row = 0; row < 3; row++) {
      const v = y + 23 + row * h * .23;
      a.path([[u - 7, v + 7], [u, v], [u + 7, v + 7]], null, '#d6939163');
      a.ellipse(u, v, 1.6, 1.6, '#f4b597');
    }
  }
}

function luggage(a, x, y, w, h, color, bands) {
  const c = a.ctx;
  c.beginPath();
  c.roundRect(x, y, w, h, 5);
  c.fillStyle = a.gradient(x, y, x, y + h, '#be8677', color, '#553f51');
  c.fill();
  c.strokeStyle = '#3f3047';
  c.lineWidth = 2;
  c.stroke();
  for (let i = 0; i < bands; i++) {
    const bx = x + (i % 2 ? .72 : .24) * w;
    a.rect(bx, y + 1, 5, h - 2, '#d9a970');
    a.rect(bx - 1, y + h * .5, 7, 4, '#f0ce96');
  }
  a.arch(x + w * .4, y - 7, w * .22, 8, null, '#a97b71', 2.5);
}

function cushion(a, x, y, color) {
  const c = a.ctx;
  c.beginPath();
  c.moveTo(x - 22, y + 1);
  c.quadraticCurveTo(x - 16, y - 9, x + 1, y - 14);
  c.quadraticCurveTo(x + 11, y - 8, x + 23, y + 2);
  c.quadraticCurveTo(x + 17, y + 10, x + 13, y + 16);
  c.quadraticCurveTo(x - 1, y + 20, x - 15, y + 15);
  c.closePath();
  c.fillStyle = a.gradient(x - 11, y - 14, x + 14, y + 16, color, '#795661');
  c.fill();
  c.lineWidth = 1.6;
  c.strokeStyle = '#e1b28b';
  c.stroke();
  a.path([[x - 13, y + 7], [x - 1, y + 10], [x + 12, y + 7]], null, '#6844598a', 1.2);
}

export function drawExpress(a, is) {
  a.rect(0, 0, 600, 380, a.gradient(0, 0, 600, 380, '#51384f', '#996264', '#6d4b57', '#392c46'));
  a.path([[0, 0], [600, 0], [530, 53], [374, 88], [226, 88], [68, 53]], '#614252', '#c89476', 3);
  for (let i = 0; i < 8; i++) {
    const x = i * 82;
    a.path([[x, 0], [249 + i * 15, 86]], null, '#dcab8463', 1.6);
  }
  a.rect(221, 85, 157, 182, a.gradient(220, 90, 375, 267, '#a27368', '#634755'));
  a.arch(259, 115, 82, 149, a.gradient(258, 115, 340, 262, '#503e53', '#967564'), '#c79976', 4);
  cabinWindow(a, 275, 135, 50, 63, 733, false);
  a.ellipse(323, 226, 4.5, 4.5, '#eac391');
  a.rect(280, 205, 39, 13, '#684852');
  a.text(is('door') ? '06' : '08', 299.5, 215, 10, '#ffe0a4');
  dial(a, 300, 101, 18, is('clock') ? .4 : -.37);
  cabinWindow(a, 46, 85, 123, 139, 402, true, is('moon'));
  cabinWindow(a, 430, 85, 123, 139, 552, true);
  for (const [x, face] of [[45, 1], [171, -1], [428, 1], [554, -1]]) {
    a.path([[x, 97], [x + 15 * face, 86], [x + 13 * face, 115], [x + 5 * face, 146],
      [x + 8 * face, 175], [x, 201]], a.gradient(x, 104, x + 14 * face, 136, '#6f4b60', '#a37077'), '#634459', 1.4);
    for (let i = 1; i <= 3; i++) {
      a.path([[x + i * 3 * face, 102], [x + i * 2 * face, 134], [x + i * face, 148]], null, '#e0ab8f68');
    }
    a.path([[x, 147], [x + 7 * face, 144]], null, '#edbb83', 1.8);
  }
  a.path([[0, 237], [224, 251], [373, 251], [600, 237], [600, 380], [0, 380]],
    a.gradient(0, 253, 0, 380, '#9b6b6b', '#5e495d', '#352e48'), '#4b374e', 3);
  a.path([[268, 253], [333, 253], [410, 380], [192, 380]], '#8b4e62', '#bf917b', 2);
  for (let y = 263; y < 380; y += 12) {
    const offset = (y - 250) * .56;
    a.path([[273 - offset, y], [300, y + 6], [327 + offset, y]], null, '#dc977d8a', 1.4);
    a.ellipse(300, y + 4, 4 + (y - 260) * .078, 2, '#e7a88775');
  }
  a.path([[8, 61], [211, 79], [208, 87], [8, 73]], '#bc9074', '#56394c', 2);
  a.path([[391, 78], [590, 60], [591, 72], [391, 86]], '#bc9074', '#56394c', 2);
  luggage(a, 58, 35, 50, 25, '#8c555f', is('straps') ? 1 : 2);
  luggage(a, 125, 46, 57, 23, '#547073', 2);
  luggage(a, 442, 45, 50, 27, '#72596f', 2);
  {
    a.ellipse(534, 59, 22, 5, '#503e56', '#d39d81', 1.1);
    a.arch(523, 41, 22, 17, '#795665', '#b58479', 1);
    a.rect(523, 53, 22, is('hat') ? 2 : 4, '#d29778');
  }
  for (const [x, y, size] of [[23, 133, 19], [191, 153, 13], [410, 153, 13], [577, 133, 19]]) {
    a.glow(x, y, 57, '#ffd58b', .42);
    lantern(a, x, y, size, x === 410 && is('sconce') ? '#89ddd1' : '#ffdb9e');
  }
  upholstery(a, -18, 209, 179, 114, '#854e63');
  upholstery(a, 439, 209, 179, 114, '#854e63');
  a.path([[0, 311], [156, 304], [202, 336], [190, 358], [0, 369]], '#925a6b', '#4c394e', 3);
  a.path([[600, 311], [444, 304], [398, 336], [410, 358], [600, 369]], '#925a6b', '#4c394e', 3);
  cushion(a, 71, 289, '#efbf83');
  for (let i = 0; i < (is('pillow') ? 2 : 3); i++) a.path([[59 + i * 7, 283 - i], [63 + i * 7, 297 - i]], null, '#9c6577', 1.7);
  cushion(a, 550, 288, '#efbf83');
  for (const x of [168, 432]) {
    a.path([[x, 276], [x, 346]], null, '#5f4657', 8);
    a.ellipse(x, 272, 47, 12, '#a27772', '#e1b18b', 1.5);
  }
  for (let i = 0; i < (is('cups') ? 1 : 2); i++) {
    const x = 155 + i * 24;
    a.ellipse(x, 271, 10, 4, '#e3c4a1', '#775261');
    a.ellipse(x, 265, 6, 7, '#ecd3ac', '#8d6670');
    a.ellipse(x + 6, 264, 3, 3, null, '#e6c9a3');
    a.ellipse(x, 259, 5, 2, '#835a60', '#f4dcb4');
  }
  a.path([[419, 267], [441, 260], [452, 270], [431, 278]], '#dcc4a4', '#745560', 1.3);
  a.path([[428, 266], [440, 263]], null, '#776071');
  if (!is('ticket')) a.path([[444, 273], [458, 268], [464, 272], [450, 278]], '#e49a84', '#7b5962');
  {
    a.path([[412, 253], [420, 253], [424, 270], [408, 270]], '#78a29b', '#54465a', 1.3);
    a.path([[416, 255], [411, 243], [417, 236]], null, '#7e9d77', 2);
    a.ellipse(418, 237, 5, 3.5, is('vase') ? '#e7c785' : '#eb9b9b');
  }
  a.ellipse(298, 351, 18, 7, '#653e57');
  if (!is('brooch')) {
    a.ellipse(298, 348, 8, 5, '#ead09b', '#714d63', 1.5);
    a.ellipse(298, 348, 4, 2.5, '#a76583');
  }
  for (let i = 0; i < 8; i++) {
    const angle = i * TAU / 8;
    a.path([[363, 325], [363 + 5 * Math.cos(angle), 325 + 5 * Math.sin(angle)]], null, '#c69082');
  }
  const tie = is('tie') ? '#95c6b7' : '#edb382';
  a.path([[15, 171], [30, 178], [29, 192], [22, 195], [17, 202], [12, 200], [17, 186], [11, 183]], tie, '#614751', 1.5);
  a.path([[15, 182], [25, 188], [28, 185]], null, '#67445a', 2);
  for (const [x, y] of [[48, 231], [213, 191], [385, 191], [523, 231]]) {
    a.path([[x - 10, y - 4], [x, y - 11], [x + 10, y - 4], [x, y + 3], [x - 10, y - 4]], null, '#e3ac8279', 1.5);
    a.ellipse(x, y - 4, 2.1, 2.1, '#e7b489');
  }
  plaque(a, 216, 225, 26, is('badge') ? 'V·1' : 'S·8');
  for (let i = 0; i < (is('novels') ? 3 : 4); i++) book(a, 201 + i * 7, 70 + i * .9, 6, 10 + i % 3 * 4, ['#b98475', '#727b8c', '#b7977b'][i % 3]);
  for (let i = 0; i < 6; i++) bottle(a, 499 + i * 12, 319 + i % 2 * 2, 6, 9 + i % 3 * 3,
    i === 2 && is('mini') ? '#a8869b' : '#83a3a2');
  shadow(a, 257, 310, 22, is('stopper') ? 1 : -1);
  a.ellipse(257, 309, 4.8, 3.6, '#ceab82', '#684e61');
}
