import { bird, bottle, crate, lantern, moon, plaque, randomSequence, shadow } from './scene-art.js';

function harborSky(a) {
  a.rect(0, 0, 600, 242, a.gradient(0, 0, 0, 235, '#344164', '#a45e70', '#ed9a70', '#f6be85'));
  a.glow(347, 124, 148, '#ffc889', .48);
  const random = randomSequence(124);
  for (let i = 0; i < 110; i++) {
    const x = random() * 630 - 18;
    const y = 8 + random() * 149;
    const w = 7 + random() * 33;
    a.ellipse(x, y, w, 1 + random() * 3, i % 3 ? '#fbc08a25' : '#583d6323');
  }
  a.glow(365, 62, 51, '#ffe0a2', .53);
  moon(a, 365, 62, 20);
  for (const [x, y] of [[317, 102], [341, 87], [394, 119]]) {
    a.path([[x - 7, y + 2], [x - 3, y], [x, y + 2], [x + 4, y - 1], [x + 8, y]], null, '#61475b', 1.5);
  }
  a.path([[0, 167], [99, 125], [167, 157], [214, 133], [246, 155], [282, 136], [343, 162], [390, 130],
    [445, 162], [510, 131], [600, 172], [600, 216], [0, 215]], '#80596a');
  a.path([[0, 175], [99, 145], [157, 166], [209, 154], [290, 175], [349, 153], [401, 165], [455, 150], [600, 177], [600, 214], [0, 214]], '#655269');
  for (let x = 104; x < 490; x += 13) {
    const y = 166 + random() * 27;
    a.rect(x, y, 9, 211 - y, '#493d54');
    a.path([[x - 1, y], [x + 4, y - 5], [x + 10, y]], '#613e53');
    if (x % 2) a.rect(x + 4, y + 5, 2, 4, '#f8ac79');
  }
  a.path([[394, 198], [398, 157], [407, 157], [411, 198]], '#443a51');
  a.path([[395, 157], [403, 148], [411, 157]], '#51394f');
  a.rect(399, 159, 8, 7, '#ffcc89');
  a.glow(403, 162, 20, '#ffbe79', .54);
}

function harborWater(a, is) {
  a.rect(0, 202, 600, 178, a.gradient(0, 202, 0, 370, '#756070', '#387376', '#254953', '#303646'));
  const random = randomSequence(555);
  for (let i = 0; i < 219; i++) {
    const x = random() * 600;
    const y = 206 + random() * 172;
    const width = 3 + (y - 196) * .27 * random();
    const color = Math.abs(x - 351) < (y - 155) * .66 ? '#f6a77b76' : '#b6d0bc41';
    a.path([[x, y], [x + width, y]], null, i % 3 ? color : '#202b4b66', .7 + (y - 198) / 124);
  }
  // The skiff's silhouette and wake stay aligned on both plates.
  a.ellipse(306, 273, 82, 8, '#292b4593');
  a.path([[226, 251], [370, 243], [350, 267], [254, 271]], a.gradient(0, 242, 0, 271, '#b56857', '#3f3446'), '#513645', 2);
  a.path([[232, 252], [359, 246]], null, '#ffd197', 2);
  a.path([[292, 245], [292, 130]], null, '#573747', 3);
  a.path([[286, 150], [245, 234], [286, 230]], a.gradient(247, 169, 291, 223, '#ffe0a8', '#dc855d'), '#945d59');
  a.path([[297, 164], [347, 232], [297, 229]], a.gradient(296, 187, 351, 225, '#f3c48c', '#ad6570'), '#945d59');
  a.path([[289, 145], [289, 132], [is('pennant') ? 270 : 309, 136], [289, 145]], '#f17161', '#693e56');
  for (const m of [0, 1, 2]) {
    const y = 277 + m * 4;
    const x = 352 + m * 2 + (is('reflection') ? 7 : 0);
    a.path([[x - 17 + m * 3, y], [x + 6, y]], null, '#f5bf907d', 1.8);
  }
  for (const [x, y] of [[211, 216], [376, 215], [409, 236]]) {
    a.path([[x - 10, y], [x + 12, y], [x + 7, y + 4], [x - 7, y + 4]], '#563e55');
    a.path([[x + 2, y], [x + 2, y - 13], [x + 11, y - 1]], '#d39a77', '#634753');
  }
  a.path([[245, 233], [286, 219]], null, '#fff0bf88');
  a.ellipse(316, 258, 5, 3, '#ffbc82');
  for (const [x, y, w] of [[232, 278, 88], [269, 283, 72], [254, 288, 43], [299, 292, 58]]) {
    a.path([[x, y], [x + w, y]], null, '#493c557f', 2);
  }
}

function harborMarket(a, is) {
  const random = randomSequence(804);
  a.path([[0, 242], [132, 241], [198, 280], [254, 316], [600, 278], [600, 380], [0, 380]],
    a.gradient(0, 241, 500, 382, '#6e4e4d', '#80574c', '#453744'), '#d49165', 2);
  for (let row = 0; row < 10; row++) {
    const y = 262 + row * 14;
    for (let x = -18 + row % 2 * 14; x < 600; x += 29) {
      if (x > 128 + (y - 240) * 1.7 && y < 324 - (x - 254) * .105) continue;
      a.path([[x, y], [x + 23, y - 2], [x + 28, y + 7], [x + 4, y + 9]], random() > .46 ? '#af795945' : '#32263c41', '#e5a47423', .7);
    }
  }
  a.path([[0, 0], [130, 0], [151, 54], [151, 232], [0, 259]], a.gradient(0, 0, 155, 228, '#653d47', '#ab6154', '#583e47'), '#593243', 2);
  a.path([[0, 38], [139, 31], [159, 59], [0, 69]], '#913f50', '#5c334a', 2);
  for (let row = 0; row < 6; row++) {
    const y = 79 + row * 12;
    a.path([[0, y], [150, y - 12]], null, '#e0a07749');
    for (let x = 7 + row % 2 * 14; x < 150; x += 28) a.path([[x, y - x * .08], [x, y + 11 - x * .08]], null, '#552f453e');
  }
  for (let x = -12; x < 149; x += 12) a.path([[x, 41], [x + 20, 61]], null, '#d08566', 1);
  for (const [x, y, w, h] of [[24, 85, 32, 61], [88, 72, 28, 54], [60, 166, 38, 72]]) {
    a.arch(x - 4, y - 4, w + 8, h + 4, '#613747', '#bd775b', 2);
    a.arch(x, y, w, h, a.gradient(x, y, x + w, y + h, '#f6ba76', '#ab604d'), '#4d3245', 2);
    a.path([[x + w / 2, y + 4], [x + w / 2, y + h]], null, '#64394a', 2);
    a.path([[x, y + h * .55], [x + w, y + h * .55]], null, '#64394a', 2);
  }
  a.path([[0, 154], [144, 137], [172, 169], [0, 195]], '#bf625a', '#593544', 2);
  for (let x = -25; x < 150; x += 33) {
    a.path([[x, 155 - x * .119], [x + 14, 153 - x * .119], [x + 38, 186 - x * .148], [x + 20, 189 - x * .148]], '#efb683');
  }
  a.path([[0, 195], [170, 169]], null, '#f5be86', 2);
  for (let x = 5; x < 165; x += 14) {
    a.ellipse(x, 195 - x * .153, 6, 2.7, '#8e4851', '#e8ac78', .7);
  }
  a.path([[8, 209], [187, 203], [202, 216], [14, 224]], '#a57855', '#503d40');
  a.path([[14, 224], [202, 216], [196, 252], [15, 268]], a.gradient(10, 215, 200, 256, '#684447', '#4f3341'), '#352b38', 2);
  for (let x = 18; x < 196; x += 14) a.path([[x, 226], [x, 250]], null, '#a76a594a');
  for (const [x, y, size] of [[24, 206, 14], [61, 204, 16], [104, 202, 17], [154, 200, 13]]) {
    a.ellipse(x, y, size, 6, '#6a4345', '#cc9c6f');
    for (let index = 0; index < 8; index++) {
      const dx = random() * size * 1.45 - size * .72;
      const dy = random() * 8;
      a.ellipse(x + dx, y - dy, 3.2, 3.2, x === 104 ? '#ee7748' : x === 61 ? '#f5b053' : '#adb367', '#613c4870');
    }
  }
  for (let i = 0; i < (is('fruit') ? 3 : 4); i++) a.ellipse(127 + i * 5.2, 209 - i % 2, 2.4, 2.5, '#e1a36a', '#613e4f');
  // A lantern cord sags from the facade toward the tea stall.
  const c = a.ctx;
  c.beginPath();
  c.moveTo(126, 45);
  c.bezierCurveTo(198, 129, 257, 119, 291, 101);
  c.strokeStyle = '#663b49';
  c.lineWidth = 1.8;
  c.stroke();
  lantern(a, 156, 84, 13);
  lantern(a, 198, 109, 15);
  for (let i = 0; i < (is('tassels') ? 3 : 4); i++) a.path([[192 + i * 4, 121], [191 + i * 4, 128 + i % 2]], null, '#f5ba7f', 1.2);
  lantern(a, 247, 120, 12);
  lantern(a, 279, 115, 9);

  a.path([[436, 109], [600, 82], [600, 291], [438, 282]], a.gradient(445, 112, 585, 286, '#965d54', '#533d48'), '#503144', 2);
  a.path([[412, 120], [462, 65], [600, 49], [600, 102], [432, 129]], a.gradient(473, 63, 484, 124, '#753d50', '#a45556'), '#603444', 2);
  for (let x = 428; x < 635; x += 15) a.path([[x + 32, 73 - (x - 428) * .115], [x, 122 - (x - 428) * .13]], null, '#e69a7170', 2);
  a.arch(491, 124, 70, 122, '#4c3a49', '#d6966b', 3);
  a.arch(499, 132, 54, 105, a.gradient(500, 131, 550, 238, '#ffe4a3', '#a96453'), '#633d49', 2);
  a.path([[526, 135], [526, 237], [552, 238], [552, 238]], null, '#674047', 3);
  a.path([[500, 183], [552, 183]], null, '#674047', 3);
  a.path([[474, 196], [571, 191], [585, 215], [461, 221]], '#397e77', '#613d4a', 2);
  for (let x = 470; x < 573; x += 23) {
    const shift = x === 516 && is('awning') ? -7 : 0;
    a.path([[x + 7, 197], [x + 16, 197], [x + 10 + shift, 218], [x + shift, 219]], '#f3be83');
  }
  a.rect(452, 133, 35, 29, '#473646');
  a.rect(454, 135, 31, 25, '#5d4a49');
  a.text('TEA', 469.5, 152, 12, '#ffe0a2');
  lantern(a, 575, 163, 14);
  a.ellipse(114, 341, 82, 15, '#29273ab8');
  crate(a, 23, 288, 54, 38);
  crate(a, 63, 309, 54, 38);
  crate(a, 112, 282, 57, 44);
  a.ellipse(113, 279, 28, 7, '#382e40');
  a.ellipse(116, 275, 23, 7, '#d48b5c', '#653e47');
  a.ellipse(116, 273, 18, 4, '#6e4548', '#f4bd87');
  a.ellipse(493, 347, 95, 14, '#29273ab8');
  crate(a, 449, 293, 59, 50);
  crate(a, 520, 274, 48, 46);
  {
    a.ellipse(482, 297, 15, 5, '#603b40');
    a.ellipse(482, 277, 13, 20, a.gradient(469, 272, 494, 285, '#ffd088', '#8c4d51'), '#673c47');
    a.ellipse(482, 258, 9, 4, '#d89366', '#70414b');
    a.path([[471, 277], [493, is('pot') ? 280 : 277]], null, '#ffe1a5', 2);
  }
  for (const [x, y] of [[213, 284], [385, 311], [407, 302]]) {
    a.rect(x, y - 14, 5, 17, '#593b42');
    a.ellipse(x + 2.5, y - 14, 2.5, 2, '#dc9875');
  }
  plaque(a, 77, 159, 24, is('plaque') ? 'Q·7' : 'Q·1');
  for (let i = 0; i < 9; i++) {
    bottle(a, 495 + i * 10, 246 - i * .32, 6, 9 + i % 3 * 3, i === 4 && is('bottle') ? '#8cc0aa' : ['#789a82', '#a6736e', '#a98767'][i % 3]);
  }
  for (let i = 0; i < 5; i++) {
    const x = 27 + i * 22;
    a.ellipse(x, 244 - i * 1.2, 7, 3, '#825255', '#bd8763');
    a.path([[x - 5, 242 - i], [x + 4, 244 - i]], null, i === 2 && is('front') ? '#8db2a2' : '#efb583');
  }
  for (const [x, y] of [[174, 267], [193, 279], [215, 293], [237, 308]]) {
    shadow(a, x, y + 6, 18, x === 215 && is('bollard') ? -1 : 1);
    a.ellipse(x, y + 7, 5, 2, '#70474b');
    a.rect(x - 2, y - 4, 4, 11, '#bd8b65');
  }
  bird(a, 410 + (is('bird') ? 9 : 0), 299, '#8b7a78');
  for (const [x, y, color] of [[73, 89, '#a68378'], [111, 101, '#a89372'], [135, 90, '#8c857c']]) {
    a.ellipse(x, y, 2.6, 2.8, color);
    a.path([[x - 3, y + 7], [x + 2, y + 4], [x + 6, y + 8]], color);
  }
  const links = is('rigging') ? 4 : 5;
  for (let i = 0; i < links; i++) a.ellipse(229 + i * 5, 235 + i * 1.5, 2.8, 1.6, null, '#e2b289', 1.15);
  for (let i = 0; i < 6; i++) {
    a.ellipse(465 + i * 9, 343 + i % 2 * 2, 2, 1.4, '#d1a178');
    a.path([[545 + i * 6, 321], [542 + i * 6, 329]], null, '#e0a1777a');
  }
  a.path([[529, 301], [555, 301], [555, is('brace') ? 289 : 310]], null, '#eab07a', 2);
  c.beginPath();
  c.moveTo(152, 329);
  c.quadraticCurveTo(171, 332, is('cat') ? 183 : 178, is('cat') ? 328 : 315);
  c.lineWidth = 3;
  c.strokeStyle = '#523646';
  c.stroke();
  a.ellipse(146, 328, 12, 5, '#624455');
  a.ellipse(139, 323, 5, 5, '#624455');
  a.path([[135, 322], [135, 316], [141, 320]], '#624455');
}

export function drawHarbor(a, is) {
  harborSky(a);
  harborWater(a, is);
  harborMarket(a, is);
  {
    const coins = [[313, 341], [325, 346], [336, 340]];
    for (const [x, y] of is('coins') ? coins.slice(0, 2) : coins) {
      a.ellipse(x, y + 2, 4.5, 2.6, '#382938');
      a.ellipse(x, y, 4.5, 2.6, '#e5a750', '#633d49');
    }
  }
  a.path([[31, 299], [71, 299]], null, '#e5a9787f');
  plaque(a, 49, 307, 21, is('cargo') ? 'N·4' : 'H·8');
}
