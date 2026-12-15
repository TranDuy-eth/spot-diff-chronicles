import { Illustration, finishIllustration } from './scene-art.js';
import { drawHarbor } from './lantern-harbor.js';
import { drawObservatory } from './clockwork-observatory.js';
import { drawConservatory } from './glasshouse-conservatory.js';
import { drawReef } from './deep-reef-research.js';
import { drawExpress } from './grand-midnight-express.js';

function makeCase(title, shortTitle, briefing, region, seconds, draw, clues) {
  const differences = clues.map(([id, label, x, y, rx, ry = rx]) => ({ id, label, x, y, rx, ry }));
  return { title, shortTitle, briefing, region, seconds, draw, differences };
}

export const cases = [
  makeCase('Lantern Harbor Market', 'Lantern Harbor', 'Nightfall at the quay. Compare both plates for seven alterations.', 'WATERFRONT', 105, drawHarbor, [
    ['lantern', 'Lantern color', 198, 109, 19, 21],
    ['awning', 'Tea stall awning', 522, 206, 64, 16],
    ['pennant', 'Skiff pennant', 293, 140, 31, 14],
    ['pot', 'Terracotta jar', 482, 276, 18, 23],
    ['moon', 'Moon phase', 365, 62, 27],
    ['sign', 'Shop lettering', 469, 148, 19, 16],
    ['coins', 'Quayside coins', 325, 343, 19, 13],
  ]),
  makeCase('Clockwork Observatory', 'Clockwork Observatory', 'Read the instruments and look beyond the telescope.', 'HILLTOP DOME', 108, drawObservatory, [
    ['clock', 'Clock hands', 545, 83, 36],
    ['lamp', 'Observatory lamp', 77, 210, 18, 21],
    ['lens', 'Telescope lens', 388, 163, 18, 24],
    ['star', 'Constellation star', 263, 64, 15, 12],
    ['book', 'Closed ledger', 139, 295, 25, 14],
    ['pendulum', 'Clock pendulum', 545, 172, 14],
    ['chart', 'Chart notation', 475, 295, 22, 15],
    ['vials', 'Sample vial count', 538, 296, 21, 16],
  ]),
  makeCase('Glasshouse Conservatory', 'Glasshouse', 'Follow the paths between the specimen benches.', 'BOTANICAL WING', 108, drawConservatory, [
    ['orchid', 'Orchid color', 528, 178, 41, 25],
    ['basket', 'Hanging planter', 83, 73, 36, 44],
    ['gauge', 'Humidity gauge', 341, 80, 19],
    ['petals', 'Missing blossom', 128, 185, 15],
    ['pot', 'Planter glaze', 491, 246, 22, 14],
    ['butterfly', 'Butterfly', 463, 105, 17, 13],
    ['fountain', 'Fountain jet', 298, 257, 23, 14],
    ['can', 'Watering can spout', 205, 306, 37, 19],
    ['label', 'Specimen label', 367, 299, 20, 12],
  ]),
  makeCase('Deep-Reef Research Pod', 'Deep-Reef Pod', 'Check the viewport and console before the next survey.', 'PELAGIC STATION', 110, drawReef, [
    ['fish', 'Fish orientation', 194, 121, 25, 13],
    ['coral', 'Coral color', 395, 240, 30, 24],
    ['jelly', 'Jellyfish tentacles', 424, 122, 22, 19],
    ['dial', 'Pressure gauge', 208, 300, 25],
    ['display', 'Depth display', 292, 298, 32, 16],
    ['mug', 'Console mug', 395, 340, 17, 18],
    ['wave', 'Sonar waveform', 123, 302, 32, 17],
    ['shell', 'Scallop shell', 329, 237, 17, 13],
    ['led', 'Status indicator', 393, 298, 12, 12],
    ['log', 'Dive log entries', 54, 342, 18, 12],
  ]),
  makeCase('Grand Midnight Express', 'Midnight Express', 'Inspect the sleeper car from overhead rack to aisle runner.', 'SLEEPER CAR', 112, drawExpress, [
    ['moon', 'Moon reflection', 116, 125, 18],
    ['door', 'Compartment number', 300, 212, 17, 11],
    ['clock', 'Carriage clock', 300, 101, 20],
    ['straps', 'Suitcase straps', 83, 48, 27, 15],
    ['hat', 'Hat on the luggage rack', 534, 52, 26, 16],
    ['sconce', 'Sconce color', 410, 153, 16, 19],
    ['pillow', 'Seat cushion color', 71, 289, 29, 20],
    ['cups', 'Teacup count', 179, 265, 13],
    ['ticket', 'Ticket stub', 454, 274, 13, 11],
    ['vase', 'Bud vase', 416, 253, 12, 23],
    ['brooch', 'Brooch on the runner', 298, 348, 14, 11],
    ['tie', 'Curtain tie color', 22, 188, 13, 19],
  ]),
];

export function renderScene(context, index, altered) {
  const scene = cases[index];
  const illustration = new Illustration(context);
  scene.draw(illustration, id => altered && scene.differences.some(clue => clue.id === id));
  finishIllustration(illustration, 710 + index * 61);
}
