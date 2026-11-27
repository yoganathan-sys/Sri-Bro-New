import React from 'react';
import { MessageCircle, Check, Sparkles, SlidersHorizontal, Package, Tag } from 'lucide-react';
import type { ProductItem } from '../data/products';
import { openWhatsApp, generateProductWhatsAppMessage } from '../utils/contactLinks';

interface ProductCardProps {
  product: ProductItem;
  onCustomizeEnquiry: (product: ProductItem) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onCustomizeEnquiry }) => {
  const handleDirectWhatsAppClick = () => {
    const message = generateProductWhatsAppMessage({
      productName: `${product.name} (${product.tamilName})`,
      category: product.category === 'leaves' ? 'Fresh Banana Leaves' : 'Fresh Bananas Wholesale',
      variety: product.availableVarieties.join(', '),
      minOrder: product.minOrder,
    });
    openWhatsApp(message);
  };

  return (
    <div className="bg-brand-surface rounded-3xl overflow-hidden border border-brand-border/80 shadow-soft hover:shadow-card transition-all duration-300 flex flex-col group hover:-translate-y-1">
      {/* Product Image Header */}
      <div className="relative h-56 sm:h-64 overflow-hidden bg-brand-bg">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          {product.badge && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-primary-solid/90 text-brand-accent backdrop-blur-md shadow-sm border border-brand-accent/30">
              <Sparkles className="w-3 h-3 fill-brand-accent" />
              <span>{product.badge}</span>
            </span>
          )}

          <span className="ml-auto inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-brand-surface/90 text-brand-text backdrop-blur-md shadow-sm">
            <Package className="w-3 h-3 text-brand-secondary" />
            <span>Min: {product.minOrder}</span>
          </span>
        </div>

        {/* Bottom Title on Image */}
        <div className="absolute bottom-3.5 left-4 right-4 text-white">
          <p className="text-xs font-semibold text-brand-accent uppercase tracking-wider mb-0.5">
            {product.category === 'leaves' ? 'Vazha Ilai' : 'Banana Wholesale'}
          </p>
          <h3 className="text-lg sm:text-xl font-black leading-tight drop-shadow-sm">
            {product.name}
          </h3>
          <p className="text-xs text-white/90 font-medium">{product.tamilName}</p>
        </div>
      </div>

      {/* Product Details Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Subtitle */}
          <p className="text-xs font-bold text-brand-secondary uppercase tracking-wide mb-2">
            {product.subtitle}
          </p>

          {/* Description */}
          <p className="text-xs sm:text-sm text-brand-text-muted leading-relaxed mb-4">
            {product.description}
          </p>

          {/* Available Varieties or Types */}
          <div className="mb-4 pt-3 border-t border-brand-border/60">
            <h4 className="text-xs font-extrabold text-brand-text uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-brand-primary" />
              <span>Available Cuts / Varieties:</span>
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {product.availableVarieties.map((v, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-brand-bg text-brand-text border border-brand-border"
                >
                  {v}
                </span>
              ))}
            </div>
          </div>

          {/* Features Checklist */}
          <div className="space-y-1.5 mb-5">
            {product.features.slice(0, 3).map((feat, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-brand-text-muted">
                <div className="w-4 h-4 rounded-full bg-brand-secondary/20 text-brand-primary flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-2.5 h-2.5" />
                </div>
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons: Required "Enquire on WhatsApp" Button */}
        <div className="pt-4 border-t border-brand-border/60 flex flex-col sm:flex-row items-center gap-2">
          {/* Main Enquire on WhatsApp CTA */}
          <button
            type="button"
            onClick={handleDirectWhatsAppClick}
            className="w-full flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-soft hover:shadow-card transition-all text-xs sm:text-sm"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Enquire on WhatsApp</span>
          </button>

          {/* Secondary Option: Customize Order Details */}
          <button
            type="button"
            onClick={() => onCustomizeEnquiry(product)}
            className="w-full sm:w-auto p-3 rounded-xl bg-brand-bg hover:bg-brand-secondary/15 text-brand-primary border border-brand-border transition-colors flex items-center justify-center gap-1.5 text-xs font-bold"
            title="Specify Wedding Date / Quantity"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="sm:hidden">Custom Quantity</span>
          </button>
        </div>

      </div>
    </div>
  );
};
