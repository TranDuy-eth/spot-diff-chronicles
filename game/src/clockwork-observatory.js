import { book, bottle, crate, dial, lantern, moon, plaque, randomSequence, shadow, TAU } from './scene-art.js';

function gear(a, x, y, radius, teeth, phase = 0) {
  const outline = [];
  for (let i = 0; i < teeth * 4; i++) {
    const angle = phase + i * TAU / (teeth * 4);
    const edge = i % 4 < 2 ? radius : radius * .85;
    outline.push([x + Math.cos(angle) * edge, y + Math.sin(angle) * edge]);
  }
  a.path(outline, a.gradient(x, y - radius, x, y + radius, '#cf9e65', '#795352'), '#3a3347', 2);
  a.ellipse(x, y, radius * .68, radius * .68, '#463e52', '#e7ad70', 1);
  for (let i = 0; i < 5; i++) {
    const angle = phase + i * TAU / 5;
    a.path([[x, y], [x + Math.cos(angle) * radius * .69, y + Math.sin(angle) * radius * .69]], null, '#b27f62', radius * .12);
  }
  a.ellipse(x, y, radius * .24, radius * .24, '#e9b97e', '#805659', 2);
}

function dome(a, is) {
  const c = a.ctx;
  a.rect(0, 0, 600, 380, a.gradient(0, 0, 600, 360, '#3a4562', '#212d47', '#665563'));
  a.arch(118, -24, 364, 296, a.gradient(175, 15, 411, 244, '#203751', '#34546d', '#75617d'), '#996d64', 13);
  c.save();
  a.arch(124, -18, 352, 290, null);
  c.clip();
  a.glow(320, 92, 137, '#7887c2', .57);
  const random = randomSequence(126);
  for (let i = 0; i < 144; i++) {
    const x = 124 + random() * 352;
    const y = random() * 271;
    const radius = i % 15 ? .45 + random() * .85 : 2;
    a.ellipse(x, y, radius, radius, i % 4 ? '#f7e5bfaa' : '#9de0edaa');
  }
  moon(a, 350, 55, 22, true);
  const stars = [[180, 93], [205, 74], [230, 86], [249, 56]];
  if (!is('star')) stars.push([269, 67]);
  a.path(stars, null, '#b9e1e475', 1);
  for (const [x, y] of stars) a.ellipse(x, y, 2.8, 2.8, '#fff1c1');
  a.path([[115, 233], [163, 197], [207, 224], [259, 183], [294, 216], [350, 192],
    [449, 233], [489, 209], [489, 272], [115, 272]], '#323a56');
  c.restore();
  a.arch(134, -9, 332, 272, null, '#d6a177', 2);
  for (const [x, top] of [[152, 62], [221, 10], [380, 10], [449, 62]]) {
    a.path([[x, top], [x, 252]], null, '#866879', 4);
    a.path([[x + 2, top], [x + 2, 252]], null, '#dab08a94', 1);
  }
  a.path([[123, 152], [478, 152]], null, '#8a6b78', 4);
  for (const x of [12, 94, 503, 585]) {
    a.rect(x - 4, 0, 11, 291, '#252b42');
    a.rect(x, 0, 2, 290, '#be8f746e');
  }
  a.rect(0, 267, 600, 113, a.gradient(0, 267, 0, 379, '#634e5d', '#3b4352', '#2b2e45'));
  a.rect(0, 252, 600, 15, '#9c736a');
  a.rect(0, 255, 600, 3, '#edb585');
  for (let x = -350; x < 950; x += 64) a.path([[300 + (x - 300) * .32, 267], [x, 380]], null, '#242a417b', 2);
  for (const y of [281, 300, 327, 361]) a.path([[0, y], [600, y]], null, '#aa778049');
}

function telescope(a, warmLens) {
  const c = a.ctx;
  a.ellipse(303, 350, 107, 17, '#171b31a8');
  a.path([[283, 252], [220, 349], [243, 349], [297, 280], [309, 350], [327, 350], [316, 267],
    [367, 343], [383, 339], [325, 239]], '#855f60', '#29263c', 3);
  a.path([[288, 266], [229, 345]], null, '#dba376', 3);
  a.path([[315, 269], [376, 338]], null, '#dba376', 3);
  gear(a, 303, 250, 31, 13, .12);
  c.save();
  c.translate(305, 216);
  c.rotate(-.57);
  a.path([[-110, -13], [-14, -23], [91, -28], [95, 28], [-14, 23], [-110, 12]],
    a.gradient(0, -28, 0, 28, '#f7c589', '#b98563', '#695368', '#534452'), '#343247', 2.5);
  a.rect(-123, -9, 18, 18, '#583d50');
  a.rect(-129, -14, 7, 28, '#be8e6b');
  for (const [x, width, h] of [[-85, 8, 32], [-29, 12, 45], [41, 9, 52], [82, 15, 58]]) {
    a.rect(x, -h / 2, width, h, a.gradient(x, -h / 2, x, h / 2, '#ffe0a2', '#82606b', '#a77962'));
  }
  a.ellipse(97, 0, 8.5, 27, '#382c4a', '#eab87b', 2);
  a.ellipse(99, 0, 4, 20, warmLens ? '#f18077' : '#8de0d8');
  a.path([[-85, -7], [74, -17]], null, '#ffe8b58c', 1.5);
  c.restore();
}

export function drawObservatory(a, is) {
  dome(a, is);
  gear(a, 60, 93, 36, 13);
  gear(a, 91, 128, 23, 10, .45);
  gear(a, 48, 151, 26, 12);
  dial(a, 545, 83, 35, is('clock') ? 1.37 : .65);
  a.path([[545, 119], [545, 166]], null, '#a97b69', 3);
  a.ellipse(is('pendulum') ? 551 : 545, 172, 8, 10, '#e2ac75', '#5c485c', 2);
  lantern(a, 77, 210, 15, is('lamp') ? '#e9d594' : '#ffae78');
  lantern(a, 536, 220, 13);
  telescope(a, is('lens'));
  a.ellipse(113, 334, 84, 12, '#242237ae');
  crate(a, 46, 283, 66, 44, '#916250');
  crate(a, 107, 300, 52, 36, '#77545c');
  a.ellipse(79, 282, 25, 6, '#cba780', '#615064', 2);
  {
    a.path([[116, 292], [142, 282], [162, 288], [136, 299]], '#944e61', '#362d46', 2);
    a.path([[116, 292], [136, 299], [163, 288], [162, 294], [137, 305], [116, 299]], '#e6bd8e', '#664959');
    a.path([[126, 291], [is('book') ? 139 : 145, is('book') ? 291 : 285]], null, '#e4b589', 1.6);
  }
  a.path([[420, 309], [566, 310], [562, 326], [425, 323]], '#96696a', '#302a42', 2);
  for (const x of [434, 551]) a.path([[x, 320], [x - 4, 357]], null, '#392d46', 8);
  a.path([[440, 306], [469, 278], [510, 282], [486, 311]], '#d5ba98', '#604d5a', 1.5);
  if (is('chart')) {
    a.path([[452, 303], [477, 284], [491, 298]], null, '#825368', 2);
  } else {
    a.ellipse(476, 296, 14, 7, null, '#7d5067', 1.8, -.4);
    a.ellipse(477, 295, 4, 3, '#9b6172');
  }
  for (let i = 0; i < (is('vials') ? 2 : 3); i++) {
    const x = 525 + i * 13;
    a.rect(x, 289 - i * 3, 6, 17 + i * 3, i % 2 ? '#95c4b2' : '#cb8673');
    a.rect(x + 1, 285 - i * 3, 4, 4, '#e2b38e');
  }
  for (const [x, y, width] of [[13, 53, 89], [498, 48, 86], [9, 247, 95], [498, 250, 90]]) {
    a.rect(x, y, width, 4, '#a57469');
    a.rect(x, y + 4, width, 3, '#352d45');
    for (let i = 0; i < 7; i++) a.ellipse(x + 6 + i * 12, y + 1.5, 1.2, 1.2, '#f0bd88');
  }
  for (let i = 0; i < (is('spines') ? 5 : 6); i++) book(a, 15 + i * 12, 52, 10, 15 + i % 3 * 5,
    ['#a37770', '#7a8e89', '#ad8a68'][i % 3], i % 3 === 0);
  for (let i = 0; i < 6; i++) bottle(a, 508 + i * 12, 47, 7, 10 + i % 3 * 4, i === 2 && is('essence') ? '#ba826f' : '#78a198');
  a.path([[456, 73], [473, 73], [473, 129], [456, 129]], '#494159', '#a48078', 1.5);
  for (let i = 0; i < 6; i++) a.path([[459, 81 + i * 8], [467, 81 + i * 8]], null, '#d7a981');
  a.path([[457, is('slider') ? 103 : 117], [471, is('slider') ? 100 : 114]], null, '#eab679', 2.4);
  plaque(a, 382, 276, 29, is('serial') ? 'E-17' : 'E-11');
  for (let x = 180; x < 430; x += 17) {
    a.ellipse(x, 259, 1.6, 1.6, '#f2cc95');
    a.path([[x - 3, 254], [x + 3, 254]], null, '#724b62');
  }
  a.path([[189, 112], [193, 108], [202, 111], [198, 116]], '#a1bca959');
  a.path([[192, is('glint') ? 122 : 121], [is('glint') ? 207 : 202, 117]], null, '#e3cfad83', 1.5);
  a.path([[152, 336], [187, 333], [202, 346], [168, 351]], '#a3837878', '#baa38966');
  shadow(a, 175, 341, 25, is('shadow') ? -1 : 1, '#161829cc');
  a.ellipse(175, 340, 8, 3, '#c59572', '#60485b');
  for (let i = 0; i < (is('screws') ? 3 : 4); i++) {
    a.ellipse(498 + i * 9, 325, 2.1, 2.1, '#ceab83', '#47384e');
  }
  a.ellipse(33, 218, 8.5, 8.5, '#4c4257', '#ac886e', 1.4);
  a.path([[33, 218], [is('valve') ? 39 : 33, is('valve') ? 214 : 210]], null, '#e4b383', 2);
}
