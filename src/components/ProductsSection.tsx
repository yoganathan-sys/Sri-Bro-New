import React, { useState } from 'react';
import { Leaf, Banana, MessageCircle, Phone } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { ProductCard } from './ProductCard';
import { ProductEnquiryModal } from './ProductEnquiryModal';
import { PRODUCTS_DATA } from '../data/products';
import type { ProductItem } from '../data/products';
import { createWhatsAppUrl, generateContactFormWhatsAppMessage, createTelUrl } from '../utils/contactLinks';

export const ProductsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'bananas' | 'leaves'>('all');
  const [selectedProductForModal, setSelectedProductForModal] = useState<ProductItem | null>(null);

  const bananaProducts = PRODUCTS_DATA.filter((p) => p.category === 'bananas');
  const leafProducts = PRODUCTS_DATA.filter((p) => p.category === 'leaves');

  const handleGeneralCategoryEnquiry = (category: 'bananas' | 'leaves') => {
    const isLeaves = category === 'leaves';
    const message = generateContactFormWhatsAppMessage({
      category: isLeaves ? 'Fresh Banana Leaves (Vazha Ilai)' : 'Fresh Bananas Wholesale',
      productName: isLeaves ? 'General Vazha Ilai Bulk Enquiry' : 'General Banana Wholesale Enquiry',
      deliveryLocation: 'Chennai / Bengaluru',
      orderType: 'Wedding / Catering / Wholesale',
    });
    window.open(createWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="products" className="py-16 md:py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Section Header */}
        <SectionHeader
          badge="Direct Farm Supply"
          title="Our Wholesale Product Categories"
          tamilSubtitle="பண்ணை பசுமை வாழைப்பழங்கள் மற்றும் தலை வாழை இலைகள்"
          description="We supply premium wholesale bananas and fresh-cut banana leaves with guaranteed morning delivery to wedding halls, catering centers, and vegetable mandis."
        />

        {/* Category Switcher Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 ${
              activeTab === 'all'
                ? 'bg-brand-primary-solid text-white shadow-soft scale-105'
                : 'bg-brand-surface text-brand-text hover:bg-brand-secondary/10 border border-brand-border'
            }`}
          >
            <span>All Products ({PRODUCTS_DATA.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('bananas')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 ${
              activeTab === 'bananas'
                ? 'bg-brand-primary-solid text-white shadow-soft scale-105'
                : 'bg-brand-surface text-brand-text hover:bg-brand-secondary/10 border border-brand-border'
            }`}
          >
            <Banana className="w-4 h-4 text-brand-accent" />
            <span>1. Fresh Bananas ({bananaProducts.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('leaves')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 ${
              activeTab === 'leaves'
                ? 'bg-brand-primary-solid text-white shadow-soft scale-105'
                : 'bg-brand-surface text-brand-text hover:bg-brand-secondary/10 border border-brand-border'
            }`}
          >
            <Leaf className="w-4 h-4 text-brand-secondary" />
            <span>2. Fresh Banana Leaves ({leafProducts.length})</span>
          </button>
        </div>

        {/* Category A: Fresh Bananas Anchor Highlight */}
        {(activeTab === 'all' || activeTab === 'bananas') && (
          <div id="bananas" className="mb-16 scroll-mt-24">
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-brand-banner to-brand-banner-dark text-white mb-8 shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-accent text-brand-text mb-3">
                  Category A &middot; Wholesale Supply
                </span>
                <h3 className="text-2xl sm:text-3xl font-black">
                  Fresh Wholesale Bananas (வாழைப்பழங்கள்)
                </h3>
                <p className="mt-2 text-sm sm:text-base text-white/80 leading-relaxed">
                  Naturally ripened, 100% calcium carbide-free table &amp; culinary bananas. Robusta, Poovan, Rasthali, Sevvazhai (Red Banana), Nendran, and Elakki delivered in crates and full bunches.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleGeneralCategoryEnquiry('bananas')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-soft transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Enquire All Bananas</span>
                </button>
              </div>
            </div>

            {/* Banana Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {bananaProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onCustomizeEnquiry={(p) => setSelectedProductForModal(p)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Category B: Fresh Banana Leaves Anchor Highlight */}
        {(activeTab === 'all' || activeTab === 'leaves') && (
          <div id="leaves" className="mb-12 scroll-mt-24">
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-brand-banner-dark to-brand-banner text-white mb-8 shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-brand-secondary/30">
              <div className="max-w-2xl">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-secondary text-white mb-3">
                  Category B &middot; Vazha Ilai Wholesale
                </span>
                <h3 className="text-2xl sm:text-3xl font-black">
                  Fresh Banana Leaves (வாழை இலை)
                </h3>
                <p className="mt-2 text-sm sm:text-base text-white/80 leading-relaxed">
                  Pristine dining leaves for wedding halls (Muzhu Ilai), pre-cut tiffin leaves, round plate cut leaves, and heavy commercial bundles for catering companies and leaf retailers.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleGeneralCategoryEnquiry('leaves')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-soft transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Enquire All Banana Leaves</span>
                </button>
              </div>
            </div>

            {/* Leaves Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {leafProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onCustomizeEnquiry={(p) => setSelectedProductForModal(p)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Quick Custom Order Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-brand-surface border border-brand-border text-center shadow-soft">
          <h4 className="text-lg font-bold text-brand-text mb-2">
            Looking for a specific variety or large quantity contract?
          </h4>
          <p className="text-xs sm:text-sm text-brand-text-muted max-w-xl mx-auto mb-4">
            We provide customized sorting, leaf bundling sizes, and standing delivery contracts for regular distributors and catering chains.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-primary-solid text-white font-bold text-xs sm:text-sm shadow-soft hover:bg-brand-primary-dark transition-all"
            >
              <span>Submit Custom Bulk Enquiry</span>
            </a>
            <a
              href={createTelUrl()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-bg text-brand-primary border border-brand-border font-bold text-xs sm:text-sm hover:bg-brand-secondary/15 transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Call Wholesale Desk</span>
            </a>
          </div>
        </div>

      </div>

      {/* Dynamic Enquiry Modal */}
      <ProductEnquiryModal
        product={selectedProductForModal}
        onClose={() => setSelectedProductForModal(null)}
      />
    </section>
  );
};
