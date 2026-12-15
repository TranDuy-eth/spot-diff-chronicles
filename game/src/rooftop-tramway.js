import { bird, crate, dial, lantern, plaque, randomSequence, shadow } from './scene-art.js';

function rooftop(a, x, y, width, height, color, lit, altered) {
  a.rect(x, y, width, height, color);
  a.path([[x - 5, y], [x + width * .45, y - 15], [x + width + 8, y], [x + width, y + 5], [x, y + 5]], '#635168', '#4d4359');
  for (let row = 0; row < Math.floor(height / 20); row++) {
    for (let i = 1; i < width / 12 - 1; i++) {
      const wx = x + i * 12, wy = y + row * 20 + 9;
      a.rect(wx - 2, wy - 1, 8, 10, '#4c455b');
      a.rect(wx, wy, 4, 6, lit && (i + row) % 3 ? '#eab282' : '#8ca6a3');
      if (altered && i === 2 && row === 0) a.rect(wx, wy, 4, 6, '#bd8c8c');
    }
  }
}

function drawTram(a, is) {
  a.ellipse(340, 290, 157, 20, '#2b384ecc');
  a.path([[189, 179], [250, 124], [468, 115], [527, 151], [519, 261], [455, 281], [190, 270]],
    a.gradient(192, 122, 482, 281, '#c0957d', '#99716a', '#804e5b', '#563e53'), '#423647', 3);
  a.path([[186, 181], [250, 119], [469, 111], [535, 151], [518, 163], [252, 166]], '#836775', '#503d55', 3);
  for (let i = 0; i < 13; i++) {
    const x = 243 + i * 20;
    a.path([[x, 141], [x + (i === 5 && is('roof') ? 14 : 21), 163]], null, '#e3aa83', 1.4);
  }
  a.path([[188, 214], [248, 205], [517, 203]], null, '#e3b684', 4);
  a.path([[188, 222], [248, 218], [517, 215]], null, '#5a445b', 3);
  a.path([[248, 166], [248, 272]], null, '#4d3850', 3);
  for (let i = 0; i < 7; i++) {
    const x = 259 + i * 36, y = 171 - i * .8;
    a.arch(x, y, 28, 32, a.gradient(x, y, x + 14, y + 31, '#d9c79a', '#6c8186'), '#e4b882', 1.5);
    a.path([[x + 14, y + 4], [x + 14, y + 31]], null, '#614d5f', 1.6);
    a.path([[x + 2, y + 21], [x + (i === 5 && is('glass') ? 12 : 24), y + 10]], null, '#fff0c18e', 2);
    if (i % 3 === 1) {
      a.ellipse(x + 8, y + 19, 3.7, 4.1, '#5b5569');
      a.path([[x + 4, y + 29], [x + 5, y + 23], [x + 12, y + 23], [x + 15, y + 29]], '#606076');
    }
  }
  a.path([[197, 185], [237, 174], [237, 204], [197, 210]], '#5b777f', '#d5a67e', 2);
  a.path([[205, 201], [is('wiper') ? 229 : 218, 185]], null, '#293c54', 2.4);
  plaque(a, 322, 249, 51, is('route') ? 'ROUTE 7' : 'ROUTE 1');
  for (let i = 0; i < 7; i++) {
    const x = 380 + i * 17;
    a.path([[x, 228], [x, 258]], null, '#a66c6b');
    a.ellipse(x + 4, 240, 1.5, 1.5, i === 3 && is('rivets') ? '#745765' : '#e9bd8a');
    a.ellipse(x + 4, 253, 1.5, 1.5, '#d59978');
  }
  for (const x of [268, 434]) {
    a.ellipse(x, 274, 16, 15, '#354056', '#45394e', 2);
    a.ellipse(x, 274, 8, 8, '#ad8d80', '#d39e83');
  }
  for (const [x, y] of [[202, 235], [231, 230]]) {
    a.glow(x, y, 22, '#ffe0a3', .35);
    a.ellipse(x, y, 5, 5, x === 231 && is('headlamp') ? '#eac185' : '#f9dab2', '#724a59');
  }
}

export function drawTramway(a, is) {
  a.rect(0, 0, 600, 380, a.gradient(0, 0, 0, 380, '#404b76', '#ad7f8b', '#ddad85', '#777e8e', '#354762'));
  a.glow(364, 100, 164, '#f5c49a', .69);
  const random = randomSequence(312);
  for (let i = 0; i < 64; i++) {
    a.ellipse(random() * 600, random() * 120, 8 + random() * 24, 1 + random() * 2, '#ffd4ad26');
  }
  for (let i = 0; i < 20; i++) {
    const height = 22 + random() * 74;
    const step = i * 31;
    rooftop(a, step - 12, 224 - height, 23 + random() * 23, height, i % 2 ? '#786b80' : '#8f7884', false, false);
  }
  for (const [x, y, w] of [[27, 191, 29], [112, 214, 31], [507, 190, 22], [569, 193, 39]]) {
    a.path([[x, y], [x, y - 10], [x + w, y - 10], [x + w, y]], null, '#504d68', 1.5);
    for (let i = 4; i < w; i += 6) a.path([[x + i, y], [x + i, y - 10]], null, '#6d5872', 1.2);
  }
  for (const [x, y, w, h] of [[0, 153, 74, 105], [74, 176, 58, 75], [131, 149, 62, 95], [515, 137, 86, 132]]) {
    rooftop(a, x, y, w, h, '#9c777f', true, x === 0 && is('windows'));
  }
  for (const [x, y] of [[79, 128], [155, 124], [475, 103], [556, 108]]) {
    a.path([[x, y], [x, y + 103]], null, '#554e66', 2);
    a.path([[x - 9, y + 2], [x + 9, y + 2]], null, '#614c66', 2);
    a.ellipse(x + 9, y + 2, 2, 1.6, '#dbb08c');
  }
  a.path([[0, 139], [155, 130], [315, 102], [475, 105], [600, 134]], null, '#5c4e67', 1.8);
  a.path([[310, 108], [353, is('trolley') ? 94 : 98], [381, 122]], null, '#60495e', 3);
  const ledge = [[58, 103], [111, 141], [168, 129]];
  for (const [x, y] of ledge) bird(a, x + (x === 58 && is('pigeon') ? 10 : 0), y, '#c39887', x === 111 ? -1 : 1);
  a.path([[0, 259], [137, 241], [510, 243], [600, 251], [600, 380], [0, 380]], '#5c5b70', '#47465f', 2);
  for (let i = 0; i < 13; i++) {
    const x = -125 + i * 61, y = 326 + i % 2 * 12;
    a.path([[x - 8, y + 5], [x + 29, y - 5], [x + 49, y + 4], [x + 4, y + 13]], i % 2 ? '#a2797978' : '#6e7183', '#454c658e');
  }
  a.path([[0, 321], [600, 303]], null, '#373d56', 10);
  a.path([[0, 320], [600, 302]], null, '#d5bc9b', 2);
  a.path([[0, 296], [600, 284]], null, '#2e3a55', 7);
  a.path([[0, 295], [600, 283]], null, '#c49683', 1.6);
  drawTram(a, is);
  lantern(a, 45, 228, 10);
  for (let i = 0; i < (is('fringe') ? 2 : 3); i++) a.path([[41 + i * 4, 237], [41 + i * 4, 243]], null, '#e4b28a', 1.8);
  dial(a, 126, 216, 14, is('station') ? .6 : -.15);
  plaque(a, 52, 252, 32, is('sign') ? 'VIA 1' : 'VIA R');
  crate(a, 41, 276, 45, 24);
  for (let i = 0; i < (is('bolts') ? 3 : 4); i++) a.ellipse(49 + i * 8, 283, 1.8, 1.8, '#e5b58a', '#6f5668');
  for (const [x, y, coat] of [[99, 264, '#934f62'], [157, 267, '#667b89'], [553, 267, '#b28273']]) {
    a.ellipse(x + 3, y + 24, 10, 3, '#323d565c');
    a.path([[x - 1, y + 14], [x - 3, y + 24], [x, y + 24]], null, '#44364e', 2.4);
    a.path([[x + 3, y + 14], [x + 5, y + 24], [x + 8, y + 24]], null, '#44364e', 2.4);
    a.path([[x - 4, y + 4], [x + 4, y + 4], [x + 8, y + 18], [x - 8, y + 17]], coat, '#50394f');
    a.ellipse(x, y + 1, 4, 4, '#d6a286', '#5f5369');
    a.ellipse(x, y - 2, 6, 1.4, '#635669');
  }
  shadow(a, 142, 345, 24, is('shadow') ? -1 : 1, '#1b263dd4');
  a.ellipse(141, 344, 8.5, 3, '#c3917d', '#5f4b65');
  for (let i = 0; i < 6; i++) a.path([[483 + i * 14, 345], [493 + i * 14, 341]], null, i === 3 && is('reflector') ? '#d38c8b' : '#e8c398', 2);
  for (const [x, y] of [[188, 348], [210, 353], [235, 356]]) {
    a.path([[x - 4, y], [x, y - 2], [x + 4, y]], null, x === 210 && is('tile') ? '#8bb3a8' : '#d2a284', 1.7);
  }
}
