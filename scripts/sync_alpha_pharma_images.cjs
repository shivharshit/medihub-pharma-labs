const fs = require('fs');
const path = require('path');

const productsPath = path.join(__dirname, '../src/data/products.json');
const baseDir = path.join(__dirname, '../public/products/alpha-pharma');
const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif']);

const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
let updatedCount = 0;

for (const product of products) {
  if (product.categorySlug !== 'alpha-pharma') continue;

  const folderName = product.imageFolder
    ? path.basename(product.imageFolder)
    : product.id.replace(/^ap-/, '');
  const folderPath = path.join(baseDir, folderName);

  if (!fs.existsSync(folderPath)) continue;

  const files = fs
    .readdirSync(folderPath)
    .filter(f => IMAGE_EXTS.has(path.extname(f).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

  if (files.length > 0) {
    const urls = files.map(f => `/products/alpha-pharma/${folderName}/${encodeURIComponent(f)}`);
    product.image = urls[0];
    product.images = urls;
    updatedCount++;
  } else {
    const placeholder = `/products/alpha-pharma/${folderName}/placeholder.svg`;
    product.image = placeholder;
    product.images = [placeholder];
  }
}

fs.writeFileSync(productsPath, JSON.stringify(products, null, 2) + '\n', 'utf8');
console.log(`Synced Alpha Pharma images. ${updatedCount} product(s) now use uploaded photos.`);
