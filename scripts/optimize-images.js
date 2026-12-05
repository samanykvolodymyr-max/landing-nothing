import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const inputDir = path.resolve('images-src');
const outputDir = path.resolve('src/assets/images');
const fullWidthNames = new Set(['hero', 'banner-about']);

fs.mkdirSync(outputDir, { recursive: true });

const files = fs.readdirSync(inputDir).filter((file) => /\.(jpe?g|png|webp)$/i.test(file));

for (const file of files) {
  const name = path.parse(file).name;
  const inputPath = path.join(inputDir, file);
  const widths = fullWidthNames.has(name) ? [400, 800, 1280, 1920, 2560] : [400, 800];

  for (const width of widths) {
    const pipeline = sharp(inputPath).resize({ width, withoutEnlargement: true });

    await pipeline.clone().avif({ quality: 55 }).toFile(path.join(outputDir, `${name}-${width}.avif`));
    await pipeline.clone().webp({ quality: 80 }).toFile(path.join(outputDir, `${name}-${width}.webp`));
    await pipeline.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(outputDir, `${name}-${width}.jpg`));
  }
}

console.log(`Optimized ${files.length} images into AVIF, WebP, and JPEG.`);
