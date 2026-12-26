const fs = require('fs');
const path = require('path');

const categoriesPath = path.join(__dirname, '../src/data/categories.json');
const productsPath = path.join(__dirname, '../src/data/products.json');
const baseDir = path.join(__dirname, '../public/products/alpha-pharma');

const alphaProducts = [
  { no: '01', folder: '01-testorapid', id: 'ap-01-testorapid', name: 'Testorapid', form: 'Injection', active: 'Testosterone Propionate', desc: 'Alpha Pharma Testorapid is a fast-acting injectable ester formulation supplied for international pharmaceutical export.' },
  { no: '02', folder: '02-testobolin', id: 'ap-02-testobolin', name: 'Testobolin', form: 'Injection', active: 'Testosterone Enanthate', desc: 'Alpha Pharma Testobolin is a long-acting injectable formulation supplied for global B2B export with batch documentation.' },
  { no: '03', folder: '03-induject', id: 'ap-03-induject', name: 'Induject', form: 'Injection', active: 'Testosterone Ester Blend', desc: 'Alpha Pharma Induject is a multi-ester injectable testosterone formulation manufactured to export quality standards.' },
  { no: '04', folder: '04-nandroolin', id: 'ap-04-nandroolin', name: 'Nandroolin', form: 'Injection', active: 'Nandrolone Decanoate', desc: 'Alpha Pharma Nandroolin is an injectable nandrolone formulation supplied in sterile export packaging.' },
  { no: '05', folder: '05-boldebolin', id: 'ap-05-boldebolin', name: 'Boldebolin', form: 'Injection', active: 'Boldenone Undecylenate', desc: 'Alpha Pharma Boldebolin is a sterile injectable formulation supplied for international wholesale distribution.' },
  { no: '06', folder: '06-nandrorapid', id: 'ap-06-nandrorapid', name: 'Nandrorapid', form: 'Injection', active: 'Nandrolone Phenylpropionate', desc: 'Alpha Pharma Nandrorapid is a short-ester injectable nandrolone formulation prepared for global export.' },
  { no: '07', folder: '07-parabolin', id: 'ap-07-parabolin', name: 'Parabolin', form: 'Injection', active: 'Trenbolone Hexahydrobenzylcarbonate', desc: 'Alpha Pharma Parabolin is a sterile injectable formulation available for bulk international export inquiries.' },
  { no: '08', folder: '08-trenbolin', id: 'ap-08-trenbolin', name: 'Trenbolin', form: 'Injection', active: 'Trenbolone Enanthate', desc: 'Alpha Pharma Trenbolin is a long-acting injectable formulation supplied for worldwide B2B distribution.' },
  { no: '09', folder: '09-trenrapid', id: 'ap-09-trenrapid', name: 'Trenrapid', form: 'Injection', active: 'Trenbolone Acetate', desc: 'Alpha Pharma Trenrapid is a fast-acting injectable formulation manufactured under strict export quality controls.' },
  { no: '10', folder: '10-rexogin', id: 'ap-10-rexogin', name: 'Rexogin', form: 'Injection', active: 'Stanozolol (Injectable)', desc: 'Alpha Pharma Rexogin is a sterile injectable stanozolol formulation supplied for international export.' },
  { no: '11', folder: '11-rexobol', id: 'ap-11-rexobol', name: 'Rexobol', form: 'Tablets', active: 'Stanozolol', desc: 'Alpha Pharma Rexobol is an oral tablet formulation supplied in sealed export packaging.' },
  { no: '12', folder: '12-alphabol', id: 'ap-12-alphabol', name: 'Alphabol (Variant 1)', form: 'Tablets', active: 'Methandienone', desc: 'Alpha Pharma Alphabol (listed entry #12) is an oral tablet formulation available for international wholesale inquiry.' },
  { no: '13', folder: '13-alphabol-2', id: 'ap-13-alphabol-2', name: 'Alphabol (Variant 2)', form: 'Tablets', active: 'Methandienone', desc: 'Alpha Pharma Alphabol (listed entry #13) is an oral tablet formulation available for international wholesale inquiry.' },
  { no: '14', folder: '14-turinabol', id: 'ap-14-turinabol', name: 'Turinabol', form: 'Tablets', active: 'Chlorodehydromethyltestosterone', desc: 'Alpha Pharma Turinabol is an oral tablet formulation supplied for global B2B export.' },
  { no: '15', folder: '15-testo-tabs', id: 'ap-15-testo-tabs', name: 'Testo Tabs', form: 'Tablets', active: 'Testosterone (Oral)', desc: 'Alpha Pharma Testo Tabs is an oral tablet formulation available for international export orders.' },
  { no: '16', folder: '16-mastebolin', id: 'ap-16-mastebolin', name: 'Mastebolin', form: 'Injection', active: 'Drostanolone Propionate', desc: 'Alpha Pharma Mastebolin is a sterile injectable formulation supplied for worldwide pharmaceutical export.' },
  { no: '17', folder: '17-oxanbol', id: 'ap-17-oxanbol', name: 'Oxanbol', form: 'Tablets', active: 'Oxandrolone', desc: 'Alpha Pharma Oxanbol is an oral tablet formulation supplied in blister-sealed export packaging.' },
  { no: '18', folder: '18-thyro-3', id: 'ap-18-thyro-3', name: 'Thyro 3', form: 'Tablets', active: 'Liothyronine Sodium (T3)', desc: 'Alpha Pharma Thyro 3 is an oral tablet formulation supplied for global B2B export.' },
  { no: '19', folder: '19-redux', id: 'ap-19-redux', name: 'Redux', form: 'Tablets / Capsules', active: 'Redux Formulation', desc: 'Alpha Pharma Redux is an oral formulation available for international wholesale inquiry.' },
  { no: '20', folder: '20-altamofen', id: 'ap-20-altamofen', name: 'Altamofen', form: 'Tablets', active: 'Tamoxifen Citrate', desc: 'Alpha Pharma Altamofen is an oral tablet formulation supplied in sealed export packaging.' },
  { no: '21', folder: '21-promifen', id: 'ap-21-promifen', name: 'Promifen', form: 'Tablets', active: 'Clomiphene Citrate', desc: 'Alpha Pharma Promifen is an oral tablet formulation available for global export distribution.' },
  { no: '22', folder: '22-anazole', id: 'ap-22-anazole', name: 'Anazole', form: 'Tablets', active: 'Anastrozole', desc: 'Alpha Pharma Anazole is an oral tablet formulation supplied for international pharmaceutical export.' },
  { no: '23', folder: '23-astralean', id: 'ap-23-astralean', name: 'Astralean (Variant 1)', form: 'Tablets', active: 'Clenbuterol Hydrochloride', desc: 'Alpha Pharma Astralean (listed entry #23) is an oral tablet formulation available for international wholesale inquiry.' },
  { no: '24', folder: '24-astralean-2', id: 'ap-24-astralean-2', name: 'Astralean (Variant 2)', form: 'Tablets', active: 'Clenbuterol Hydrochloride', desc: 'Alpha Pharma Astralean (listed entry #24) is an oral tablet formulation available for international wholesale inquiry.' }
];

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function makePlaceholderSvg(item) {
  const isInjection = item.form.toLowerCase().includes('injection');
  const accent = isInjection ? '#0284c7' : '#0f766e';
  const accentDark = isInjection ? '#0c4a6e' : '#134e4a';
  const badgeBg = isInjection ? '#e0f2fe' : '#ccfbf1';
  const badgeText = isInjection ? '#0369a1' : '#0f766e';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f8fafc" />
      <stop offset="100%" stop-color="#e2e8f0" />
    </linearGradient>
    <linearGradient id="hdr" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${accentDark}" />
      <stop offset="100%" stop-color="${accent}" />
    </linearGradient>
    <filter id="cardShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="14" stdDeviation="18" flood-color="#0f172a" flood-opacity="0.12" />
    </filter>
  </defs>
  <rect width="600" height="600" fill="url(#bg)" />
  <g filter="url(#cardShadow)">
    <rect x="70" y="90" width="460" height="420" rx="28" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
    <path d="M 70 118 A 28 28 0 0 1 98 90 L 502 90 A 28 28 0 0 1 530 118 L 530 176 L 70 176 Z" fill="url(#hdr)" />
    <text x="300" y="138" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="#ffffff" letter-spacing="3">ALPHA PHARMA</text>
    <text x="300" y="160" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#bae6fd" letter-spacing="2">PHARMACEUTICAL EXPORT CATALOG</text>

    <rect x="210" y="216" width="180" height="34" rx="17" fill="${badgeBg}" />
    <text x="300" y="238" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="${badgeText}" letter-spacing="1">${escapeXml(item.form.toUpperCase())}</text>

    <text x="300" y="316" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="36" font-weight="800" fill="#0f172a">${escapeXml(item.name)}</text>
    <text x="300" y="352" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="16" font-weight="500" fill="#475569">${escapeXml(item.active)}</text>

    <line x1="150" y1="398" x2="450" y2="398" stroke="#e2e8f0" stroke-width="1.5" stroke-dasharray="6 6" />

    <text x="300" y="438" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#64748b">PRODUCT IMAGE COMING SOON</text>
    <text x="300" y="464" text-anchor="middle" font-family="Consolas, monospace" font-size="12" fill="#94a3b8">Folder: alpha-pharma/${escapeXml(item.folder)}</text>
  </g>
</svg>
`;
}

// 1. Ensure base directory and all 24 product subfolders exist with placeholder.svg
fs.mkdirSync(baseDir, { recursive: true });
for (const item of alphaProducts) {
  const folderPath = path.join(baseDir, item.folder);
  fs.mkdirSync(folderPath, { recursive: true });
  const placeholderPath = path.join(folderPath, 'placeholder.svg');
  fs.writeFileSync(placeholderPath, makePlaceholderSvg(item), 'utf8');
}
console.log(`Created ${alphaProducts.length} folders in public/products/alpha-pharma/`);

// 2. Update categories.json
const categories = JSON.parse(fs.readFileSync(categoriesPath, 'utf8'));
const alphaCategory = {
  id: 'alpha-pharma',
  name: 'Alpha Pharma',
  slug: 'alpha-pharma',
  count: alphaProducts.length,
  icon: 'ShieldCheck',
  featured: true,
  description: 'Alpha Pharma injectable and oral pharmaceutical formulations for international B2B export'
};

const existingCatIdx = categories.findIndex(c => c.slug === 'alpha-pharma');
if (existingCatIdx >= 0) {
  categories[existingCatIdx] = alphaCategory;
} else {
  // Insert right after wholesale-peptides-china if present, otherwise near top
  const insertAfter = categories.findIndex(c => c.slug === 'wholesale-peptides-china');
  const insertAt = insertAfter >= 0 ? insertAfter + 1 : 5;
  categories.splice(insertAt, 0, alphaCategory);
}
fs.writeFileSync(categoriesPath, JSON.stringify(categories, null, 2) + '\n', 'utf8');
console.log('Updated src/data/categories.json with Alpha Pharma');

// 3. Update products.json (strictly NO price fields)
const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
const otherProducts = products.filter(p => p.categorySlug !== 'alpha-pharma');

const newProducts = alphaProducts.map(item => {
  const imgUrl = `/products/alpha-pharma/${item.folder}/placeholder.svg`;
  return {
    id: item.id,
    name: item.name,
    genericName: item.active,
    brand: 'Alpha Pharma',
    category: 'Alpha Pharma',
    categorySlug: 'alpha-pharma',
    form: item.form,
    countryOfOrigin: 'Alpha Pharma',
    certifications: [
      'WHO-GMP Standards',
      'COA Available on Request',
      'Batch Verified Export Supply'
    ],
    coldChain: false,
    prescriptionRequired: true,
    isPopular: ['01', '02', '03', '07', '10', '11', '12', '14', '17'].includes(item.no),
    image: imgUrl,
    images: [imgUrl],
    imageFolder: `public/products/alpha-pharma/${item.folder}`,
    description: item.desc,
    specifications: {
      Brand: 'Alpha Pharma',
      Form: item.form,
      Composition: item.active,
      'Catalog No.': item.no
    }
  };
});

const updatedProducts = [...otherProducts, ...newProducts];
fs.writeFileSync(productsPath, JSON.stringify(updatedProducts, null, 2) + '\n', 'utf8');
console.log(`Updated src/data/products.json! Added ${newProducts.length} Alpha Pharma products (no prices). Total: ${updatedProducts.length}`);
