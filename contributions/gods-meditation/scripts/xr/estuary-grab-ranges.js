// Each boundary in the pinned Cat Island estuary index stream begins a house.
// Its walls, trim, windows and roof stay contiguous through the next boundary.
const shoreline = [
  2325, 2507, 2747, 2897, 3047, 3191, 3379, 3561, 3717, 3899, 4119,
  4257, 4445, 4659, 4803, 4985, 5185, 5405, 5651, 5871, 6147
];
const hillside = [
  13620, 13842, 14098, 14326, 14464, 14692, 14824, 14962,
  15162, 15334, 15500, 15672, 15928, 16150
];

export function tagEstuaryGrabRanges(scene) {
  const geometry = scene.getObjectByName("estuary")?.geometry;
  if (geometry?.getAttribute("position")?.count !== 33642 || geometry.index?.count !== 52650) return;
  if (geometry.userData.islandGrabRanges) return;
  const indices = geometry.index.array;
  let fingerprint = 2166136261;
  for (let i = 0; i < indices.length; i++) fingerprint = Math.imul(fingerprint ^ indices[i], 16777619);
  if (fingerprint >>> 0 !== 0x2d209aa8) return;

  const ranges = [];
  for (const [section, boundaries] of [["shore", shoreline], ["hillside", hillside]]) {
    for (let i = 0; i < boundaries.length - 1; i++) {
      ranges.push({
        id: "estuary-" + section + "-" + (i + 1),
        start: boundaries[i] * 3,
        count: (boundaries[i + 1] - boundaries[i]) * 3
      });
    }
  }
  geometry.userData.islandGrabRanges = ranges;
}
