import React from 'react';
import { Leaf, Phone, MessageCircle, Mail, MapPin, ArrowUp, ExternalLink } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessInfo';
import { createWhatsAppUrl, createTelUrl, createSecondaryTelUrl, createMailtoUrl, generateGeneralGreetingWhatsAppMessage } from '../utils/contactLinks';

export const Footer: React.FC = () => {
  const whatsappUrl = createWhatsAppUrl(generateGeneralGreetingWhatsAppMessage());
  const primaryTelUrl = createTelUrl();
  const secondaryTelUrl = createSecondaryTelUrl();
  const mailtoUrl = createMailtoUrl('Wholesale Enquiry', `Hello ${BUSINESS_CONFIG.companyName} team,`);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-banner text-white border-t border-brand-primary-light/20">
      
      {/* Top Banner: Quick Contact Action */}
      <div className="border-b border-white/10 py-8 px-4 sm:px-6 lg:px-8 bg-brand-banner-dark">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Ready to Order Fresh Bananas or Banana Leaves?
            </h3>
            <p className="text-xs sm:text-sm text-white/80 mt-1">
              Direct morning delivery for wedding feasts, restaurants, and retail stores in Chennai &amp; Bengaluru.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm shadow-soft transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>WhatsApp Order Desk</span>
            </a>

            <a
              href={primaryTelUrl}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-surface hover:bg-brand-bg text-brand-primary font-bold text-sm shadow-soft transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Call {BUSINESS_CONFIG.phone.primary.display}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Information */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-brand-accent">
                <Leaf className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-extrabold text-white leading-tight">
                  {BUSINESS_CONFIG.companyName}
                </h4>
                <p className="text-[11px] text-brand-secondary-light font-semibold uppercase tracking-wider">
                  Wholesale Agricultural Supply
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              {BUSINESS_CONFIG.shortDescription}
            </p>

            <div className="pt-2 flex flex-col gap-2.5 text-xs text-white/90">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Our Location &middot; Visit Us</span>
                  <span className="text-white/80 block">{BUSINESS_CONFIG.address.full}</span>
                  <a
                    href={BUSINESS_CONFIG.address.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-1 text-brand-accent hover:underline font-semibold"
                  >
                    <span>View Location on Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-accent shrink-0" />
                <span>Primary: </span>
                <a href={primaryTelUrl} className="hover:text-brand-accent transition-colors underline">
                  {BUSINESS_CONFIG.phone.primary.display}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-accent shrink-0" />
                <span>Secondary: </span>
                <a href={secondaryTelUrl} className="hover:text-brand-accent transition-colors underline">
                  {BUSINESS_CONFIG.phone.secondary.display}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-accent shrink-0" />
                <a href={mailtoUrl} className="hover:text-brand-accent transition-colors">
                  {BUSINESS_CONFIG.email.display}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-brand-accent mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/80">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#bananas" className="hover:text-white transition-colors">Fresh Bananas</a></li>
              <li><a href="#leaves" className="hover:text-white transition-colors">Banana Leaves (Vazha Ilai)</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Wholesale Services</a></li>
              <li><a href="#delivery" className="hover:text-white transition-colors">Delivery Hubs</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Product Gallery</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact Wholesale Desk</a></li>
            </ul>
          </div>

          {/* Banana Varieties */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-brand-accent mb-4">
              Wholesale Products
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-white/80">
              <li>&middot; Robusta / Grand Naine (Crates &amp; Bunches)</li>
              <li>&middot; Traditional Poovan Bananas</li>
              <li>&middot; Royal Rasthali Silk Bananas</li>
              <li>&middot; Sevvazhai (Red Banana for Weddings)</li>
              <li>&middot; Kerala Nendran (Chips &amp; Table Grade)</li>
              <li>&middot; Elakki / Yelakki Sweet Bananas</li>
              <li>&middot; Full Dining Banana Leaf (Muzhu Ilai)</li>
              <li>&middot; Pre-Cut Tiffin Leaves &amp; Round Plate Liners</li>
              <li>&middot; Export Graded Sealed Packs</li>
            </ul>
          </div>

          {/* Delivery & Dispatch Areas */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-extrabold uppercase tracking-wider text-brand-accent mb-4">
              Delivery Locations
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-white/80">
              <div>
                <strong className="text-white block">Chennai, Tamil Nadu</strong>
                <span>Koyambedu, T. Nagar, Tambaram, OMR, Anna Nagar, and all Marriage Halls.</span>
              </div>
              <div>
                <strong className="text-white block">Bengaluru, Karnataka</strong>
                <span>Kalasipalya, Yeshwanthpur, KR Market, Jayanagar, Electronic City &amp; Whitefield.</span>
              </div>
              <div className="pt-2 border-t border-white/10 text-xs text-brand-accent">
                Daily Morning Hall Dispatch: 4:00 AM
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright, Developer Credit, and Back to Top */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/70 text-center md:text-left">
          <div>
            &copy; {new Date().getFullYear()} {BUSINESS_CONFIG.companyName}. All rights reserved. Wholesale Fresh Banana &amp; Banana Leaves Supply.
          </div>

          <div className="text-[11px] text-white/60 text-center">
            Created by Yoganathan_A
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center gap-1"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
              <span className="text-xs">Top</span>
            </button>
          </div>
        </div>

      </div>

    </footer>
  );
};
