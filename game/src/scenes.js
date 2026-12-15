import { FORGERY_TYPES, buildEscalatingCampaign } from './difficulty-sets.js';
import { Illustration, finishIllustration } from './scene-art.js';
import { drawHarbor } from './lantern-harbor.js';
import { drawObservatory } from './clockwork-observatory.js';
import { drawConservatory } from './glasshouse-conservatory.js';
import { drawReef } from './deep-reef-research.js';
import { drawExpress } from './grand-midnight-express.js';
import { drawApothecary } from './alchemist-apothecary.js';
import { drawTramway } from './rooftop-tramway.js';
import { drawLibrary } from './celestial-library.js';

function world(title, shortTitle, region, draw, clues) {
  const differences = clues.map(([id, label, type, x, y, rx, ry = rx]) => ({
    id, label, category: FORGERY_TYPES[type], x, y, rx, ry,
  }));
  return { title, shortTitle, region, draw, differences };
}

export const worlds = [
  world('Lantern Harbor Night Market', 'Harbor Bazaar', 'WATERFRONT', drawHarbor, [
    ['reflection', 'Wake Reflection', 0, 348, 281, 17, 10],
    ['fruit', 'Fruit Tray Count', 1, 135, 208, 14, 9],
    ['plaque', 'Quay Plaque Glyph', 5, 77, 159, 14, 9],
    ['bird', 'Gull Perch', 2, 415, 296, 16, 10],
    ['pennant', 'Pennant Reversed', 2, 290, 138, 25, 12],
    ['awning', 'Twisted Awning Stripe', 3, 526, 207, 14, 13],
    ['tassels', 'Lantern Tassels', 1, 198, 123, 12, 9],
    ['pot', 'Jar Glaze Line', 3, 483, 277, 14, 9],
    ['cat', 'Cat Tail Curl', 2, 172, 325, 14, 13],
    ['coins', 'Coin Cluster', 1, 327, 343, 15, 9],
    ['bottle', 'Tea Bottle Tint', 5, 535, 240, 9, 9],
    ['bollard', 'Bollard Shadow', 4, 215, 299, 23, 9],
    ['front', 'Basket Weave', 3, 71, 240, 12, 8],
    ['rigging', 'Rigging Links', 1, 241, 239, 14, 9],
    ['brace', 'Crate Brace', 2, 554, 300, 9, 13],
    ['cargo', 'Cargo Stamp', 5, 49, 307, 12, 8],
  ]),
  world('Grand Orrery & Clockwork Observatory', 'Clockwork Orrery', 'HILLTOP DOME', drawObservatory, [
    ['clock', 'Clock Hand Angle', 2, 554, 73, 15, 15],
    ['lamp', 'Lamp Glass Tint', 5, 77, 210, 13, 16],
    ['lens', 'Telescope Lens Hue', 5, 388, 163, 15, 19],
    ['star', 'Constellation Count', 1, 263, 64, 14, 11],
    ['book', 'Ledger Stamping', 3, 137, 288, 13, 9],
    ['pendulum', 'Pendulum Offset', 2, 547, 172, 13, 11],
    ['chart', 'Orbit Chart', 3, 475, 295, 20, 13],
    ['slider', 'Transit Vernier', 2, 464, 108, 11, 14],
    ['vials', 'Sample Vial Count', 1, 548, 294, 12, 14],
    ['glint', 'Window Glint', 0, 198, 119, 13, 8],
    ['spines', 'Reference Volume Count', 1, 80, 41, 13, 15],
    ['serial', 'Tripod Serial', 5, 382, 276, 15, 8],
    ['essence', 'Upper Shelf Vial', 5, 532, 37, 9, 12],
    ['shadow', 'Spool Shadow', 4, 175, 344, 26, 10],
    ['screws', 'Bench Rivet Count', 1, 524, 325, 12, 8],
    ['valve', 'Steam Valve Angle', 2, 33, 215, 10, 10],
  ]),
  world('Victorian Glasshouse Conservatory', 'Botanical Ward', 'BOTANICAL WING', drawConservatory, [
    ['orchid', 'Orchid Pigment', 5, 528, 177, 29, 18],
    ['basket', 'Planter Weave Count', 1, 85, 103, 18, 12],
    ['gauge', 'Humidity Needle', 2, 345, 74, 12, 11],
    ['petals', 'Blossom Count', 1, 128, 185, 12],
    ['pot', 'Planter Glaze', 5, 491, 245, 17, 10],
    ['butterfly', 'Butterfly Eyespot', 3, 463, 104, 13, 9],
    ['fountain', 'Fountain Jet', 2, 298, 257, 23, 13],
    ['can', 'Can Spout Offset', 2, 178, 295, 14, 11],
    ['label', 'Specimen Label', 5, 367, 299, 16, 9],
    ['vial', 'Cutting Vial Hue', 5, 405, 213, 8, 10],
    ['vent', 'Vent Lever', 2, 407, 52, 13, 12],
    ['perch', 'Finch Perch', 2, 258, 188, 16, 10],
    ['shade', 'Pebble Shadow', 4, 545, 338, 24, 10],
    ['fallen', 'Fallen Leaf Pose', 2, 338, 356, 11],
    ['nursery', 'Nursery Plate', 5, 261, 211, 14, 10],
    ['koi', 'Koi Reflection Count', 0, 314, 270, 10, 6],
  ]),
  world('Deep-Reef Research Pod', 'Deep-Reef Pod', 'PELAGIC STATION', drawReef, [
    ['fish', 'Fish Orientation', 2, 194, 121, 23, 11],
    ['coral', 'Coral Pigment', 5, 395, 240, 21, 19],
    ['jelly', 'Jellyfish Filaments', 1, 428, 123, 15, 17],
    ['dial', 'Pressure Gauge', 2, 202, 291, 14, 14],
    ['display', 'Depth Display', 5, 290, 298, 24, 10],
    ['mug', 'Mug Handle Orientation', 2, 394, 338, 22, 11],
    ['wave', 'Sonar Waveform', 2, 122, 299, 22, 13],
    ['shell', 'Scallop Ribs', 1, 329, 237, 14, 10],
    ['led', 'Status Indicator', 5, 393, 298, 9],
    ['log', 'Dive Log Entries', 1, 58, 343, 17, 9],
    ['bubbles', 'Bubble Trail Count', 1, 352, 46, 9, 10],
    ['beacon', 'Seabed Beacon Shadow', 4, 268, 224, 21, 9],
    ['glimmer', 'Viewport Light Streak', 0, 377, 93, 13, 8],
    ['serial', 'Console Serial', 5, 551, 345, 13, 10],
    ['toggle', 'Toggle Angle', 2, 136, 355, 10, 9],
    ['sample', 'Sample Tint', 5, 479, 347, 9, 11],
  ]),
  world('Grand Midnight Express', 'Midnight Express', 'ART DECO SLEEPER', drawExpress, [
    ['moon', 'Moon Glint Direction', 0, 84, 184, 16, 10],
    ['door', 'Compartment Number', 5, 300, 212, 13, 9],
    ['clock', 'Carriage Clock', 2, 300, 97, 13, 13],
    ['straps', 'Suitcase Straps', 1, 94, 48, 11, 15],
    ['hat', 'Hatband Width', 3, 534, 53, 14, 9],
    ['sconce', 'Sconce Tint', 5, 410, 153, 12, 15],
    ['pillow', 'Seat Cushion Stripes', 3, 73, 288, 15, 12],
    ['cups', 'Teacup Count', 1, 179, 265, 11],
    ['ticket', 'Ticket Stub', 1, 454, 274, 11, 9],
    ['vase', 'Bud Pigment', 5, 418, 237, 9],
    ['brooch', 'Runner Brooch', 5, 298, 348, 12, 9],
    ['tie', 'Curtain Tie Color', 3, 22, 188, 12, 13],
    ['badge', 'Carriage Badge', 5, 216, 225, 14, 8],
    ['novels', 'Rack Novel Count', 1, 222, 66, 12, 10],
    ['mini', 'Bottle Tint', 5, 523, 311, 9, 11],
    ['stopper', 'Stopper Shadow', 4, 257, 311, 22, 10],
  ]),
  world('Alchemist’s Apothecary', 'Apothecary', 'PHIAL DISTRICT', drawApothecary, [
    ['stock', 'Shelf Stock Count', 1, 155, 136, 10, 13],
    ['still', 'Still Pressure Dial', 2, 308, 228, 11, 9],
    ['window', 'Transom Glint', 0, 252, 112, 12, 13],
    ['formula', 'Formula Plate', 5, 185, 274, 15, 9],
    ['seeds', 'Mortar Seed Count', 1, 429, 246, 11, 8],
    ['tincture', 'Tincture Hue', 5, 495, 92, 10, 12],
    ['wick', 'Lantern Glow', 5, 408, 111, 12, 14],
    ['seal', 'Cork Seal Color', 3, 61, 174, 9, 12],
    ['condensation', 'Condenser Glint', 0, 354, 228, 11, 9],
    ['folio', 'Folio Number', 5, 474, 251, 12, 10],
    ['antidote', 'Antidote Hue', 5, 201, 239, 10, 12],
    ['shadow', 'Stopper Shadow', 4, 393, 272, 24, 9],
    ['crate', 'Crate Stamp', 5, 53, 316, 12, 9],
    ['sprig', 'Herb Sprig Hue', 5, 555, 289, 13, 13],
    ['inlay', 'Floor Inlay Angle', 2, 308, 334, 10, 8],
    ['pendant', 'Transom Glass Stud', 3, 308, 39, 10],
  ]),
  world('Rooftop Tramway', 'Rooftop Tram', 'SKYLINE CIRCUIT', drawTramway, [
    ['route', 'Route Plaque', 5, 330, 249, 17, 9],
    ['glass', 'Tram Window Glint', 0, 452, 182, 15, 10],
    ['pigeon', 'Pigeon Perch', 2, 63, 102, 15, 10],
    ['station', 'Station Clock', 2, 128, 211, 11],
    ['trolley', 'Current Collector Angle', 2, 352, 98, 17, 9],
    ['headlamp', 'Headlamp Tint', 5, 231, 230, 10],
    ['wiper', 'Wiper Angle', 2, 220, 191, 15, 11],
    ['sign', 'Stop Plate', 5, 52, 252, 15, 9],
    ['roof', 'Roof Seam Braze', 3, 353, 152, 14, 12],
    ['bolts', 'Crate Bolt Count', 1, 72, 283, 10, 8],
    ['rivets', 'Tram Body Rivet', 1, 435, 240, 8],
    ['shadow', 'Track Bolt Shadow', 4, 141, 345, 25, 9],
    ['windows', 'Facade Window Tint', 5, 25, 165, 11],
    ['reflector', 'Track Reflector Hue', 5, 529, 343, 11, 8],
    ['tile', 'Platform Inlay Hue', 3, 210, 351, 11, 8],
    ['fringe', 'Lamp Fringe Count', 1, 48, 240, 9, 9],
  ]),
  world('Celestial Library', 'Celestial Library', 'MERIDIAN STACKS', drawLibrary, [
    ['drive', 'Orrery Drive Dial', 2, 301, 255, 10],
    ['atlas', 'Atlas Spine Tint', 5, 529, 66, 10, 13],
    ['planet', 'Planet Position', 2, 338, 191, 14, 10],
    ['volume', 'Missing Reference Volume', 1, 150, 119, 10, 15],
    ['pane', 'Window Reflection', 0, 232, 141, 12, 8],
    ['shelf', 'Shelf Number', 5, 394, 173, 15, 9],
    ['ink', 'Ink Vial Hue', 5, 92, 282, 10, 11],
    ['script', 'Folio Line Count', 1, 467, 290, 13, 10],
    ['star', 'Star Pane Enamel', 3, 345, 91, 10],
    ['rune', 'Catalog Glyph', 5, 193, 199, 13, 9],
    ['candle', 'Candle Shadow', 4, 206, 315, 27, 10],
    ['spine', 'Book Spine Band', 3, 79, 170, 10, 14],
    ['ladder', 'Ladder Rung Count', 1, 52, 230, 15, 8],
    ['arc', 'Orrery Arc Trim', 3, 254, 182, 13, 11],
    ['mosaic', 'Meridian Inlay', 5, 335, 350, 11, 9],
    ['binding', 'Ledger Binding Angle', 2, 550, 328, 13, 10],
  ]),
];

export const campaign = buildEscalatingCampaign(worlds);

export function renderScene(context, worldIndex, alteredClues = []) {
  const illustration = new Illustration(context);
  const enabled = new Set(alteredClues.map(({ id }) => id));
  worlds[worldIndex].draw(illustration, id => enabled.has(id));
  finishIllustration(illustration, 710 + worldIndex * 61);
}
