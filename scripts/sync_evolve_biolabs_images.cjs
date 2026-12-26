const fs = require('fs');
const path = require('path');

const productsPath = path.join(__dirname, '../src/data/products.json');
const baseDir = path.join(__dirname, '../public/products/evolve-biolabs');
const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif']);

function slugifyProductName(name) {
  const shortName = String(name || '')
    .replace(/^evolve\s+biolabs\s+/i, '')
    .replace(/\s*\(.*?\)\s*/g, '')
    .trim();
  return shortName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
const evolve = products.filter(p => p.categorySlug === 'evolve-biolabs-anabolics');

const isSetup = process.argv.includes('--setup');

if (isSetup) {
  fs.mkdirSync(baseDir, { recursive: true });
  evolve.forEach((product, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const folderName = `${num}-${slugifyProductName(product.name)}`;
    const folderPath = path.join(baseDir, folderName);
    fs.mkdirSync(folderPath, { recursive: true });
    product.imageFolder = `public/products/evolve-biolabs/${folderName}`;
    console.log(`${num} | ${folderName}  ->  ${product.name}`);
  });
  fs.writeFileSync(productsPath, JSON.stringify(products, null, 2) + '\n', 'utf8');
  console.log(`\nCreated ${evolve.length} folders in public/products/evolve-biolabs/`);
  process.exit(0);
}

let updatedCount = 0;
let totalImages = 0;

for (const product of evolve) {
  const folderName = product.imageFolder ? path.basename(product.imageFolder) : null;
  if (!folderName) continue;
  const folderPath = path.join(baseDir, folderName);
  if (!fs.existsSync(folderPath)) continue;

  const files = fs
    .readdirSync(folderPath)
    .filter(f => IMAGE_EXTS.has(path.extname(f).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

  if (files.length > 0) {
    const urls = files.map(f => `/products/evolve-biolabs/${folderName}/${encodeURIComponent(f)}`);
    product.image = urls[0];
    product.images = urls;
    updatedCount++;
    totalImages += urls.length;
  }
}

fs.writeFileSync(productsPath, JSON.stringify(products, null, 2) + '\n', 'utf8');
console.log(`Synced Evolve Biolabs images: ${updatedCount}/${evolve.length} product(s) updated (${totalImages} total local image(s)).`);
