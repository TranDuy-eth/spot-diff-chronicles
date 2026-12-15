export const DIFFICULTY_TIERS = Object.freeze([
  Object.freeze({ numeral: 'I', name: 'Field Survey', count: 10, seconds: 128 }),
  Object.freeze({ numeral: 'II', name: 'Archivist Shift', count: 13, seconds: 118 }),
  Object.freeze({ numeral: 'III', name: 'Master Forgery', count: 16, seconds: 108 }),
]);

export const FORGERY_TYPES = Object.freeze([
  'Reflection Lie', 'Count Rhythm', 'Mechanism Angle', 'Trim Swap', 'Shadow Drift', 'Micro-Camouflage',
]);

export function selectCluesForSet(world, tier) {
  return world.differences.slice(0, DIFFICULTY_TIERS[tier].count);
}

export function buildEscalatingCampaign(worlds) {
  return worlds.flatMap((world, worldIndex) => DIFFICULTY_TIERS.map((difficulty, tier) => ({
    id: `${worldIndex + 1}-${tier + 1}`,
    worldIndex,
    tier,
    difficulty,
    world,
    clues: selectCluesForSet(world, tier),
  })));
}
