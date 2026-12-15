import { book, bottle, crate, dial, lantern, leaf, plaque, randomSequence, shadow, TAU } from './scene-art.js';

const glass = ['#729b94', '#a9898c', '#c49b67', '#8e91a7', '#a98768'];

function apothecaryCabinet(a, x, y, is) {
  a.arch(x, y, 145, 229, '#362d42', '#c29576', 3);
  a.arch(x + 7, y + 9, 131, 209, '#503a46', '#88615c', 2);
  const random = randomSequence(x + 19);
  for (let row = 0; row < 4; row++) {
    const shelf = y + 73 + row * 45;
    a.rect(x + 9, shelf, 128, 5, '#b38667');
    a.rect(x + 9, shelf + 5, 128, 3, '#3b2c44');
    for (let i = 0; i < 9; i++) {
      const bx = x + 18 + i * 13.35;
      const height = 11 + random() * 13;
      const hue = glass[(row + i) % glass.length];
      if (x < 200 && row === 1 && i === 8 && is('stock')) continue;
      if (row === 3 && i % 3 === 1) book(a, bx - 3, shelf, 8, height + 4, hue);
      else bottle(a, bx, shelf - 1, 6 + i % 3, height,
        x > 200 && row === 0 && i === 4 && is('tincture') ? '#e4b76f' : hue,
        x < 200 && row === 2 && i === 1 && is('seal') ? '#84c1b4' : '#d4a285');
    }
    for (let i = 0; i < 6; i++) a.ellipse(x + 16 + i * 22, shelf + 2, 1.5, 1.25, '#e9c191');
  }
}

function drawStill(a, x, y, is) {
  a.glow(x, y - 10, 65, '#f6a973', .65);
  a.ellipse(x, y + 19, 40, 10, '#382d43');
  a.ellipse(x, y + 13, 37, 9, '#d28760', '#553747', 2);
  a.ellipse(x, y - 5, 28, 22, a.gradient(x - 19, y - 29, x + 25, y + 14, '#f1bc7e', '#9f6260', '#624459'), '#6c464f', 2);
  a.ellipse(x, y - 18, 20, 13, null, '#e4ad768f', 1.4);
  a.path([[x - 5, y - 25], [x - 5, y - 44], [x + 37, y - 44], [x + 48, y - 34], [x + 48, y - 13]], null, '#c38a66', 6);
  a.path([[x - 5, y - 43], [x + 37, y - 44], [x + 48, y - 34]], null, '#f2c58a', 1.5);
  dial(a, x, y - 1, 11, is('still') ? .18 : -.55);
  bottle(a, x + 49, y + 5, 13, 19, '#83a491');
  a.path([[x + 41, y - 4], [x + (is('condensation') ? 46 : 54), y - 3]], null, '#e9dec3', 1.6);
}

export function drawApothecary(a, is) {
  a.rect(0, 0, 600, 380, a.gradient(15, 20, 585, 355, '#342e46', '#73524f', '#573e50', '#262c42'));
  a.glow(300, 126, 217, '#df9b71', .6);
  for (let row = 0; row < 12; row++) {
    for (let x = -36 + row % 2 * 33; x < 600; x += 67) {
      a.path([[x, row * 20], [x + 65, row * 20], [x + 65, row * 20 + 17]], null, '#d3997341');
    }
  }
  a.arch(194, 3, 212, 207, '#4a4053', '#ce9e73', 4);
  a.arch(207, 13, 186, 188, a.gradient(202, 26, 409, 210, '#485770', '#767883', '#ad8b76'), '#594252', 4);
  for (let i = 0; i < 8; i++) {
    const angle = Math.PI * i / 7;
    a.path([[300, 79], [300 + Math.cos(angle) * 88, 78 - Math.sin(angle) * 56]], null, '#bb9b82', 1.5);
  }
  a.path([[300, 27], [300, 198], [207, 198]], null, '#9c806e', 4);
  a.path([[212, 149], [391, 149]], null, '#9c806e', 3);
  for (let i = 0; i < 7; i++) {
    const x = 230 + i * 22, y = 118 - i % 3 * 9;
    a.path([[x - 8, y + 13], [x + 8, y - (i === 1 && is('window') ? 1 : 7)]], null, '#eedfb09c', 1.8);
  }
  apothecaryCabinet(a, 30, 29, is);
  apothecaryCabinet(a, 424, 29, is);
  lantern(a, 193, 110, 13);
  lantern(a, 408, 111, 13, is('wick') ? '#ebbe81' : '#ffcf9b');
  a.path([[0, 268], [201, 243], [423, 243], [600, 269], [600, 380], [0, 380]], '#55424c', '#372f44', 3);
  for (let row = 0; row < 7; row++) {
    const y = 274 + row * 16;
    for (let x = -20 + row % 2 * 29; x < 600; x += 57) {
      a.path([[x, y], [x + 54, y - 1], [x + 54, y + 13]], null, '#d299714a');
    }
  }
  a.path([[83, 272], [135, 235], [489, 235], [526, 269], [512, 287], [94, 287]], a.gradient(0, 231, 0, 294, '#bb8b6b', '#74525a'), '#422e43', 3);
  for (const x of [114, 482]) {
    a.path([[x, 283], [x - 4, 339]], null, '#3f3248', 10);
    a.path([[x + 1, 285], [x - 3, 334]], null, '#a57665', 2);
  }
  drawStill(a, 308, 231, is);
  for (let i = 0; i < 6; i++) {
    const x = 156 + i * 15, y = 257 - i % 2 * 7;
    bottle(a, x, y, 9, 14 + i % 3 * 4, i === 3 && is('antidote') ? '#c99881' : glass[i % 5]);
  }
  plaque(a, 185, 274, 29, is('formula') ? 'RX·7' : 'RX·1');
  a.ellipse(421, 250, 24, 7, '#674653', '#d4a380');
  for (let i = 0; i < (is('seeds') ? 4 : 5); i++) a.ellipse(408 + i * 6, 246 + i % 2, 2.3, 2, '#e9b784');
  a.path([[455, 258], [466, 243], [489, 246], [482, 264]], '#dcc197', '#735258', 1.3);
  a.text(is('folio') ? 'VII' : 'VIII', 474, 255, 8, '#694956');
  shadow(a, 393, 271, 24, is('shadow') ? -1 : 1);
  a.ellipse(393, 269, 8, 3, '#b38b74', '#5f4457');
  crate(a, 28, 298, 54, 37);
  plaque(a, 53, 316, 20, is('crate') ? 'B2' : 'A7');
  for (let i = 0; i < 7; i++) {
    const angle = i * .45;
    const x = 550 + Math.cos(angle) * 19, y = 318 - Math.sin(angle) * 30;
    leaf(a, x, y, 10, -.45 - angle * .3, i === 3 && is('sprig') ? '#b49d6a' : '#8b9f77');
  }
  a.ellipse(549, 320, 19, 8, '#a27b67', '#60495c');
  a.path([[532, 322], [567, 322], [560, 341], [539, 341]], '#856365', '#5d4358');
  for (const [x, y, radius] of [[236, 314, 10], [303, 334, 12], [366, 316, 10]]) {
    a.ellipse(x, y, radius, 3.5, '#695362', '#ab8371');
    const marker = x === 303 && is('inlay') ? .8 : -.4;
    a.path([[x, y], [x + Math.cos(marker) * 7, y + Math.sin(marker) * 3]], null, '#e7b88c', 1.4);
  }
  for (let i = 0; i < 4; i++) {
    const angle = i * TAU / 4 + .78;
    a.ellipse(298 + Math.cos(angle) * 14, 49 + Math.sin(angle) * 14, 2.4, 2.4,
      i === 3 && is('pendant') ? '#e2b688' : '#87b0ab', '#4e485c');
  }
}
