import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ShieldCheck, Globe, Truck, Award, Sparkles, CheckCircle2, MessageCircle, Layers, Pill, Syringe, Flame, Dna, Dumbbell, ChevronRight } from 'lucide-react';

const brandIconMap = {
  Pill,
  Syringe,
  Sparkles,
  Flame,
  Dna,
  Dumbbell,
  ShieldCheck,
  Layers
};

const iconAccentMap = {
  'shree-venkatesh-tablets': 'bg-teal-500/15 text-teal-300 border-teal-400/25',
  'shree-venkatesh-injections': 'bg-sky-500/15 text-sky-300 border-sky-400/25',
  'roger-pharma': 'bg-blue-500/15 text-blue-300 border-blue-400/25',
  '3rd-degree-injectable': 'bg-cyan-500/15 text-cyan-300 border-cyan-400/25',
  'wholesale-peptides-china': 'bg-emerald-500/15 text-emerald-300 border-emerald-400/25',
  'alpha-pharma': 'bg-sky-500/15 text-sky-200 border-sky-400/30',
  'pharmaqo-labs-hgh-peptides': 'bg-teal-500/15 text-teal-300 border-teal-400/25',
  'pharmaqo-labs-injectables': 'bg-blue-500/15 text-blue-300 border-blue-400/25'
};

export default function Hero({ 
  onExploreClick, 
  onSelectPopularCategory, 
  categories = [], 
  totalProducts = 730, 
  totalCategories = 50 
}) {
  const { t } = useTranslation();
  // Dynamically take top featured categories from categories list
  const topFeaturedCategories = categories.length > 0
    ? categories.filter(c => c.featured).slice(0, 8)
    : [];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-brand-navy to-slate-900 text-white py-16 md:py-24 border-b border-slate-800">
      {/* Background Glows & Medical Patterns */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-green/15 rounded-full blur-3xl pointer-events-none translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 bg-slate-800/80 border border-brand-blue/40 px-3.5 py-1.5 rounded-full text-xs font-semibold text-brand-blue-light shadow-inner">
              <span className="w-2 h-2 rounded-full bg-brand-green animate-ping"></span>
              <span>{t('hero.badge')}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              {t('hero.titlePrefix')}{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400">
                {t('hero.titleHighlight')}
              </span>{' '}
              {t('hero.titleSuffix')}
            </h1>

            {/* Description */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              {t('hero.subtitle')}
            </p>

            {/* Key Quality Pillars */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-brand-green flex-shrink-0" />
                <span>European Standards</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-brand-green flex-shrink-0" />
                <span>Cold-Chain Logistics</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-brand-green flex-shrink-0" />
                <span>Shree Venkatesh & Roger</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-brand-green flex-shrink-0" />
                <span>TrustKey™ Verified</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-brand-green flex-shrink-0" />
                <span>PHARMAQO & 3rd Degree</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-brand-green flex-shrink-0" />
                <span>Direct B2B Pricing</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onExploreClick}
                className="flex items-center gap-2 bg-gradient-to-r from-brand-blue to-sky-500 hover:from-brand-blue-dark hover:to-sky-600 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-sky-500/25 transition-all transform hover:-translate-y-0.5"
              >
                <span>{t('hero.browseCatalog', { count: totalProducts })}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="https://wa.me/919244200415?text=Hello%20Medihub%20Pharma%20Labs,%20I%20want%20to%20place%20a%20bulk%20pharmaceutical%20inquiry"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-3.5 rounded-xl shadow-lg shadow-emerald-600/20 transition-all transform hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t('hero.instantRfq')}</span>
              </a>
            </div>

            {/* Dynamic Featured Category & Brand Directory Grid */}
            <div className="pt-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                  <span>{t('hero.popularBrands')}</span>
                </div>
                <button
                  type="button"
                  onClick={onExploreClick}
                  className="text-xs font-semibold text-sky-300 hover:text-teal-300 inline-flex items-center gap-1 transition-colors"
                >
                  <span>View all {totalCategories}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {topFeaturedCategories.map((cat) => {
                  const IconComp = brandIconMap[cat.icon] || Pill;
                  const iconStyle = iconAccentMap[cat.slug] || 'bg-sky-500/15 text-sky-300 border-sky-400/25';

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => onSelectPopularCategory(cat.name)}
                      className="group flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.11] backdrop-blur-sm border border-white/10 hover:border-sky-400/50 text-left transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className={`w-7 h-7 rounded-lg border flex items-center justify-center flex-shrink-0 ${iconStyle}`}>
                          <IconComp className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-[13px] font-semibold text-slate-100 group-hover:text-white truncate">
                          {cat.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <span className="text-[11px] font-mono font-semibold text-sky-200 bg-sky-500/15 border border-sky-400/20 px-2 py-0.5 rounded-full">
                          {cat.count}
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-teal-300 group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Hero Card / Stats Dashboard */}
          <div className="lg:col-span-5">
            <div className="relative bg-slate-800/90 backdrop-blur-xl border border-slate-700/80 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
              
              {/* Card Header with Logo */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white rounded-xl p-1 flex items-center justify-center shadow-md shrink-0">
                    <img src="/logo-icon.png?v=2" alt="Medihub Pharma Labs" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">Medihub Pharma Labs</h3>
                    <p className="text-xs text-brand-green font-medium">WHO-GMP Sourced • Global Formulation Labs</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 bg-emerald-900/60 text-emerald-300 text-xs font-semibold rounded-full border border-emerald-500/30">
                  {t('hero.activeExporter')}
                </span>
              </div>

              {/* Live Metric Badges */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-700/60">
                  <div className="text-2xl sm:text-3xl font-black text-brand-blue">{totalProducts}+</div>
                  <div className="text-xs text-slate-400 font-medium">{t('hero.exportFormulations')}</div>
                </div>
                <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-700/60">
                  <div className="text-2xl sm:text-3xl font-black text-brand-green">{totalCategories}</div>
                  <div className="text-xs text-slate-400 font-medium">{t('hero.therapeuticCategories')}</div>
                </div>
                <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-700/60">
                  <div className="text-2xl sm:text-3xl font-black text-sky-400">60+</div>
                  <div className="text-xs text-slate-400 font-medium">{t('hero.globalExportMarkets')}</div>
                </div>
                <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-700/60">
                  <div className="text-2xl sm:text-3xl font-black text-amber-400">100%</div>
                  <div className="text-xs text-slate-400 font-medium">{t('hero.qualityGuaranteed')}</div>
                </div>
              </div>

              {/* Fast Quote Prompt */}
              <div className="bg-gradient-to-r from-brand-blue/15 to-brand-green/15 border border-brand-blue/30 rounded-xl p-4 text-xs space-y-2">
                <div className="flex items-center justify-between font-semibold text-white">
                  <span>{t('hero.fastQuote')}</span>
                  <span className="text-brand-green">{t('hero.within2Hours')}</span>
                </div>
                <p className="text-slate-300 text-[11px] leading-normal">
                  {t('hero.quoteDesc')}
                </p>
              </div>

              {/* Contact direct hotline */}
              <div className="pt-2 flex items-center justify-between text-xs text-slate-300">
                <span className="text-slate-400">{t('hero.exportDesk')}</span>
                <span className="font-mono font-bold text-white text-sm">+91 9244200415</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
