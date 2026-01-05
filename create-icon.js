const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const ICON_COLOR = '#4169E1'; // Royal blue
const TEXT_COLOR = '#FFFFFF'; // White

const sizes = [
  { size: 48, folder: 'mipmap-mdpi' },
  { size: 72, folder: 'mipmap-hdpi' },
  { size: 96, folder: 'mipmap-xhdpi' },
  { size: 144, folder: 'mipmap-xxhdpi' },
  { size: 192, folder: 'mipmap-xxxhdpi' },
];

async function createIcon(size, outputPath) {
  // Create SVG with JK text on royal blue background
  const svg = `
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${size}" height="${size}" fill="${ICON_COLOR}"/>
      <text
        x="50%"
        y="50%"
        font-family="Arial, Helvetica, sans-serif"
        font-size="${Math.floor(size * 0.4)}"
        font-weight="bold"
        fill="${TEXT_COLOR}"
        text-anchor="middle"
        dominant-baseline="middle">JK</text>
    </svg>
  `;

  await sharp(Buffer.from(svg))
    .png()
    .toFile(outputPath);
}

async function main() {
  console.log('Creating JK app icons...');

  for (const { size, folder } of sizes) {
    const basePath = path.join(__dirname, 'android/app/src/main/res', folder);

    // Ensure directory exists
    if (!fs.existsSync(basePath)) {
      fs.mkdirSync(basePath, { recursive: true });
    }

    // Create regular icon
    const iconPath = path.join(basePath, 'ic_launcher.png');
    await createIcon(size, iconPath);
    console.log(`✅ Created ${folder}/ic_launcher.png (${size}x${size})`);

    // Create round icon
    const roundIconPath = path.join(basePath, 'ic_launcher_round.png');
    await createIcon(size, roundIconPath);
    console.log(`✅ Created ${folder}/ic_launcher_round.png (${size}x${size})`);
  }

  console.log('\n✅ All icons created successfully!');
  console.log('App will now show "JK" on royal blue background');
}

main().catch(err => {
  console.error('Error creating icons:', err);
  process.exit(1);
});
