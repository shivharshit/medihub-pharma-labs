const fs = require('fs');
const path = require('path');

const categoriesPath = path.join(__dirname, '../src/data/categories.json');
const productsPath = path.join(__dirname, '../src/data/products.json');
const scrapedPath = 'C:\\Users\\harsh\\.gemini\\antigravity\\brain\\27f9e7c7-c49f-48a5-85bc-4b07150d35e4\\scratch\\evolve_full.json';

const scraped = JSON.parse(fs.readFileSync(scrapedPath, 'utf8'));

// Verified clean metadata per official product # (01..66) — NO prices anywhere
const overrides = {
  '01': { name: 'Boldabol', dosage: '250mg/ml', form: 'Injection', active: 'Boldenone Undecylenate 250mg/ml' },
  '02': { name: 'Boldamaxx', dosage: '400mg/ml', form: 'Injection', active: 'Boldenone Undecylenate 400mg/ml' },
  '03': { name: 'Gonin 5000', dosage: '5000 IU', form: 'Injection / Lyophilized', active: 'Human Chorionic Gonadotropin (HCG) 5000 IU' },
  '04': { name: 'Masteron', dosage: '100mg/ml', form: 'Injection', active: 'Drostanolone Propionate 100mg/ml' },
  '05': { name: 'Primobol', dosage: '100mg/ml', form: 'Injection', active: 'Methenolone Enanthate 100mg/ml' },
  '06': { name: 'Decabol 250', dosage: '250mg/ml', form: 'Injection', active: 'Nandrolone Decanoate 250mg/ml' },
  '07': { name: 'Decamaxx', dosage: '400mg/ml', form: 'Injection', active: 'Nandrolone Decanoate 400mg/ml' },
  '08': { name: 'Nandrolin', dosage: '100mg/ml', form: 'Injection', active: 'Nandrolone Phenylpropionate (NPP) 100mg/ml' },
  '09': { name: 'Winvol', dosage: '100mg/ml', form: 'Injection', active: 'Stanozolol 100mg/ml' },
  '10': { name: 'Stano 50', dosage: '50mg/ml', form: 'Injection', active: 'Stanozolol Suspension 50mg/ml' },
  '11': { name: 'Turinabol', dosage: '10mg', form: 'Tablets', active: '4-Chlorodehydromethyltestosterone 10mg' },
  '12': { name: 'Anabol', dosage: '1mg', form: 'Tablets', active: 'Anastrozole 1mg' },
  '13': { name: 'Clenabol', dosage: '40mcg', form: 'Tablets', active: 'Clenbuterol Hydrochloride 40mcg' },
  '14': { name: 'Clomibol', dosage: '50mg', form: 'Tablets', active: 'Clomiphene Citrate 50mg' },
  '15': { name: 'T3', dosage: '25mcg', form: 'Tablets', active: 'Liothyronine Sodium (T3) 25mcg' },
  '16': { name: 'Provilbol', dosage: '25mg', form: 'Tablets', active: 'Mesterolone 25mg' },
  '17': { name: 'Danabol', dosage: '10mg', form: 'Tablets', active: 'Methandienone 10mg' },
  '18': { name: 'Anavar', dosage: '10mg', form: 'Tablets', active: 'Oxandrolone 10mg' },
  '19': { name: 'Androl', dosage: '50mg', form: 'Tablets', active: 'Oxymetholone 50mg' },
  '20': { name: 'Winstrol', dosage: '10mg', form: 'Tablets', active: 'Stanozolol 10mg' },
  '21': { name: 'Tamox', dosage: '20mg', form: 'Tablets', active: 'Tamoxifen Citrate 20mg' },
  '22': { name: 'Boldabol 250mg (Vial)', dosage: '250mg/ml', form: 'Injection (10ml Vial)', active: 'Boldenone Undecylenate 250mg/ml' },
  '23': { name: 'Decabol 250mg (Vial)', dosage: '250mg/ml', form: 'Injection (10ml Vial)', active: 'Nandrolone Decanoate 250mg/ml' },
  '24': { name: 'Nandrolin 100mg (Vial)', dosage: '100mg/ml', form: 'Injection (10ml Vial)', active: 'Nandrolone Phenylpropionate (NPP) 100mg/ml' },
  '25': { name: 'Test-C', dosage: '200mg/ml', form: 'Injection', active: 'Testosterone Cypionate 200mg/ml' },
  '26': { name: 'Test-E', dosage: '250mg/ml', form: 'Injection', active: 'Testosterone Enanthate 250mg/ml' },
  '27': { name: 'Sustamix', dosage: '250mg/ml', form: 'Injection', active: 'Testosterone Blend (Sustanon) 250mg/ml' },
  '28': { name: 'Test Prop', dosage: '100mg/ml', form: 'Injection', active: 'Testosterone Propionate 100mg/ml' },
  '29': { name: 'Trenabol', dosage: '100mg/ml', form: 'Injection', active: 'Trenbolone Acetate 100mg/ml' },
  '30': { name: 'Trenbolon', dosage: '200mg/ml', form: 'Injection', active: 'Trenbolone Enanthate 200mg/ml' },
  '31': { name: 'Parabol', dosage: '76.5mg/ml', form: 'Injection', active: 'Trenbolone Hexahydrobenzylcarbonate 76.5mg/ml' },
  '32': { name: 'Test Prop 100mg (Vial)', dosage: '100mg/ml', form: 'Injection (10ml Vial)', active: 'Testosterone Propionate 100mg/ml' },
  '33': { name: 'Test-C 200mg (Vial)', dosage: '200mg/ml', form: 'Injection (10ml Vial)', active: 'Testosterone Cypionate 200mg/ml' },
  '34': { name: 'Test-E 250mg (Vial)', dosage: '250mg/ml', form: 'Injection (10ml Vial)', active: 'Testosterone Enanthate 250mg/ml' },
  '35': { name: 'Trenabol 100mg (Vial)', dosage: '100mg/ml', form: 'Injection (10ml Vial)', active: 'Trenbolone Acetate 100mg/ml' },
  '36': { name: 'Trenbolon 200mg (Vial)', dosage: '200mg/ml', form: 'Injection (10ml Vial)', active: 'Trenbolone Enanthate 200mg/ml' },
  '37': { name: 'Sustamix 250mg (Vial)', dosage: '250mg/ml', form: 'Injection (10ml Vial)', active: 'Testosterone Mix Compound 250mg/ml' },
  '38': { name: 'Testobol (Vial)', dosage: '50mg/ml', form: 'Injection (10ml Vial)', active: 'Testosterone Suspension 50mg/ml' },
  '39': { name: 'Testomaxx', dosage: '400mg/ml', form: 'Injection', active: 'Testosterone Enanthate 400mg/ml' },
  '40': { name: 'Primobol 100mg (10ml Vial)', dosage: '100mg/ml', form: 'Injection (10ml Vial)', active: 'Methenolone Enanthate 100mg/ml' },
  '41': { name: 'Masteron 100mg (Vial)', dosage: '100mg/ml', form: 'Injection (10ml Vial)', active: 'Drostanolone Propionate 100mg/ml' },
  '42': { name: 'Winvol 100mg (Vial)', dosage: '100mg/ml', form: 'Injection (10ml Vial)', active: 'Stanozolol 100mg/ml' },
  '43': { name: 'Stano-50 (Vial)', dosage: '50mg/ml', form: 'Injection (10ml Vial)', active: 'Stanozolol 50mg/ml' },
  '44': { name: 'Fluoxibol', dosage: '5mg', form: 'Tablets', active: 'Fluoxymesterone 5mg' },
  '45': { name: 'Sustamaxx', dosage: '400mg/ml', form: 'Injection', active: 'Testosterone Blend 400mg/ml' },
  '46': { name: 'Letrobol', dosage: '2.5mg', form: 'Tablets', active: 'Letrozole 2.5mg' },
  '47': { name: 'Clenmaxx', dosage: '60mcg', form: 'Tablets', active: 'Clenbuterol Hydrochloride 60mcg' },
  '48': { name: 'Masta-E', dosage: '200mg/ml', form: 'Injection', active: 'Drostanolone Enanthate 200mg/ml' },
  '49': { name: 'Masta-E 200mg (Vial)', dosage: '200mg/ml', form: 'Injection (10ml Vial)', active: 'Drostanolone Enanthate 200mg/ml' },
  '50': { name: 'Parabol 76.5mg (Vial)', dosage: '76.5mg/ml', form: 'Injection (10ml Vial)', active: 'Trenbolone Hexahydrobenzylcarbonate 76.5mg/ml' },
  '51': { name: 'Testomaxx 400mg (Vial)', dosage: '400mg/ml', form: 'Injection (10ml Vial)', active: 'Testosterone Enanthate 400mg/ml' },
  '52': { name: 'Boldamaxx 400mg (Vial)', dosage: '400mg/ml', form: 'Injection (10ml Vial)', active: 'Boldenone Undecylenate 400mg/ml' },
  '53': { name: 'Decamaxx 400mg (Vial)', dosage: '400mg/ml', form: 'Injection (10ml Vial)', active: 'Nandrolone Decanoate 400mg/ml' },
  '54': { name: 'Testoreen', dosage: '40mg', form: 'Softgel Capsules', active: 'Testosterone Undecanoate 40mg' },
  '55': { name: 'Caberbol 0.5', dosage: '0.5mg', form: 'Tablets', active: 'Cabergoline IP 0.5mg' },
  '56': { name: 'Test-P', dosage: '100mg/ml', form: 'Injection', active: 'Testosterone Propionate 100mg/ml' },
  '57': { name: 'Evoforce-100', dosage: '100mg', form: 'Tablets', active: 'Sildenafil Citrate 100mg' },
  '58': { name: 'Evoforce-200', dosage: '200mg', form: 'Tablets', active: 'Sildenafil Citrate 200mg' },
  '59': { name: 'Kialist 20', dosage: '20mg', form: 'Tablets', active: 'Tadalafil USP 20mg' },
  '60': { name: 'L-RG 9', dosage: '', form: 'Oral Supplement', active: 'L-Arginine Formulation' },
  '61': { name: 'Sleepwell', dosage: '5mg', form: 'Chewable Tablets', active: 'Melatonin 5mg' },
  '62': { name: 'Sleepwell 10mg', dosage: '10mg', form: 'Tablets', active: 'Melatonin 10mg' },
  '63': { name: 'Yohimbol', dosage: '5mg', form: 'Tablets', active: 'Yohimbine Hydrochloride 5mg' },
  '64': { name: 'L-Cranibol', dosage: '', form: 'Oral / Wellness Formulation', active: 'L-Carnitine Wellness Formulation' },
  '65': { name: 'L-Carnibol', dosage: '', form: 'Oral / Wellness Formulation', active: 'L-Carnitine Formulation' },
  '66': { name: 'Glu Vit', dosage: '', form: 'Oral / Wellness Formulation', active: 'Glutathione & Vitamin Complex' }
};

function cleanDescription(raw, fallbackName, active, form) {
  let text = (raw || '')
    .replace(/[\s\S]*?Products\s*\/\s*[^\n]+\n\s*[^\n]+\n/i, '')
    .replace(/Home\s*\/\s*Products[\s\S]*?\n/gi, '')
    .replace(/\bClenbuterol\s+40\s*mg\b/gi, 'Clenbuterol 40 mcg')
    .replace(/\bLiothyronine\s+sodium\s+25\s*mg\b/gi, 'Liothyronine Sodium 25 mcg')
    .replace(/\bwhichoffer\b/gi, 'which offer')
    .replace(/\bRenbolone\b/gi, 'Trenbolone')
    .replace(/\bUndeclynate\b/gi, 'Undecylenate')
    .replace(/\s+/g, ' ')
    .trim();

  // Keep concise crisp overview (~380 chars max at sentence boundary)
  if (text.length > 420) {
    const cut = text.slice(0, 420);
    const lastDot = cut.lastIndexOf('.');
    text = lastDot > 180 ? cut.slice(0, lastDot + 1) : cut.trim() + '…';
  }

  // Strip any stray currency text
  text = text.replace(/[$£€]\s*[\d,.]+/g, '').trim();

  if (!text || text.length < 40) {
    return `Evolve Biolabs ${fallbackName} (${active}) is a ${form.toLowerCase()} formulation manufactured under strict quality control standards for reliable global B2B export supply.`;
  }
  return text;
}

// Update categories.json
const categories = JSON.parse(fs.readFileSync(categoriesPath, 'utf8'));
const catIdx = categories.findIndex(c => c.slug === 'evolve-biolabs-anabolics');
if (catIdx >= 0) {
  categories[catIdx].count = scraped.length;
  fs.writeFileSync(categoriesPath, JSON.stringify(categories, null, 2) + '\n', 'utf8');
}

// Replace evolve-biolabs-anabolics products
const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));
const others = products.filter(p => p.categorySlug !== 'evolve-biolabs-anabolics');

const newEvolve = scraped.map(item => {
  const ov = overrides[item.no] || {};
  const name = ov.name || item.name;
  const form = ov.form || 'Formulation';
  const active = ov.active || name;
  const dosage = ov.dosage || '';
  const imgs = item.localImages || [];
  const isInj = form.toLowerCase().includes('injection');
  const packaging = form.includes('10ml Vial')
    ? '10ml Multi-Dose Vial'
    : (isInj ? 'Export Sealed Ampoules / Vials' : 'Sealed Export Pack / Bottle');

  const specs = {
    Brand: 'Evolve Biolabs',
    Form: form,
    Composition: active,
    'Quality Grade': 'GMP Standards • Batch Verified'
  };
  if (dosage) specs['Strength / Dosage'] = dosage;

  return {
    id: `evolve-${item.no}-${item.slug}`,
    name,
    genericName: active,
    brand: 'Evolve Biolabs',
    category: 'Evolve Biolabs Anabolics',
    categorySlug: 'evolve-biolabs-anabolics',
    form,
    dosage,
    packaging,
    countryOfOrigin: 'Evolve Biolabs',
    certifications: [
      'GMP Quality Standards',
      'COA Available on Request',
      'Batch Verified Export Supply'
    ],
    coldChain: false,
    prescriptionRequired: true,
    isPopular: ['01', '04', '06', '08', '09', '11', '12', '13', '14', '17', '18', '19', '20', '25', '26', '27', '28', '29', '30'].includes(item.no),
    image: imgs[0] || '',
    images: imgs,
    imageFolder: `public/products/evolve-biolabs/${item.folderName}`,
    description: cleanDescription(item.content, name, active, form),
    specifications: specs
  };
});

const finalProducts = [...others, ...newEvolve];
fs.writeFileSync(productsPath, JSON.stringify(finalProducts, null, 2) + '\n', 'utf8');
console.log(`Updated Evolve Biolabs Anabolics: ${newEvolve.length} official products (no prices). Total catalog: ${finalProducts.length}`);
