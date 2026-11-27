import React from 'react';
import { X, MessageCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import type { GalleryItem } from '../data/gallery';
import { openWhatsApp, generateContactFormWhatsAppMessage } from '../utils/contactLinks';

interface GalleryLightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({ item, onClose, onPrev, onNext }) => {
  if (!item) return null;

  const handleEnquireAboutPhoto = () => {
    const message = generateContactFormWhatsAppMessage({
      category: item.categoryLabel,
      productName: item.title,
      additionalMessage: `I saw the photo of "${item.title}" in your gallery and would like to place an order enquiry.`
    });
    openWhatsApp(message);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative max-w-4xl w-full bg-brand-surface rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between p-4 bg-brand-banner text-white">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-extrabold uppercase bg-brand-accent text-brand-text">
              {item.categoryLabel}
            </span>
            <span className="text-xs text-white/80 hidden sm:inline">&middot; {item.tag}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10"
              title="Previous Photo"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={onNext}
              className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10"
              title="Next Photo"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-white hover:bg-white/20 ml-2"
              title="Close Preview"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Large Preview Image */}
        <div className="relative flex-1 bg-black/90 flex items-center justify-center overflow-hidden min-h-[300px] sm:min-h-[420px]">
          <img
            src={item.imageUrl}
            alt={item.altText}
            className="max-h-[60vh] w-auto max-w-full object-contain"
          />
        </div>

        {/* Bottom Description & Fast Action */}
        <div className="p-5 sm:p-6 bg-brand-surface border-t border-brand-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-brand-text leading-tight">{item.title}</h3>
            <p className="text-xs sm:text-sm text-brand-text-muted mt-1 max-w-xl">{item.description}</p>
          </div>

          <button
            type="button"
            onClick={handleEnquireAboutPhoto}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs sm:text-sm shadow-soft transition-all shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Enquire on WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
};
