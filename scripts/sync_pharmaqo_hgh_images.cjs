const fs = require('fs');
const path = require('path');

const productsPath = path.join(__dirname, '../src/data/products.json');
const baseDir = path.join(__dirname, '../public/products/pharmaqo-hgh-peptides');
const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif']);

const folderNames = {
  'pharmaqo-hgh-448': '01-retatrutide-10mg',
  'pharmaqo-hgh-449': '02-qomatropin-100iu',
  'pharmaqo-hgh-450': '03-igf-des-1mg',
  'pharmaqo-hgh-451': '04-igf-1-lr3-1mg',
  'pharmaqo-hgh-452': '05-semaglutide-5mg-pen',
  'pharmaqo-hgh-453': '06-bpc-157-5mg',
  'pharmaqo-hgh-454': '07-qomatropin-cartridge-36iu',
  'pharmaqo-hgh-455': '08-mgf-2mg',
  'pharmaqo-hgh-456': '09-tb-500-5mg',
  'pharmaqo-hgh-457': '10-melanotan-ii-10mg',
  'pharmaqo-hgh-458': '11-hcg-5000iu',
  'pharmaqo-hgh-459': '12-tirzepatide-10mg'
};

function fixMojibake(value) {
  if (typeof value === 'string') {
    return value.replace(/Â°/g, '°').replace(/â€“/g, '–').replace(/â€”/g, '—');
  }
  if (Array.isArray(value)) return value.map(fixMojibake);
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) out[k] = fixMojibake(v);
    return out;
  }
  return value;
}

const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
const isSetup = process.argv.includes('--setup');

if (isSetup) {
  fs.mkdirSync(baseDir, { recursive: true });
}

let updatedCount = 0;
let totalImages = 0;

for (let i = 0; i < products.length; i++) {
  const product = products[i];
  if (product.categorySlug !== 'pharmaqo-labs-hgh-peptides') continue;

  const cleaned = fixMojibake(product);
  Object.assign(product, cleaned);

  const folderName = folderNames[product.id] || (product.imageFolder ? path.basename(product.imageFolder) : null);
  if (!folderName) continue;

  const folderPath = path.join(baseDir, folderName);
  if (isSetup) {
    fs.mkdirSync(folderPath, { recursive: true });
    product.imageFolder = `public/products/pharmaqo-hgh-peptides/${folderName}`;
    console.log(`${folderName}  ->  ${product.name}`);
  }

  if (fs.existsSync(folderPath)) {
    const files = fs
      .readdirSync(folderPath)
      .filter(f => IMAGE_EXTS.has(path.extname(f).toLowerCase()))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

    if (files.length > 0) {
      const urls = files.map(f => `/products/pharmaqo-hgh-peptides/${folderName}/${encodeURIComponent(f)}`);
      product.image = urls[0];
      product.images = urls;
      updatedCount++;
      totalImages += urls.length;
    }
  }
}

fs.writeFileSync(productsPath, JSON.stringify(products, null, 2) + '\n', 'utf8');
console.log(`\nSynced PHARMAQO HGH & Peptides: ${updatedCount}/12 product(s) using local images (${totalImages} total local image(s)).`);
