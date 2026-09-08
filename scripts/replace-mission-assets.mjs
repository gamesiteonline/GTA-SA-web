import fs from 'node:fs';

const path = 'src/data/missions.ts';
const source = fs.readFileSync(path, 'utf8');
const assets = [
  '/gta-assets/grove-street.jpg',
  '/gta-assets/grove-attack.jpg',
  '/gta-assets/grove-families.png',
  '/gta-assets/cj-action.jpg',
  '/gta-assets/police-chase.jpg',
  '/gta-assets/gang-house.jpg',
  '/gta-assets/cj-sunset.jpg',
  '/gta-assets/official-art.jpg',
];
let index = 0;
const output = source.replace(/https:\/\/images\.unsplash\.com\/[^'"\\]+/g, () => assets[index++ % assets.length]);
fs.writeFileSync(path, output);
console.log(`Replaced ${index} placeholder image URLs with local GTA assets.`);
