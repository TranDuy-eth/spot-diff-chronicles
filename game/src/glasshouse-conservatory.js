import { dial, randomSequence, TAU } from './scene-art.js';

function foliage(a, x, y, size, seed, colors) {
  const random = randomSequence(seed);
  for (let i = 0; i < 10; i++) {
    const dx = (random() - .5) * size * 1.52;
    const dy = -size * (.27 + random() * .72);
    const rotation = Math.atan2(dy, dx);
    a.path([[x, y], [x + dx * .85, y + dy * .92]], null, '#314d43', 1.7);
    a.ellipse(x + dx, y + dy, size * (.15 + random() * .16), size * .09, colors[i % colors.length], '#325749', 1, rotation);
    a.path([[x + dx * .75, y + dy * .74], [x + dx * 1.15, y + dy * 1.12]], null, '#d6d89168', .9);
  }
}

function pot(a, x, y, size, seed, color, colors) {
  a.ellipse(x, y + size * .38, size * .46, size * .12, '#233c37a8');
  foliage(a, x, y, size, seed, colors);
  a.path([[x - size * .36, y], [x + size * .36, y], [x + size * .26, y + size * .39], [x - size * .25, y + size * .39]],
    a.gradient(x - size * .34, y, x + size * .34, y, '#e2a270', color, '#663f50'), '#573f47', 1.5);
  a.ellipse(x, y, size * .36, size * .105, '#734b49', '#e5a27b', 2);
}

function flower(a, x, y, size, color, petals = 6) {
  for (let i = 0; i < petals; i++) {
    const angle = i * TAU / petals;
    a.ellipse(x + Math.cos(angle) * size * .6, y + Math.sin(angle) * size * .6, size * .55, size * .3, color, '#7e5359', 1, angle);
  }
  a.ellipse(x, y, size * .27, size * .27, '#ffdb7e');
}

const greens = ['#448b69', '#74a966', '#a3b867', '#396a62', '#528653'];

function greenhouse(a, is) {
  a.rect(0, 0, 600, 380, a.gradient(0, 0, 600, 365, '#6c9b80', '#d8ce9a', '#729a76', '#305f57'));
  a.glow(313, 115, 183, '#fff2b0', .85);
  const random = randomSequence(308);
  for (let i = 0; i < 206; i++) {
    const x = random() * 600, y = 90 + random() * 170;
    a.ellipse(x, y, 4 + random() * 18, 3 + random() * 9, i % 2 ? '#397c6458' : '#70995b66', null, 1, random() * 3);
  }
  a.path([[0, 0], [194, 84], [274, 196], [236, 213], [109, 109], [0, 67]], '#fff4c425');
  a.path([[477, 0], [542, 0], [451, 91], [350, 267], [312, 266], [401, 98]], '#ffefac45');
  for (const [x, y, width] of [[4, -118, 592], [86, -45, 428], [157, 21, 286], [210, 65, 180]]) {
    a.arch(x, y, width, 252 - y, null, '#345c59', 8);
    a.arch(x + 2, y - 2, width - 4, 252 - y, null, '#a9bb92', 1.5);
  }
  for (const [from, to] of [[[0, 18], [300, 111]], [[600, 18], [300, 111]], [[0, 150], [300, 192]], [[600, 150], [300, 192]], [[300, 0], [300, 255]]]) {
    a.path([from, to], null, '#466c60', 4);
  }
  a.arch(262, 123, 76, 136, '#73977475', '#395f5d', 5);
  a.path([[269, 191], [331, 191]], null, '#d7d4a0', 2);
  a.rect(0, 252, 600, 128, a.gradient(0, 251, 0, 380, '#94a77e', '#698779', '#426660'));
  for (let x = -190; x < 800; x += 62) a.path([[300 + (x - 300) * .21, 249], [x, 380]], null, '#395b5c', 1.4);
  for (const y of [265, 282, 306, 336, 373]) a.path([[0, y], [600, y]], null, '#d6c99a85', 1.4);
  dial(a, 341, 80, 17, is('gauge') ? -1.3 : .85);
}

export function drawConservatory(a, is) {
  greenhouse(a, is);
  a.path([[0, 253], [188, 216], [220, 229], [0, 295]], '#926b56', '#483f46', 3);
  a.path([[0, 280], [217, 229], [214, 244], [0, 304]], '#604f4c', '#413f46', 2);
  a.path([[600, 251], [411, 216], [387, 232], [600, 295]], '#a47959', '#4e4147', 3);
  a.path([[600, 282], [390, 231], [390, 249], [600, 305]], '#654f49', '#423d45', 2);
  for (const [x, y] of [[35, 293], [165, 258], [444, 258], [565, 291]]) {
    a.path([[x, y], [x - 5, y + 47]], null, '#443e45', 8);
  }
  pot(a, 36, 249, 72, 37, '#b17154', greens);
  pot(a, 103, 238, 51, 194, '#a46154', greens);
  pot(a, 160, 224, 45, 249, '#8c6961', greens);
  pot(a, 545, 251, 70, 205, '#bd7456', greens);
  pot(a, 491, 235, 49, 64, is('pot') ? '#528f8b' : '#bb5e54', greens);
  pot(a, 430, 220, 40, 127, '#ad6954', greens);
  for (const [index, x, y] of [[0, 86, 178], [1, 108, 165], [2, 128, 185]]) {
    a.path([[105, 238], [x, y]], null, '#3c6e55', 2);
    if (index !== 2 || !is('petals')) flower(a, x, y, 10, '#edb09a');
  }
  for (const [x, y] of [[503, 176], [532, 166], [550, 190]]) {
    a.path([[545, 247], [x, y]], null, '#3b6b53', 2);
    flower(a, x, y, 9, is('orchid') ? '#e5c45e' : '#c78eaa', 5);
  }
  if (!is('basket')) {
    a.path([[83, 28], [62, 98], [104, 98], [83, 28]], null, '#605348', 1.7);
    pot(a, 83, 93, 58, 277, '#a4875c', greens);
  }
  a.ellipse(463, 108, 17, 17, '#ffd99828', '#ccb2778f', 1);
  if (!is('butterfly')) {
    a.ellipse(457, 105, 8, 5.3, '#ffbd60', '#7c5550', 1, .6);
    a.ellipse(468, 104, 8, 5.3, '#e98868', '#7c5550', 1, -.7);
    a.ellipse(463, 107, 1.7, 6, '#744650');
  }
  a.ellipse(297, 277, 34, 8, '#3b6058');
  a.path([[273, 270], [323, 270], [315, 297], [282, 297]], '#938879', '#4f6460', 2);
  a.ellipse(298, 268, 36, 12, '#98b7a2', '#456e66', 2);
  a.ellipse(298, 269, 29, 7, '#5a8e83');
  a.ellipse(298, 269, 20, 4, null, '#b4d0b0');
  const c = a.ctx;
  const jet = is('fountain') ? -1 : 1;
  c.beginPath();
  c.moveTo(298, 269);
  c.quadraticCurveTo(298 + jet * 10, 234, 298 + jet * 18, 265);
  c.lineWidth = 2.4;
  c.strokeStyle = '#ecf2ce';
  c.stroke();
  a.ellipse(298 + jet * 18, 265, 2.4, 1.4, '#eef7d7');
  a.ellipse(206, 326, 27, 6, '#354f4e');
  a.ellipse(211, 310, 17, 13, '#8da76b', '#435b50', 2);
  a.ellipse(218, 299, 10, 8, null, '#53785f', 2);
  const spout = is('can') ? 236 : 173;
  a.path([[211, 314], [spout, 299], [spout, 291]], null, '#688b63', 6);
  a.path([[spout - 5, 290], [spout + 5, 290]], null, '#d0c780', 4);
  a.path([[369, 325], [369, 291]], null, '#694e4e', 3);
  a.path([[349, 290], [385, 290], [384, 307], [349, 307]], '#eee0a9', '#805d54', 1.5);
  a.text(is('label') ? 'B–8' : 'B–3', 367, 302, 11, '#464b49');
  foliage(a, 0, 380, 76, 122, greens);
  foliage(a, 594, 380, 77, 54, greens);
}
