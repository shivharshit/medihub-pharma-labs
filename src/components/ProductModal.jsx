import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Check, MessageCircle, ShoppingBag, ShieldCheck, FileText, Package, AlertCircle, Sparkles, Building2, ChevronLeft, ChevronRight } from 'lucide-react';

export default function ProductModal({ product, onClose, onAddToRfq, isInRfq }) {
  const { t, i18n } = useTranslation();
  const [quantity, setQuantity] = useState(100);
  const [isAdded, setIsAdded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  const images = (product?.images && product.images.length > 0)
    ? product.images
    : [product?.image];

  useEffect(() => {
    setActiveImgIdx(0);
  }, [product]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && images.length > 1) {
        setActiveImgIdx(prev => (prev === 0 ? images.length - 1 : prev - 1));
      }
      if (e.key === 'ArrowRight' && images.length > 1) {
        setActiveImgIdx(prev => (prev === images.length - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose, images.length]);

  if (!product) return null;

  const currentImage = images[activeImgIdx] || product.image;

  const handleAdd = () => {
    onAddToRfq(product, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const getLocalizedModalWaMessage = () => {
    const lang = (i18n.language || 'en').slice(0, 2);
    const skuLine = product.sku ? `\n*SKU:* ${product.sku}` : '';
    const priceLine = product.price ? `\n*Precio Mayorista:* $${product.price} USD / Caja (10 Viales)` : '';
    const priceLineDe = product.price ? `\n*Großhandelspreis:* $${product.price} USD / Box (10 Vials)` : '';
    const priceLineEn = product.price ? `\n*Wholesale Price:* $${product.price} USD / Box (10 Vials)` : '';

    if (lang === 'es') {
      return encodeURIComponent(
        `Hola Medihub Pharma Labs, me gustaría solicitar una cotización de exportación para:\n\n*Producto:* ${product.name}${skuLine}${priceLine}\n*Categoría:* ${product.category}\n*Dosis/Concentración:* ${product.dosage || 'Estándar'}\n*Cantidad Estimada de Pedido:* ${quantity} Unidades / Cajas\n\nPor favor proporcione cotización mayorista, tiempo de entrega y disponibilidad de COA.`
      );
    }
    if (lang === 'de') {
      return encodeURIComponent(
        `Hallo Medihub Pharma Labs, ich möchte ein Export-Angebot anfordern für:\n\n*Produkt:* ${product.name}${skuLine}${priceLineDe}\n*Kategorie:* ${product.category}\n*Stärke/Dosis:* ${product.dosage || 'Standard'}\n*Geschätzte Bestellmenge:* ${quantity} Einheiten / Packungen\n\nBitte senden Sie mir ein Großhandelsangebot, Lieferzeiten und COA-Verfügbarkeit.`
      );
    }
    return encodeURIComponent(
      `Hello Medihub Pharma Labs, I would like to request an export quotation for:\n\n*Product:* ${product.name}${skuLine}${priceLineEn}\n*Category:* ${product.category}\n*Strength/Dosage:* ${product.dosage || 'Standard'}\n*Estimated Order Quantity:* ${quantity} Units / Packs\n\nPlease provide wholesale quotation, delivery timeline, and COA availability.`
    );
  };

  const whatsappMessage = getLocalizedModalWaMessage();

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      
      {/* Modal Container */}
      <div 
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white rounded-3xl shadow-2xl max-w-3xl w-full overflow-hidden border border-slate-200 flex flex-col max-h-[90vh]"
      >
        
        {/* Header Strip */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/80">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-wider bg-brand-blue-light px-2.5 py-1 rounded-full">
              {product.category}
            </span>
            {product.sku && (
              <span className="text-xs font-mono font-bold bg-slate-200 text-slate-800 px-2.5 py-1 rounded-full border border-slate-300">
                SKU: {product.sku}
              </span>
            )}
            {product.dosage && (
              <span className="text-xs font-bold bg-slate-900 text-white px-2.5 py-1 rounded-full">
                {product.dosage}
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            
            {/* Image Preview & Gallery */}
            <div className="md:col-span-5 flex flex-col gap-3">
              <div className="bg-gradient-to-b from-slate-50 to-slate-100/50 rounded-2xl border border-slate-200/80 p-5 flex items-center justify-center min-h-[260px] relative group">
                <img
                  key={currentImage}
                  src={imgError ? "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=500&q=80" : currentImage}
                  alt={product.name}
                  onError={() => setImgError(true)}
                  className="max-h-56 max-w-full object-contain rounded-lg transition-all duration-300 drop-shadow-xs"
                />

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setActiveImgIdx(prev => (prev === 0 ? images.length - 1 : prev - 1))}
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 shadow-md text-slate-700 hover:text-brand-blue hover:bg-white flex items-center justify-center transition-all opacity-80 hover:opacity-100"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveImgIdx(prev => (prev === images.length - 1 ? 0 : prev + 1))}
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 shadow-md text-slate-700 hover:text-brand-blue hover:bg-white flex items-center justify-center transition-all opacity-80 hover:opacity-100"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                <span className="absolute bottom-2 right-2 text-[10px] text-slate-400 font-mono bg-white/80 px-2 py-0.5 rounded-md backdrop-blur-xs">
                  {images.length > 1 ? `${activeImgIdx + 1} / ${images.length}` : 'Certified Formulation'}
                </span>
              </div>

              {/* Thumbnails list if multiple images available */}
              {images.length > 1 && (
                <div className="flex flex-wrap items-center gap-2 justify-center pt-1">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImgIdx(idx)}
                      className={`w-12 h-12 rounded-xl border-2 p-1 bg-white overflow-hidden transition-all flex-shrink-0 ${
                        activeImgIdx === idx 
                          ? 'border-brand-blue shadow-sm scale-105' 
                          : 'border-slate-200 opacity-60 hover:opacity-100 hover:border-slate-300'
                      }`}
                    >
                      <img 
                        src={img} 
                        alt={`thumbnail-${idx}`} 
                        className="w-full h-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details & Specs */}
            <div className="md:col-span-7 space-y-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                  {product.name}
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Export SKU: <span className="font-mono text-slate-700 font-semibold">{product.sku || product.id.toUpperCase()}</span>
                </p>
              </div>

              {/* Wholesale Price & Janoshik COA Banner */}
              {(product.price || product.coaUrl) && (
                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200/90 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
                  <div>
                    {product.price && (
                      <>
                        <div className="text-[10px] font-black tracking-wider uppercase text-emerald-800">
                          Factory Wholesale Export Price
                        </div>
                        <div className="flex items-baseline gap-1.5 mt-0.5">
                          <span className="text-2xl font-black text-emerald-700 font-mono">${product.price} USD</span>
                          <span className="text-xs font-bold text-slate-600">/ Box (10 Vials Kit)</span>
                        </div>
                      </>
                    )}
                    <div className="text-[11px] text-emerald-700 mt-1 flex items-center gap-1 font-medium">
                      <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                      <span>HPLC Purity ≥99% • Sterile Lyophilized • Express Cold-Chain Delivery</span>
                    </div>
                  </div>
                  {product.coaUrl && (
                    <a
                      href={product.coaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-colors"
                    >
                      <ShieldCheck className="w-4 h-4 text-blue-200" />
                      <span>Janoshik COA Report</span>
                    </a>
                  )}
                </div>
              )}

              {/* Technical Specifications Table */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/70 space-y-2 text-xs">
                <div className="font-bold text-slate-800 pb-1 border-b border-slate-200 flex items-center justify-between">
                  <span>{t('productModal.productSpecifications')}</span>
                  <span className="text-[10px] text-brand-green font-semibold">{t('productModal.readyForDispatch')}</span>
                </div>

                <div className="grid grid-cols-2 gap-y-2 pt-1">
                  <div className="text-slate-500">{t('productCard.form')}:</div>
                  <div className="font-semibold text-slate-800">{product.form || t('productCard.tablets')}</div>

                  {product.dosage && (
                    <>
                      <div className="text-slate-500">{t('productCard.dosage')}:</div>
                      <div className="font-semibold text-slate-800">{product.dosage}</div>
                    </>
                  )}

                  {product.packaging && (
                    <>
                      <div className="text-slate-500">{t('productCard.packaging')}:</div>
                      <div className="font-semibold text-slate-800">{product.packaging}</div>
                    </>
                  )}

                  {Object.entries(product.specifications || {}).map(([key, val]) => {
                    if (['Form', 'Strength', 'Packaging Type', 'Packaging Size'].includes(key)) return null;
                    const isUrl = typeof val === 'string' && val.startsWith('http');
                    return (
                      <React.Fragment key={key}>
                        <div className="text-slate-500 truncate pr-2">{key}:</div>
                        <div className="font-semibold text-slate-800 break-words">
                          {isUrl ? (
                            <a
                              href={val}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:underline inline-flex items-center gap-1 font-bold"
                            >
                              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                              <span>View Janoshik Test</span>
                            </a>
                          ) : (
                            val
                          )}
                        </div>
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>

              {/* Product Description */}
              {product.description && (
                <div className="text-xs text-slate-600 leading-relaxed bg-brand-blue-light/30 p-3.5 rounded-xl border border-brand-blue/20">
                  <strong className="text-brand-blue block mb-1">{t('productModal.productOverview')}:</strong>
                  <p>{product.description}</p>
                </div>
              )}
            </div>

          </div>

          {/* Compliance & Export Guarantee Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
            <div className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-xl border border-slate-200">
              <ShieldCheck className="w-4 h-4 text-brand-green flex-shrink-0" />
              <span className="text-slate-700">{t('productModal.gmpCertified')}</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-xl border border-slate-200">
              <FileText className="w-4 h-4 text-brand-blue flex-shrink-0" />
              <span className="text-slate-700">{t('productModal.coaAvailable')}</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-xl border border-slate-200">
              <Building2 className="w-4 h-4 text-brand-blue flex-shrink-0" />
              <span className="text-slate-700">{t('productModal.worldwideAirExpress')}</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Quantity Selector */}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <label className="text-xs font-semibold text-slate-600">
              {t('rfq.qty')}
            </label>
            <div className="flex items-center border border-slate-300 rounded-xl bg-white overflow-hidden shadow-xs">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(10, q - 50))}
                className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 font-bold"
              >
                -
              </button>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-16 text-center text-xs font-bold text-slate-800 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 50)}
                className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 font-bold"
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={handleAdd}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs shadow-sm transition-all ${
                isInRfq || isAdded
                  ? 'bg-emerald-600 text-white shadow-emerald-600/20'
                  : 'bg-slate-800 hover:bg-slate-900 text-white'
              }`}
            >
              {isInRfq || isAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>{t('productCard.addedToRfq')}</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>{t('productModal.addToInquiryList')}</span>
                </>
              )}
            </button>

            <a
              href={`https://wa.me/919244200415?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md shadow-emerald-600/20 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t('productModal.inquireViaWhatsapp')}</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
