import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const imagesDir = path.join(process.cwd(), 'public', 'images');
const files = fs.readdirSync(imagesDir).filter((f) => f.endsWith('.jpg'));

for (const file of files) {
  const srcPath = path.join(imagesDir, file);
  const dstPath = path.join(imagesDir, file.replace(/\.jpg$/, '.webp'));
  await sharp(srcPath)
    .resize({ width: 1920, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(dstPath);
  fs.unlinkSync(srcPath);
  const sizeKb = Math.round(fs.statSync(dstPath).size / 1024);
  console.log(`Converted ${file} -> ${path.basename(dstPath)} (${sizeKb} KB)`);
}
