import React, { useState } from 'react';
import { Eye, Sparkles } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { GALLERY_DATA } from '../data/gallery';
import { GalleryLightbox } from './GalleryLightbox';

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'bananas', label: 'Fresh Bananas' },
    { id: 'leaves', label: 'Banana Leaves' },
    { id: 'packaging', label: 'Sorting & Packaging' },
    { id: 'transport', label: 'Transportation & Supply' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? GALLERY_DATA
    : GALLERY_DATA.filter((item) => item.category === selectedCategory);

  const handlePrev = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) => (prev! > 0 ? prev! - 1 : filteredItems.length - 1));
    }
  };

  const handleNext = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) => (prev! < filteredItems.length - 1 ? prev! + 1 : 0));
    }
  };

  const currentLightboxItem = activeLightboxIndex !== null ? filteredItems[activeLightboxIndex] : null;

  return (
    <section id="gallery" className="py-16 md:py-24 bg-brand-surface border-y border-brand-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          badge="Product Photographs"
          title="From Orchard Harvest to Hall Delivery"
          tamilSubtitle="பண்ணை அறுவடை முதல் மண்டப டெலிவரி வரை"
          description="Explore authentic glimpses of our fresh bananas, leaf sorting, moisture packaging, and wholesale logistics."
        />

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.id);
                setActiveLightboxIndex(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                selectedCategory === cat.id
                  ? 'bg-brand-primary-solid text-white shadow-soft scale-105'
                  : 'bg-brand-bg text-brand-text hover:bg-brand-secondary/15 border border-brand-border'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setActiveLightboxIndex(index)}
              className="group relative rounded-3xl overflow-hidden bg-brand-bg border border-brand-border shadow-soft hover:shadow-card transition-all duration-300 cursor-pointer h-72 sm:h-80"
            >
              <img
                src={item.imageUrl}
                alt={item.altText}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />

              {/* Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

              {/* Top Tag */}
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-brand-surface/90 text-brand-primary backdrop-blur-md shadow-sm">
                  <Sparkles className="w-3 h-3 text-brand-secondary" />
                  <span>{item.tag}</span>
                </span>
              </div>

              {/* View Overlay Icon */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Eye className="w-4 h-4" />
              </div>

              {/* Bottom Information */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-[11px] font-bold text-brand-accent uppercase tracking-wider mb-1">
                  {item.categoryLabel}
                </p>
                <h3 className="text-base sm:text-lg font-bold leading-snug drop-shadow-sm">
                  {item.title}
                </h3>
                <p className="text-xs text-white/80 line-clamp-2 mt-1">
                  {item.description}
                </p>
                <div className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-bold text-brand-accent group-hover:underline">
                  <span>Click to view full photo</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <GalleryLightbox
        item={currentLightboxItem}
        onClose={() => setActiveLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
};
