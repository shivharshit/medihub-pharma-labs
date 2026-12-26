import React, { useState, useEffect } from 'react';
import { 
  Globe, Database, PackageCheck, Layers, ArrowUpRight, ShieldCheck, 
  RefreshCw, Cpu, CheckCircle2, BarChart3, Users, Eye, Radio 
} from 'lucide-react';
import { getSupabaseConfig } from '../lib/supabaseClient';
import { fetchLanguages } from '../services/translationService';
import products from '../data/products.json';

export default function DashboardOverview({ onNavigate }) {
  const [languages, setLanguages] = useState([]);
  const [dbConfig, setDbConfig] = useState({ isConfigured: false });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      setIsLoading(true);
      const langs = await fetchLanguages();
      setLanguages(langs);
      setDbConfig(getSupabaseConfig());
      setIsLoading(false);
    };
    loadStats();
  }, []);

  const totalProducts = products?.length || 598;
  const categoriesCount = new Set(products?.map(p => p.category) || []).size || 25;

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 border border-slate-800 rounded-3xl p-8 relative overflow-hidden shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="absolute right-0 top-0 w-96 h-full bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-xs font-semibold mb-3">
            <Cpu className="w-3.5 h-3.5" /> Medihub Cloud Console v2.0
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Medihub Pharma Labs Overview
          </h1>
          <p className="text-slate-300 text-sm mt-2 leading-relaxed">
            Centralized management hub for multi-language global translation workflows, pharmaceutical product catalogs, and Supabase cloud persistence.
          </p>
        </div>

        {/* Official Brand Logo */}
        <div className="relative z-10 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-slate-700 shadow-xl self-start md:self-center shrink-0">
          <img 
            src="/logo.png?v=2" 
            alt="Medihub Pharma Labs Official Logo" 
            className="h-16 w-auto object-contain" 
          />
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Products */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-sm hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Export Catalog</span>
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
              <PackageCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white">{totalProducts}</div>
          <p className="text-xs text-slate-400 mt-2 flex items-center gap-1.5">
            <span className="text-cyan-400 font-medium">{categoriesCount}</span> Therapeutic Categories
          </p>
        </div>

        {/* Active Languages */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-sm hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Languages</span>
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <Globe className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white">{languages.length || 3}</div>
          <p className="text-xs text-slate-400 mt-2 flex items-center gap-2">
            {languages.map(l => (
              <span key={l.code} className="text-sm" title={l.name}>{l.flag}</span>
            ))}
          </p>
        </div>

        {/* Database Status */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-sm hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Cloud Database</span>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              dbConfig.isConfigured ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
            }`}>
              <Database className="w-5 h-5" />
            </div>
          </div>
          <div className="text-xl font-bold text-white flex items-center gap-2">
            {dbConfig.isConfigured ? (
              <span className="text-emerald-400 flex items-center gap-1.5 text-base">
                <CheckCircle2 className="w-4 h-4" /> Supabase Live
              </span>
            ) : (
              <span className="text-amber-400 text-base">Local / Hybrid</span>
            )}
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {dbConfig.isConfigured ? 'Direct cloud database sync active' : 'Click Settings to link Supabase'}
          </p>
        </div>

        {/* Compliance & Export */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-sm hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Global Compliance</span>
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="text-xl font-bold text-white">WHO-GMP & US-FDA</div>
          <p className="text-xs text-slate-400 mt-2">Verified export documentation</p>
        </div>
      </div>

      {/* Quick Action Tiles */}
      <div>
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
          Management Workspaces
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* BILLA EYES Live Radar Tile with Panther Imagery */}
          <div 
            onClick={() => onNavigate('billa_eyes')}
            className="group cursor-pointer relative overflow-hidden bg-slate-950 border border-amber-500/40 hover:border-amber-400 rounded-2xl p-6 transition-all shadow-xl hover:shadow-amber-500/15 flex flex-col justify-between"
          >
            {/* Ambient Background Image */}
            <div className="absolute inset-0 z-0 opacity-25 group-hover:opacity-40 transition-opacity">
              <img 
                src="/billa-eyes-banner.jpg" 
                alt="BILLA EYES" 
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/30" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Eye className="w-6 h-6 animate-pulse" />
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono font-bold animate-pulse">
                  LIVE RADAR
                </span>
              </div>
              <h3 className="text-base font-black text-white group-hover:text-amber-300 transition-colors">
                BILLA EYES™ Radar
              </h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Omniscient buyer telemetry, live laser arcs, hardware diagnostics, and step-by-step visitor session trajectories.
              </p>
            </div>
            <div className="relative z-10 mt-6 flex items-center text-xs font-bold text-amber-400 gap-1 group-hover:text-amber-300">
              <span>Launch BILLA EYES Radar</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>
          {/* Deep Analysis */}
          <div 
            onClick={() => onNavigate('analytics')}
            className="group cursor-pointer bg-slate-900 border border-slate-800 hover:border-cyan-500/50 rounded-2xl p-6 transition-all shadow-lg hover:shadow-cyan-500/5 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors">
                Deep Analysis & KPIs
              </h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Live visitor traffic, global export demand hotspots, therapeutic category interest, and search keyword trends.
              </p>
            </div>
            <div className="mt-6 flex items-center text-xs font-semibold text-cyan-400 gap-1">
              <span>View Deep Analysis</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* RFQ Leads Manager */}
          <div 
            onClick={() => onNavigate('leads')}
            className="group cursor-pointer bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-6 transition-all shadow-lg hover:shadow-emerald-500/5 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
                RFQ Leads CRM
              </h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Review commercial quotation inquiries, manage deal pipeline statuses, and reply via 1-click WhatsApp or Email.
              </p>
            </div>
            <div className="mt-6 flex items-center text-xs font-semibold text-emerald-400 gap-1">
              <span>Manage Inquiries</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* Languages workspace */}
          <div 
            onClick={() => onNavigate('languages')}
            className="group cursor-pointer bg-slate-900 border border-slate-800 hover:border-purple-500/50 rounded-2xl p-6 transition-all shadow-lg hover:shadow-purple-500/5 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-purple-400 transition-colors">
                Multi-Language Studio
              </h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Edit translations side-by-side, add languages with RTL/LTR support, and sync instantly to Supabase.
              </p>
            </div>
            <div className="mt-6 flex items-center text-xs font-semibold text-purple-400 gap-1">
              <span>Open Translation Studio</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          {/* Database workspace */}
          <div 
            onClick={() => onNavigate('supabase')}
            className="group cursor-pointer bg-slate-900 border border-slate-800 hover:border-blue-500/50 rounded-2xl p-6 transition-all shadow-lg hover:shadow-blue-500/5 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Database className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors">
                Supabase Cloud Settings
              </h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Configure database keys, run 1-click SQL scripts, and push local translations to cloud tables.
              </p>
            </div>
            <div className="mt-6 flex items-center text-xs font-semibold text-blue-400 gap-1">
              <span>Configure Database</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
