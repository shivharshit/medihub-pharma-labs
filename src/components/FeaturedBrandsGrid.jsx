import React, { useState } from 'react';
import { 
  Sparkles, Flame, Syringe, Dna, Dumbbell, Pill, ArrowRight, ShieldCheck, 
  ChevronRight, Award, Zap, Layers, CheckCircle2, ArrowUpRight, ChevronDown
} from 'lucide-react';

const brandConfigs = {
  'shree-venkatesh-injections': {
    badge: 'Injectables',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200/80',
    iconClass: 'bg-gradient-to-br from-[#0b2e59] to-[#0284c7] text-white',
    borderHover: 'hover:border-sky-400/80 hover:shadow-sky-900/10',
    tag: 'Authentic Ampoules & Vials'
  },
  'shree-venkatesh-tablets': {
    badge: 'Oral Tablets',
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200/80',
    iconClass: 'bg-gradient-to-br from-[#0f5f68] to-[#0d9488] text-white',
    borderHover: 'hover:border-teal-400/80 hover:shadow-teal-900/10',
    tag: 'Blister-Sealed Formulations'
  },
  'roger-pharma': {
    badge: 'European Standard',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200/80',
    iconClass: 'bg-gradient-to-br from-[#0b2e59] to-[#0369a1] text-white',
    borderHover: 'hover:border-sky-400/80 hover:shadow-sky-900/10',
    tag: 'Complete Export Catalog'
  },
  '3rd-degree-injectable': {
    badge: 'Injectables',
    badgeClass: 'bg-cyan-50 text-cyan-800 border-cyan-200/80',
    iconClass: 'bg-gradient-to-br from-[#0e4a66] to-[#0891b2] text-white',
    borderHover: 'hover:border-cyan-400/80 hover:shadow-cyan-900/10',
    tag: 'Precision Dosed Solutions'
  },
  'pharmaqo-labs-hgh-peptides': {
    badge: 'Research Peptides',
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200/80',
    iconClass: 'bg-gradient-to-br from-[#0f5f68] to-[#14b8a6] text-white',
    borderHover: 'hover:border-teal-400/80 hover:shadow-teal-900/10',
    tag: 'Lyophilized Peptides & HGH'
  },
  'pharmaqo-labs-injectables': {
    badge: 'Injectables',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200/80',
    iconClass: 'bg-gradient-to-br from-[#0b2e59] to-[#0284c7] text-white',
    borderHover: 'hover:border-sky-400/80 hover:shadow-sky-900/10',
    tag: '10ml Multi-Dose Vials'
  },
  'pharmaqo-labs-orals': {
    badge: 'Oral Tablets',
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200/80',
    iconClass: 'bg-gradient-to-br from-[#0b2e59] to-[#0d9488] text-white',
    borderHover: 'hover:border-teal-400/80 hover:shadow-teal-900/10',
    tag: 'Sealed Oral Formulations'
  },
  'infinity-pharma-injectables': {
    badge: 'Sterile Solutions',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
    iconClass: 'bg-gradient-to-br from-[#0f5156] to-[#059669] text-white',
    borderHover: 'hover:border-emerald-400/80 hover:shadow-emerald-900/10',
    tag: 'Sterile Multi-Dose Injections'
  },
  'evolve-biolabs-anabolics': {
    badge: 'Full Spectrum',
    badgeClass: 'bg-blue-50 text-blue-800 border-blue-200/80',
    iconClass: 'bg-gradient-to-br from-[#0b2e59] to-[#1d4ed8] text-white',
    borderHover: 'hover:border-blue-400/80 hover:shadow-blue-900/10',
    tag: '54 Formulations Catalog'
  },
  'wholesale-peptides-china': {
    badge: 'Janoshik Verified',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
    iconClass: 'bg-gradient-to-br from-[#065f46] to-[#0d9488] text-white',
    borderHover: 'hover:border-emerald-400/80 hover:shadow-emerald-900/10',
    tag: 'Factory Direct 10-Vial Kits'
  },
  'alpha-pharma': {
    badge: 'Injectable & Oral',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200/80',
    iconClass: 'bg-gradient-to-br from-[#0b2e59] to-[#0891b2] text-white',
    borderHover: 'hover:border-sky-400/80 hover:shadow-sky-900/10',
    tag: 'Batch Verified Export Range'
  }
};

const defaultIconMap = {
  Syringe,
  Pill,
  Sparkles,
  Flame,
  Dna,
  Dumbbell,
  Zap,
  Layers,
  ShieldCheck
};

export default function FeaturedBrandsGrid({ 
  categories, 
  products = [], 
  onSelectCategory, 
  onSelectProduct,
  selectedCategory 
}) {
  const [showAllBrands, setShowAllBrands] = useState(false);
  const allFeaturedCats = categories.filter(c => c.featured || brandConfigs[c.slug]);
  const featuredCats = showAllBrands ? allFeaturedCats : allFeaturedCats.slice(0, 8);

  return (
    <section className="py-12 bg-slate-100/70 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Clean Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-slate-200/80">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-brand-blue-light text-brand-blue px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase mb-2">
              <Award className="w-3.5 h-3.5 text-brand-blue" />
              <span>Premier Brand Portfolios</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Featured Brands & Exclusive Catalogs
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
              Direct B2B export access to verified pharmaceutical manufacturers, GMP certified batches, and authentic formulations.
            </p>
          </div>

          <button
            onClick={() => onSelectCategory('all')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue hover:text-brand-blue-dark bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-xs hover:shadow transition-all self-start sm:self-auto"
          >
            <span>View All {categories.length} Categories</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Clean, Bright 4-Column Grid with Authentic Product Image Previews */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredCats.map((cat) => {
            const config = brandConfigs[cat.slug] || {
              badge: 'Verified Brand',
              themeColor: 'blue',
              badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
              iconClass: 'bg-sky-100 text-sky-600',
              borderHover: 'hover:border-sky-400 hover:shadow-sky-500/10',
              btnClass: 'bg-sky-50 text-sky-700 hover:bg-sky-600 hover:text-white',
              tag: 'Certified Formulation'
            };

            const IconComponent = defaultIconMap[cat.icon] || Pill;
            const isSelected = selectedCategory === cat.name;

            // Get top 2-3 actual products for preview
            const brandProducts = products
              .filter(p => p.category.toLowerCase() === cat.name.toLowerCase() || p.categorySlug === cat.slug)
              .slice(0, 2);

            return (
              <div
                key={cat.id}
                onClick={() => onSelectCategory(cat.name)}
                className={`group bg-white rounded-2xl border transition-all duration-300 p-5 flex flex-col justify-between cursor-pointer shadow-subtle hover:shadow-card-hover ${
                  isSelected 
                    ? 'border-brand-blue ring-2 ring-brand-blue/30 shadow-md' 
                    : `border-slate-200/90 ${config.borderHover}`
                }`}
              >
                {/* Card Top: Icon & Badge */}
                <div className="flex items-start justify-between gap-2">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold shadow-xs transition-transform group-hover:scale-105 ${config.iconClass}`}>
                    <IconComponent className="w-5 h-5" />
                  </div>

                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${config.badgeClass}`}>
                    {config.badge}
                  </span>
                </div>

                {/* Brand Name & Count */}
                <div className="mt-3.5 mb-3">
                  <h3 className="font-extrabold text-slate-900 text-base group-hover:text-brand-blue transition-colors line-clamp-1">
                    {cat.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md font-mono">
                      {cat.count} Products
                    </span>
                    <span className="text-[11px] text-slate-400 truncate">
                      {config.tag}
                    </span>
                  </div>
                </div>

                {/* Product Image Preview Row (Clean White Background, Zero Cut-off) */}
                <div className="my-2 bg-slate-50 rounded-xl p-2.5 border border-slate-100 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    {brandProducts.map((prod) => (
                      <div
                        key={prod.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onSelectProduct) onSelectProduct(prod);
                        }}
                        className="bg-white rounded-lg p-1.5 border border-slate-200/70 hover:border-brand-blue flex flex-col items-center justify-between transition-all group/prod hover:shadow-xs"
                        title={prod.name}
                      >
                        <div className="w-full h-20 flex items-center justify-center overflow-hidden">
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className="max-h-full max-w-full object-contain group-hover/prod:scale-105 transition-transform duration-200"
                            loading="lazy"
                          />
                        </div>
                        <span className="text-[10px] font-bold text-slate-700 truncate w-full text-center mt-1 group-hover/prod:text-brand-blue">
                          {prod.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action */}
                <div className="mt-2 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                  <span className={isSelected ? 'text-brand-blue' : 'text-slate-600 group-hover:text-slate-900'}>
                    {isSelected ? 'Viewing Catalog' : 'Browse Catalog'}
                  </span>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform group-hover:translate-x-1 ${
                    isSelected ? 'bg-gradient-to-r from-[#0b2e59] to-[#0284c7] text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-[#0b2e59] group-hover:text-white'
                  }`}>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Toggle for remaining featured brands */}
        {allFeaturedCats.length > 8 && (
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={() => setShowAllBrands((prev) => !prev)}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#0b2e59] bg-white hover:bg-sky-50 border border-slate-200 hover:border-sky-300 px-5 py-2.5 rounded-full shadow-xs transition-all"
            >
              <span>
                {showAllBrands
                  ? 'Show Top 8 Brands'
                  : `Show All ${allFeaturedCats.length} Featured Brands`}
              </span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showAllBrands ? 'rotate-180' : ''}`} />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
