const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

async function generateFavicons() {
  const inputPath = path.join(__dirname, 'public', 'logo.png');
  const publicDir = path.join(__dirname, 'public');

  // Check if input file exists
  if (!fs.existsSync(inputPath)) {
    console.error('Source image f.png not found in public directory');
    return;
  }

  const sizes = [16, 32, 48, 64, 128, 192, 512];

  console.log('Generating favicons...');

  // Generate square favicons
  for (const size of sizes) {
    const outputPath = path.join(publicDir, `favicon-${size}x${size}.png`);
    await sharp(inputPath)
      .resize(size, size, { fit: 'cover' })
      .png()
      .toFile(outputPath);
    console.log(`Generated: favicon-${size}x${size}.png`);
  }

  // Generate circular favicon (existing functionality)
  const circleOutputPath = path.join(publicDir, 'favicon-circle.png');
  const image = sharp(inputPath);
  const metadata = await image.metadata();
  const size = Math.min(metadata.width, metadata.height);

  const circleMask = Buffer.from(
    `<svg width="${size}" height="${size}">
      <circle cx="${size/2}" cy="${size/2}" r="${size/2}" fill="white"/>
    </svg>`
  );

  await sharp(inputPath)
    .resize(size, size, { fit: 'cover' })
    .composite([{
      input: circleMask,
      blend: 'dest-in'
    }])
    .png()
    .toFile(circleOutputPath);

  console.log('Generated: favicon-circle.png');

  // Generate Apple touch icons
  const appleSizes = [180, 152, 144, 120, 114, 76, 72, 60, 57];
  for (const size of appleSizes) {
    const appleOutputPath = path.join(publicDir, `apple-touch-icon-${size}x${size}.png`);
    await sharp(inputPath)
      .resize(size, size, { fit: 'cover' })
      .png()
      .toFile(appleOutputPath);
    console.log(`Generated: apple-touch-icon-${size}x${size}.png`);
  }

  console.log('All favicons generated successfully!');
}

generateFavicons().catch(console.error);