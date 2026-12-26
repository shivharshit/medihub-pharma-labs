const fs = require('fs');
const path = require('path');

const categoriesPath = path.join(__dirname, '../src/data/categories.json');
const productsPath = path.join(__dirname, '../src/data/products.json');
const scrapedPath = 'C:\\Users\\harsh\\.gemini\\antigravity\\brain\\27f9e7c7-c49f-48a5-85bc-4b07150d35e4\\scratch\\pharmaqo_orals_full.json';

const scraped = JSON.parse(fs.readFileSync(scrapedPath, 'utf8'));

// Accurate B2B product metadata keyed by slug/no (no prices anywhere)
const meta = {
  '01': { dosage: '50mg', active: 'Oxymetholone 50mg', desc: 'PHARMAQO Labs Anadrol 50mg (Oxymetholone) is an oral tablet formulation developed for high-strength anabolic support, muscle mass, and rapid performance demands. Manufactured to pharmaceutical export quality standards with batch verification.' },
  '02': { dosage: '10mg', active: 'Oxandrolone 10mg', desc: 'PHARMAQO Labs Anavar 10mg (Oxandrolone) is a precision-dosed oral tablet formulation formulated for lean muscle preservation, strength, and endurance without excessive water retention. Export-ready GMP-grade batch supply.' },
  '03': { dosage: '50mg', active: 'Oxandrolone 50mg', desc: 'PHARMAQO Labs Anavar 50mg (Oxandrolone) is a high-strength oral tablet formulation designed for experienced protocols requiring lean mass, definition, and endurance support. Produced in GMP-compliant facilities with batch verification.' },
  '04': { dosage: '1mg', active: 'Anastrozole 1mg', desc: 'PHARMAQO Labs Arimidex 1mg (Anastrozole) is a non-steroidal aromatase inhibitor oral tablet designed to help manage estrogen levels and reduce estrogenic water retention. Supplied for global B2B export.' },
  '05': { dosage: '1mg', active: 'Cabergoline 1mg', desc: 'PHARMAQO Labs Caber 1mg (Cabergoline) is a dopamine receptor agonist oral tablet used for prolactin management and hormonal balance support. Export-grade packaging with quality verification.' },
  '06': { dosage: '40mcg', active: 'Clenbuterol Hydrochloride 40mcg', desc: 'PHARMAQO Labs Clenbuterol 40mcg is a thermogenic oral tablet formulation supporting metabolic rate, cutting phases, and lean physique conditioning. Manufactured to strict dosage consistency standards.' },
  '07': { dosage: '50mg', active: 'Clomiphene Citrate 50mg', desc: 'PHARMAQO Labs Clomid 50mg (Clomiphene Citrate) is a selective estrogen receptor modulator (SERM) oral tablet commonly used in post-cycle therapy (PCT) to support natural testosterone recovery.' },
  '08': { dosage: '60mg', active: 'Dapoxetine 60mg', desc: 'PHARMAQO Labs Dapoxetine Tablets 60mg is an oral pharmaceutical tablet formulated for rapid-acting men’s health support. Supplied in sealed export packaging for worldwide B2B distribution.' },
  '09': { dosage: '10mg', active: 'Methandienone (Dianabol) 10mg', desc: 'PHARMAQO Labs Dianabol 10mg (Methandienone) is a classic oral tablet formulation supporting nitrogen retention, protein synthesis, muscle mass, and strength gains. Third-party batch tested for potency.' },
  '10': { dosage: '5mg', active: 'Mesterolone 5mg', desc: 'PHARMAQO Labs FermaProvi 5mg (Mesterolone) is a low-dose oral tablet formulation supporting muscle density, hardness, and hormonal balance. Manufactured with consistent pharmaceutical-grade dosing.' },
  '11': { dosage: '2.5mg', active: 'Oxandrolone (Fermavar) 2.5mg', desc: 'PHARMAQO Labs Fermavar 2.5mg is a precision micro-dosed oral tablet formulation designed for lean muscle retention, strength, and defined conditioning with accurate 2.5mg tablet dosing.' },
  '12': { dosage: '2.5mg', active: 'Stanozolol 2.5mg', packaging: '100 Tablets (2.5mg / Tab)', desc: 'PHARMAQO Labs FermaWin 2.5mg (Stanozolol) is a micro-dosed oral tablet formulation (100 tablets per pack) supporting lean muscle definition, strength, and cutting phases without excess water retention.' },
  '13': { dosage: '10mg', active: 'Fluoxymesterone 10mg', desc: 'PHARMAQO Labs Halotestin 10mg (Fluoxymesterone) is a potent oral tablet formulation engineered for peak strength, density, and competitive conditioning protocols.' },
  '14': { dosage: '102.5mg', active: 'Multi-Compound Post-Cycle Therapy (PCT) Blend', desc: 'PHARMAQO Labs PCT 102.5mg is a comprehensive multi-compound oral tablet formulated for post-cycle therapy to support natural testosterone restoration, hormonal balance, and estrogen control.' },
  '15': { dosage: '5mg', active: 'Methenolone Acetate 5mg', desc: 'PHARMAQO Labs Primobol 5mg (Methenolone Acetate) is a mild oral tablet formulation crafted to help preserve lean muscle tissue, strength, and definition during cutting phases.' },
  '16': { dosage: '25mg', active: 'Mesterolone 25mg', desc: 'PHARMAQO Labs Proviron 25mg (Mesterolone) is an oral androgenic tablet widely used to support muscle hardness, androgen balance, and free testosterone availability.' },
  '17': { dosage: '100mg', active: 'Sildenafil Citrate 100mg', desc: 'PHARMAQO Labs QOAGRA 100mg (Sildenafil Citrate) is an oral tablet formulation supporting healthy blood flow and erectile function. Supplied in sealed export packaging for B2B wholesale supply.' },
  '18': { dosage: '100mg', active: 'Turinabol 33mg + Stanozolol 33mg + Oxandrolone 33mg + Methyltrienolone 1mg', packaging: '50 Tablets / Bottle', desc: 'PHARMAQO Labs Super Lean Tab 100mg is a multi-compound oral blend (50 tablets per bottle) combining Turinabol 33mg, Stanozolol 33mg, Oxandrolone 33mg, and Methyl Tren 1mg for cutting and lean muscle retention.' },
  '19': { dosage: '10mg', active: 'Methasterone (Superdrol) 10mg', desc: 'PHARMAQO Labs Superdrol 10mg (Methasterone) is a potent oral tablet formulation engineered for dry lean mass, hardness, and rapid strength gains with GMP quality verification.' },
  '20': { dosage: '25mcg', active: 'Liothyronine Sodium (T3) 25mcg', desc: 'PHARMAQO Labs T3 25mcg (Liothyronine Sodium) is a thyroid hormone oral tablet formulation supporting metabolic rate, energy turnover, and cutting phase conditioning.' },
  '21': { dosage: '20mg', active: 'Tadalafil 20mg', desc: 'PHARMAQO Labs Tadalafil 20mg is a long-acting PDE5 inhibitor oral tablet formulated to support vascular blood flow and men’s health. Supplied for international wholesale export.' },
  '22': { dosage: '20mg', active: 'Tamoxifen Citrate 20mg', desc: 'PHARMAQO Labs Tamoxifen 20mg (Tamoxifen Citrate) is a selective estrogen receptor modulator (SERM) oral tablet used in post-cycle therapy (PCT) and estrogen management protocols.' },
  '23': { dosage: '10mg', active: 'Chlorodehydromethyltestosterone (Turinabol) 10mg', desc: 'PHARMAQO Labs Turinabol 10mg (Chlorodehydromethyltestosterone) is an oral tablet formulation prized for steady lean muscle gains, endurance, and clean strength without water retention.' },
  '24': { dosage: '10mg', active: 'Stanozolol 10mg', desc: 'PHARMAQO Labs Winstrol 10mg (Stanozolol) is an oral tablet formulation designed for cutting cycles, lean muscle hardness, vascularity, and athletic performance.' },
  '25': { dosage: '50mg', active: 'Stanozolol 50mg', desc: 'PHARMAQO Labs Winstrol 50mg (Stanozolol) is a high-strength oral tablet formulation built for advanced cutting and strength protocols requiring precise dosing.' },
  '26': { dosage: '99mg', active: 'Multi-Compound Male Vitality & Performance Blend', desc: 'PHARMAQO Labs XXX Tabs 99mg is an oral performance and male vitality tablet formulated to support stamina, energy, and confidence. Packaged discreetly for international export inquiries.' }
};

// Update categories.json
const categories = JSON.parse(fs.readFileSync(categoriesPath, 'utf8'));
const newCat = {
  id: 'pharmaqo-labs-orals',
  name: 'PHARMAQO Labs - Orals',
  slug: 'pharmaqo-labs-orals',
  count: scraped.length,
  icon: 'Pill',
  featured: true,
  description: 'PHARMAQO Labs complete oral tablet formulations including cutting, bulking, PCT, and men’s health products'
};

const existingIdx = categories.findIndex(c => c.slug === 'pharmaqo-labs-orals');
if (existingIdx >= 0) {
  categories[existingIdx] = newCat;
} else {
  const afterInj = categories.findIndex(c => c.slug === 'pharmaqo-labs-injectables');
  const insertAt = afterInj >= 0 ? afterInj + 1 : 8;
  categories.splice(insertAt, 0, newCat);
}
fs.writeFileSync(categoriesPath, JSON.stringify(categories, null, 2) + '\n', 'utf8');

// Update products.json (strictly NO price fields)
const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
const otherProducts = products.filter(p => p.categorySlug !== 'pharmaqo-labs-orals');

const newProducts = scraped.map(item => {
  const m = meta[item.no] || {};
  const imgs = item.localImages || [];
  const fullName = item.name.toLowerCase().includes('pharmaqo')
    ? item.name
    : `PHARMAQO Labs ${item.name}`;

  const specs = {
    Brand: 'PHARMAQO Labs',
    Manufacturer: 'PHARMAQO Laboratories Ltd.',
    Form: 'Tablets',
    Composition: m.active || item.name,
    'Strength / Dosage': m.dosage || 'Standard',
    'Quality Grade': 'GMP Certified • Batch Verified',
    'Storage Condition': 'Store below 25°C in a cool, dry place away from light'
  };
  if (m.packaging) specs['Packaging Size'] = m.packaging;

  return {
    id: `pharmaqo-oral-${item.no}-${item.slug}`,
    name: fullName,
    genericName: m.active || item.name,
    brand: 'PHARMAQO Labs',
    category: 'PHARMAQO Labs - Orals',
    categorySlug: 'pharmaqo-labs-orals',
    form: 'Tablets',
    dosage: m.dosage || '',
    packaging: m.packaging || 'Sealed Export Bottle / Pack',
    countryOfOrigin: 'PHARMAQO Laboratories Ltd.',
    certifications: [
      'GMP Certified',
      'COA Available on Request',
      'Authenticity Code Verified'
    ],
    coldChain: false,
    prescriptionRequired: true,
    isPopular: ['01', '02', '03', '04', '06', '07', '09', '18', '21', '22', '23', '24', '25'].includes(item.no),
    image: imgs[0] || '',
    images: imgs,
    imageFolder: `public/products/pharmaqo-orals/${item.folderName}`,
    description: m.desc || item.shortDesc,
    specifications: specs
  };
});

const updatedProducts = [...otherProducts, ...newProducts];
fs.writeFileSync(productsPath, JSON.stringify(updatedProducts, null, 2) + '\n', 'utf8');

console.log(`Added PHARMAQO Labs - Orals category with ${newProducts.length} products (no prices). Total catalog: ${updatedProducts.length}`);
