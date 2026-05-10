const sharp = require('sharp');
const path = require('path');

async function makeCircleFavicon() {
  const inputPath = path.join(__dirname, 'public', 'f.png');
  const outputPath = path.join(__dirname, 'public', 'favicon-circle.png');

  // Lire l'image et obtenir ses dimensions
  const image = sharp(inputPath);
  const metadata = await image.metadata();
  const size = Math.min(metadata.width, metadata.height);

  // Créer un masque circulaire SVG
  const circleMask = Buffer.from(
    `<svg width="${size}" height="${size}">
      <circle cx="${size/2}" cy="${size/2}" r="${size/2}" fill="white"/>
    </svg>`
  );

  // Appliquer le masque circulaire
  await sharp(inputPath)
    .resize(size, size, { fit: 'cover' })
    .composite([{
      input: circleMask,
      blend: 'dest-in'
    }])
    .png()
    .toFile(outputPath);

  console.log('Favicon circulaire créé: favicon-circle.png');
}

makeCircleFavicon().catch(console.error);

