import { readdir, readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { join } from 'node:path';

const assetsDirectory = 'dist/assets';
const assets = await readdir(assetsDirectory);
const javascriptAssets = assets.filter((asset) => asset.endsWith('.js'));
const cssAssets = assets.filter((asset) => asset.endsWith('.css'));
const imageAssets = assets.filter((asset) => /\.(avif|gif|jpe?g|png|svg|webp)$/i.test(asset));

if (javascriptAssets.length === 0 || cssAssets.length === 0) {
  throw new Error('Expected at least one JavaScript and one CSS asset in dist/assets.');
}

async function compressedSize(files) {
  const contents = await Promise.all(
    files.map((file) => readFile(join(assetsDirectory, file))),
  );
  return contents.reduce((total, content) => total + gzipSync(content).byteLength, 0);
}

const javascriptSize = await compressedSize(javascriptAssets);
const cssSize = await compressedSize(cssAssets);
const oversizedImages = await Promise.all(
  imageAssets.map(async (asset) => ({
    asset,
    size: (await readFile(join(assetsDirectory, asset))).byteLength,
  })),
).then((images) => images.filter(({ size }) => size >= 200 * 1024));

process.stdout.write(`JavaScript (gzip): ${(javascriptSize / 1024).toFixed(2)} KB / 180 KB\n`);
process.stdout.write(`CSS (gzip): ${(cssSize / 1024).toFixed(2)} KB / 30 KB\n`);

if (javascriptSize >= 180 * 1024 || cssSize >= 30 * 1024 || oversizedImages.length > 0) {
  if (oversizedImages.length > 0) {
    process.stderr.write(
      `Images must be smaller than 200 KB: ${oversizedImages
        .map(({ asset, size }) => `${asset} (${(size / 1024).toFixed(2)} KB)`)
        .join(', ')}\n`,
    );
  }
  throw new Error('Bundle size budget exceeded.');
}
