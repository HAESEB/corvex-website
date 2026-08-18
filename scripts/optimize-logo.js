const sharp = require('sharp');
const fs = require('fs');

async function optimize() {
  const input = 'public/corvex_fleet_logo.png';

  // Original WebP
  await sharp(input)
    .webp({ quality: 85 })
    .toFile('public/corvex_fleet_logo.webp');
  console.log('Original WebP done');

  // 256px
  await sharp(input)
    .resize(256, 256, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 85 })
    .toFile('public/corvex_fleet_logo-256.webp');
  console.log('256 done');

  // 128px
  await sharp(input)
    .resize(128, 128, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 85 })
    .toFile('public/corvex_fleet_logo-128.webp');
  console.log('128 done');

  // 64px
  await sharp(input)
    .resize(64, 64, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 85 })
    .toFile('public/corvex_fleet_logo-64.webp');
  console.log('64 done');

  // Check file sizes
  const files = [
    'public/corvex_fleet_logo.png',
    'public/corvex_fleet_logo.webp',
    'public/corvex_fleet_logo-256.webp',
    'public/corvex_fleet_logo-128.webp',
    'public/corvex_fleet_logo-64.webp',
  ];

  for (const file of files) {
    const stats = fs.statSync(file);
    console.log(`${file}: ${(stats.size / 1024).toFixed(1)} KB`);
  }
}

optimize().catch(console.error);