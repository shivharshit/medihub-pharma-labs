const fs = require('fs');
const path = require('path');

const productsPath = path.join(__dirname, '../src/data/products.json');
const baseDir = path.join(__dirname, '../public/products/pharmaqo-orals');
const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif']);

const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
let updatedCount = 0;
let totalImages = 0;

for (const product of products) {
  if (product.categorySlug !== 'pharmaqo-labs-orals') continue;
  const folderName = product.imageFolder ? path.basename(product.imageFolder) : null;
  if (!folderName) continue;
  const folderPath = path.join(baseDir, folderName);
  if (!fs.existsSync(folderPath)) continue;

  const files = fs
    .readdirSync(folderPath)
    .filter(f => IMAGE_EXTS.has(path.extname(f).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

  if (files.length > 0) {
    const urls = files.map(f => `/products/pharmaqo-orals/${folderName}/${encodeURIComponent(f)}`);
    product.image = urls[0];
    product.images = urls;
    updatedCount++;
    totalImages += urls.length;
  }
}

fs.writeFileSync(productsPath, JSON.stringify(products, null, 2) + '\n', 'utf8');
console.log(`Synced PHARMAQO Orals images: ${updatedCount} product(s) updated (${totalImages} local images).`);
