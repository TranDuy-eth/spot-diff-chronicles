import { bottle, dial, leaf, plaque, randomSequence, shadow, TAU } from './scene-art.js';

function fish(a, x, y, size, color, facing = 1) {
  a.path([[x - facing * size * .7, y], [x - facing * size * 1.38, y - size * .45], [x - facing * size * 1.2, y],
    [x - facing * size * 1.38, y + size * .42]], color, '#274c65');
  a.ellipse(x, y, size, size * .41, color, '#224e65');
  a.path([[x - facing * size * .2, y + size * .04], [x - facing * size * .5, y + size * .34]], null, '#193b58', 1.3);
  a.ellipse(x + facing * size * .56, y - size * .07, Math.max(1, size * .09), Math.max(1, size * .09), '#20374d');
}

function seafloor(a, is) {
  a.rect(0, 0, 600, 380, a.gradient(0, 0, 0, 375, '#267995', '#266882', '#234660', '#283b57'));
  a.glow(260, 112, 210, '#a6ece0', .6);
  a.path([[183, 30], [271, 30], [394, 267], [312, 264]], '#c7fff325');
  a.path([[301, 30], [360, 30], [489, 252], [443, 262]], '#c7fff318');
  a.path([[0, 241], [96, 217], [171, 246], [235, 224], [301, 250], [387, 215],
    [436, 244], [600, 213], [600, 380], [0, 380]], '#30586b');
  const random = randomSequence(483);
  for (let i = 0; i < 285; i++) {
    const x = random() * 600, y = random() * 280;
    const radius = .4 + random() * 1.8;
    a.ellipse(x, y, radius, radius * .58, i % 4 ? '#c3f2d55c' : '#c9f6ee9e');
  }
  for (let i = 0; i < 57; i++) {
    const x = random() * 600, y = 224 + random() * 49;
    a.ellipse(x, y, 7 + random() * 20, 3 + random() * 9, i % 2 ? '#416881' : '#2a485f');
  }
  for (const [x, y, size, seed] of [[168, 253, 36, 48], [206, 256, 29, 77], [394, 260, 39, 21], [445, 253, 43, 32]]) {
    const branches = randomSequence(seed);
    const color = x === 394 && is('coral') ? '#e2b16c' : '#c88593';
    for (let i = 0; i < 12; i++) {
      const xTip = x + (branches() - .5) * size * 1.4;
      const yTip = y - (.2 + branches() * .89) * size;
      a.path([[x, y], [(xTip + x) / 2, y - size * .44], [xTip, yTip]], null, color, 2 + i % 3);
      a.ellipse(xTip, yTip, 2, 2.5, '#e9b2aa');
    }
  }
  const jellyY = 101;
  a.glow(423, jellyY, 46, '#deb9ee', .5);
  a.arch(402, jellyY - 16, 43, 22, '#d3a8d2', '#f5dbeb', 1.2);
  a.ellipse(423.5, jellyY + 6, 21, 4, '#b67fb3');
  for (let i = 0; i < (is('jelly') ? 3 : 6); i++) {
    const x = 409 + i * 5.5;
    a.path([[x, jellyY + 7], [x - 2, jellyY + 15], [x + 4, jellyY + 28], [x + 2, jellyY + 37]], null, '#f5c4e5', 1.4);
  }
  fish(a, 194, 121, 15, '#e9c180', is('fish') ? -1 : 1);
  for (const [x, y, size] of [[242, 172, 12], [268, 164, 10], [261, 186, 7], [286, 175, 9], [307, 164, 6], [317, 180, 7]]) {
    fish(a, x, y, size, '#e6ca84');
  }
  {
    a.ellipse(329, 237, 14, 9, '#e0a18d', '#634f68');
    for (let i = -2; i <= (is('shell') ? 1 : 2); i++) a.path([[330, 243], [330 + i * 5, 230]], null, '#875b77', 1.4);
  }
  for (let i = 0; i < 9; i++) {
    const x = 137 + i * 4, y = 225 - i % 3 * 6;
    leaf(a, x, y, 10, -1.1 + i % 3 * .4, ['#437b7b', '#51888a', '#5c8c88'][i % 3]);
  }
  for (let i = 0; i < (is('bubbles') ? 4 : 5); i++) {
    a.ellipse(352 + i % 2 * 4, 67 - i * 6, 1.8 + i * .35, 1.8 + i * .35, null, '#c3f4e7b0', .9);
  }
  a.path([[263, 222], [262, 209], [269, 209], [271, 221]], '#ad947f', '#454958');
  shadow(a, 267, 223, 21, is('beacon') ? -1 : 1, '#151e39ae');
  for (const [x, y] of [[365, 101], [379, 93], [393, 87]]) {
    a.path([[x - 9, y + 3], [x + 4, y - 3]], null, x === 379 && is('glimmer') ? '#7fced1a8' : '#c6fff3a8', 1.5);
  }
}

function screen(a, x, y, width, height, is) {
  a.rect(x, y, width, height, '#162b42');
  a.rect(x + 4, y + 4, width - 8, height - 8, '#2c5d6a');
  for (let i = 10; i < width - 5; i += 8) a.path([[x + i, y + 4], [x + i, y + height - 5]], null, '#a3d7c53c');
  a.path([[x + 6, y + height - 13], [x + 17, y + 18], [x + 26, y + (is ? 20 : 9)],
    [x + 41, y + (is ? 7 : 24)], [x + 51, y + 13], [x + width - 8, y + 16]], null, '#a6e5be', 1.5);
}

export function drawReef(a, is) {
  const c = a.ctx;
  a.rect(0, 0, 600, 380, a.gradient(0, 0, 600, 380, '#4b6476', '#333e59', '#27384e'));
  c.save();
  a.ellipse(300, 145, 236, 127, '#1a4f63');
  c.clip();
  seafloor(a, is);
  a.path([[114, 117], [262, 28], [291, 25], [105, 147]], '#b5fbe61c');
  c.restore();
  a.ellipse(300, 145, 236, 127, null, '#17283e', 21);
  a.ellipse(300, 145, 244, 135, null, a.gradient(110, 16, 477, 269, '#9eabb0', '#566c80', '#c0a38e'), 10);
  a.ellipse(300, 145, 226, 118, null, '#b7dfd469', 2);
  for (let i = 0; i < 22; i++) {
    const angle = i * TAU / 22;
    const x = 300 + Math.cos(angle) * 244, y = 145 + Math.sin(angle) * 135;
    a.ellipse(x, y, 3.1, 3.1, '#343c54', '#d2c2aa');
  }
  for (const [x, y] of [[36, 88], [558, 81]]) {
    a.rect(x - 7, y - 44, 14, 104, '#2a374d');
    a.rect(x - 5, y, 10, 42, '#d0967d');
    a.rect(x - 3, y + 2, 6, 36, '#ffe2a2');
    a.glow(x, y + 18, 36, '#f9ae82', .41);
  }
  a.path([[0, 277], [102, 256], [503, 257], [600, 279], [600, 380], [0, 380]],
    a.gradient(0, 257, 0, 380, '#5d7483', '#45566d', '#29354e'), '#1a2d46', 4);
  a.path([[20, 289], [110, 271], [498, 270], [581, 289]], null, '#a7a9a7', 2);
  screen(a, 88, 281, 72, 39, is('wave'));
  screen(a, 437, 280, 73, 39, false);
  dial(a, 208, 300, 23, is('dial') ? -.15 : -.87, '#e3cfaa');
  a.rect(251, 281, 83, 31, '#2e4159');
  a.text(is('display') ? '046 m' : '049 m', 292, 303, 16, '#bce7d3', 'Consolas');
  a.rect(355, 284, 64, 27, '#2b3f56');
  for (let i = 0; i < 4; i++) {
    a.ellipse(365 + i * 14, 298, 3.8, 3.8, i === 2 && is('led') ? '#ef786f' : '#8ce0ba', '#253a52');
  }
  for (let x = 91; x <= 514; x += 14) a.rect(x, 334 + (x % 3), 7, 4, '#aca99f');
  {
    a.ellipse(397, 353, 17, 5, '#202d46');
    a.ellipse(is('mug') ? 381 : 406, 338, 7, 7, null, '#e9ab82', 2);
    a.path([[383, 331], [403, 331], [399, 349], [387, 350]], '#d38f77', '#523e57', 1.4);
    a.ellipse(393, 331, 10, 3.7, '#824f60', '#eeb382');
  }
  a.path([[24, 339], [68, 327], [84, 342], [36, 358]], '#aec8bb', '#2a3f55', 2);
  for (let i = 0; i < (is('log') ? 2 : 4); i++) a.path([[37 + i * 4, 341 + i * 2], [67 + i * 3, 333 + i * 2]], null, '#5b7b7d', 1.5);
  a.path([[529, 348], [538, 332], [571, 336], [572, 350], [537, 361]], '#7e7a86', '#323c55', 2);
  plaque(a, 551, 345, 25, is('serial') ? 'P·71' : 'P·77');
  for (let i = 0; i < 5; i++) {
    a.ellipse(108 + i * 14, 355, 4.6, 4.6, '#8f8c8a', '#25384c');
    a.path([[107 + i * 14, 355], [111 + i * 14, i === 2 && is('toggle') ? 357 : 352]], null, '#eee0b4', 1.6);
  }
  for (let i = 0; i < 6; i++) bottle(a, 461 + i * 9, 355 + i % 2 * 3, 5, 8 + i % 3 * 3,
    i === 2 && is('sample') ? '#c59c87' : '#8aacaa');
}
