import React from 'react';
import { Phone, MessageCircle, FileText } from 'lucide-react';
import { createWhatsAppUrl, createTelUrl, generateGeneralGreetingWhatsAppMessage } from '../utils/contactLinks';

export const MobileQuickContactBar: React.FC = () => {
  const whatsappUrl = createWhatsAppUrl(generateGeneralGreetingWhatsAppMessage());
  const telUrl = createTelUrl();

  const handleEnquireClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactElem = document.querySelector('#contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-brand-surface/95 backdrop-blur-md border-t border-brand-border/80 px-3 py-2 shadow-2xl safe-area-pb">
      <div className="grid grid-cols-3 gap-2">
        {/* Call Now */}
        <a
          href={telUrl}
          className="flex flex-col items-center justify-center py-1.5 px-2 rounded-xl bg-brand-primary-solid text-white text-[11px] font-bold shadow-sm active:scale-95 transition-transform"
        >
          <Phone className="w-4 h-4 mb-0.5" />
          <span>Call Now</span>
        </a>

        {/* WhatsApp */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1.5 px-2 rounded-xl bg-[#25D366] text-white text-[11px] font-bold shadow-sm active:scale-95 transition-transform"
        >
          <MessageCircle className="w-4 h-4 fill-white mb-0.5" />
          <span>WhatsApp</span>
        </a>

        {/* Bulk Enquiry Form */}
        <a
          href="#contact"
          onClick={handleEnquireClick}
          className="flex flex-col items-center justify-center py-1.5 px-2 rounded-xl bg-brand-bg text-brand-primary border border-brand-border text-[11px] font-bold shadow-sm active:scale-95 transition-transform"
        >
          <FileText className="w-4 h-4 mb-0.5 text-brand-secondary" />
          <span>Enquiry</span>
        </a>
      </div>
    </div>
  );
};
