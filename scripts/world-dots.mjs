// Builds the hero's dotted world map: one dot every 2.5° wherever there is land.
// Run with `node scripts/world-dots.mjs` after changing the crop or the spacing; it writes
// src/data/world-dots.json, which the hero reads at build time.
import fs from 'node:fs';
import { geoContains } from 'd3-geo';
import { feature } from 'topojson-client';

const topo = JSON.parse(fs.readFileSync('node_modules/world-atlas/land-110m.json', 'utf8'));
const land = feature(topo, topo.objects.land);

// the crop: Alaska's west and the far south are left out so the seven countries sit larger
const pitch = 2.5;
const west = -130;
const east = 180;
const north = 75;
const south = -56;

const cols = (east - west) / pitch;
const rows = (north - south) / pitch;
let d = '';
for (let j = 0; j < rows; j++) {
  for (let i = 0; i < cols; i++) {
    const lon = west + (i + 0.5) * pitch;
    const lat = north - (j + 0.5) * pitch;
    if (geoContains(land, [lon, lat])) d += `M${i + 0.5} ${j + 0.5}h0`;
  }
}

fs.writeFileSync(
  'src/data/world-dots.json',
  JSON.stringify({ pitch, west, east, north, south, cols, rows, d }) + '\n',
);
console.log(`world-dots: ${cols}x${rows}, ${d.length} characters`);
