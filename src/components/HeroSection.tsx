import React from 'react';
import { MessageCircle, Phone, ArrowDown, Sparkles, CheckCircle2, ShieldCheck, Truck, Clock } from 'lucide-react';
import { createWhatsAppUrl, createTelUrl, generateGeneralGreetingWhatsAppMessage } from '../utils/contactLinks';

interface HeroSectionProps {
  onExploreProducts: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreProducts }) => {
  const whatsappUrl = createWhatsAppUrl(generateGeneralGreetingWhatsAppMessage());
  const telUrl = createTelUrl();

  const trustHighlights = [
    {
      icon: Truck,
      title: 'Same-Day Dispatch',
      desc: 'Early 4:00 AM hall delivery in Chennai & Bengaluru',
    },
    {
      icon: ShieldCheck,
      title: 'Zero-Chemical Freshness',
      desc: 'Natural ripening & organic dew-fresh leaves',
    },
    {
      icon: CheckCircle2,
      title: 'Bulk Wholesale Pricing',
      desc: 'Direct farm gate rates for caterers & mandis',
    },
    {
      icon: Clock,
      title: '24/7 Event Coordination',
      desc: 'Priority hotline for wedding hall managers',
    },
  ];

  return (
    <section id="home" className="relative pt-6 pb-16 md:pt-12 md:pb-24 overflow-hidden bg-brand-bg">
      {/* Subtle organic background decoration */}
      <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 rounded-full bg-brand-secondary/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-80 h-80 rounded-full bg-brand-accent/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs sm:text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4 text-brand-accent fill-brand-accent" />
              <span>Direct Farm Wholesale &middot; Chennai &amp; Bengaluru Supply</span>
            </div>

            {/* Exact Required Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-brand-text tracking-tight leading-[1.15] mb-6">
              Fresh Bananas &amp; Banana Leaves,{' '}
              <span className="text-brand-primary underline decoration-brand-accent/60 decoration-wavy decoration-2">
                Supplied with Care.
              </span>
            </h1>

            {/* Exact Required Description */}
            <p className="text-lg sm:text-xl text-brand-text-muted leading-relaxed mb-8 max-w-2xl">
              Your trusted partner for quality banana and fresh banana leaf supply. Serving wholesalers, retailers, wedding functions and catering businesses.
            </p>

            {/* CTA Buttons */}
            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10">
              {/* Explore Products Button */}
              <button
                type="button"
                onClick={onExploreProducts}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white bg-brand-primary hover:bg-brand-primary-dark shadow-soft hover:shadow-card transition-all duration-200 hover:-translate-y-0.5 text-base"
              >
                <span>Explore Products</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              {/* WhatsApp Us CTA */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-soft hover:shadow-card transition-all duration-200 hover:-translate-y-0.5 text-base"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>WhatsApp Us</span>
              </a>

              {/* Call Now CTA */}
              <a
                href={telUrl}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-brand-primary bg-white hover:bg-brand-secondary/10 border border-brand-border shadow-soft transition-all duration-200 text-base"
              >
                <Phone className="w-4 h-4 text-brand-primary" />
                <span>Call Now</span>
              </a>
            </div>

            {/* Quick stats / reassurance */}
            <div className="pt-6 border-t border-brand-border/80 w-full grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-brand-primary">100%</p>
                <p className="text-xs sm:text-sm text-brand-text-muted font-medium">Farm Dew Fresh</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-brand-primary">4:00 AM</p>
                <p className="text-xs sm:text-sm text-brand-text-muted font-medium">Hall Delivery</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-brand-primary">Daily</p>
                <p className="text-xs sm:text-sm text-brand-text-muted font-medium">Chennai &amp; Blr</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-brand-primary">Bulk</p>
                <p className="text-xs sm:text-sm text-brand-text-muted font-medium">Wholesale Pricing</p>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Imagery Grid */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Visual Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <img
                  src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=900&q=80"
                  alt="Fresh Banana Leaves (Vazha Ilai) and Farm Sourced Bananas"
                  className="w-full h-80 sm:h-96 object-cover hover:scale-105 transition-transform duration-700"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                {/* Bottom Card Overlay */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-white/95 backdrop-blur-md shadow-card border border-white/60">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-brand-primary text-white mb-1">
                        Daily Fresh Supply
                      </span>
                      <h4 className="font-extrabold text-sm text-brand-text">
                        Muzhu Vazha Ilai &amp; Selected Bananas
                      </h4>
                      <p className="text-xs text-brand-secondary font-medium">
                        Direct to Kalyana Mandapams &amp; Caterers
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-brand-secondary/20 flex items-center justify-center text-brand-primary font-bold">
                      ✓
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Small Card: Bananas */}
              <div className="absolute -top-6 -left-6 sm:-left-8 bg-white p-3.5 rounded-2xl shadow-card border border-brand-border/60 max-w-[200px] hidden sm:block animate-bounce-subtle">
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=150&q=80"
                    alt="Poovan Bananas"
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div>
                    <p className="text-xs font-bold text-brand-text">Poovan &amp; Sevvazhai</p>
                    <p className="text-[11px] text-brand-secondary font-semibold">Wedding Specials</p>
                  </div>
                </div>
              </div>

              {/* Floating Small Card: Location delivery badge */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-brand-primary text-white p-4 rounded-2xl shadow-card border border-brand-primary-light max-w-[220px]">
                <div className="flex items-start gap-2.5">
                  <Truck className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold leading-tight">Express City Transit</p>
                    <p className="text-[11px] text-white/80 mt-0.5">Chennai Mandis &amp; Bengaluru APMC Daily</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* 4 Trust Feature Cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trustHighlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white p-5 rounded-2xl border border-brand-border/70 shadow-soft hover:shadow-card transition-all duration-200 flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-secondary/15 text-brand-primary flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-brand-text">{item.title}</h4>
                  <p className="text-xs text-brand-text-muted mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
