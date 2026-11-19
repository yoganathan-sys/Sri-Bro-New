import React from 'react';
import { Leaf, Award, Truck, Check, Users, Sparkles, PhoneCall, MessageCircle } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { BUSINESS_CONFIG } from '../config/businessInfo';
import { createWhatsAppUrl, createTelUrl, generateGeneralGreetingWhatsAppMessage } from '../utils/contactLinks';

export const AboutSection: React.FC = () => {
  const whatsappUrl = createWhatsAppUrl(generateGeneralGreetingWhatsAppMessage());
  const telUrl = createTelUrl();

  const corePillars = [
    {
      title: 'Dew-Fresh Sourcing',
      description: 'Harvested at dawn from fertile orchards. Banana leaves are immediately sorted, cleaned, and damp-packed to retain moisture and flexibility without tearing.',
      icon: Leaf,
    },
    {
      title: 'Bulk Wholesale Availability',
      description: 'Whether you require 200 dining leaves for an intimate muhurtham or 10,000 leaves plus 5 tons of bananas for high-volume caterers, we maintain steady daily inventory.',
      icon: Users,
    },
    {
      title: 'Natural Safe Ripening',
      description: 'Our table bananas are 100% calcium carbide-free. Ripened using controlled temperature and natural ethylene practices for supreme aroma and wholesome health.',
      icon: Award,
    },
    {
      title: 'Reliable Delivery Coordination',
      description: 'Punctual logistics directly to wedding hall kitchens and wholesale market bays by 4:00 AM, avoiding city traffic and ensuring cooks start breakfast on time.',
      icon: Truck,
    },
  ];

  const commitmentPoints = [
    'Direct coordination with your head caterer or mandapam supervisor',
    'Custom leaf sizing: Full dining (Muzhu Ilai), tiffin cuts, or round plate liners',
    'Careful cushioning of banana bunches to prevent skin bruising and black spots',
    'Standby backup capacity on festival and peak wedding muhurtham dates',
    'Transparent wholesale market pricing with no hidden handling surcharges',
    'Dedicated logistics routes serving both Chennai and Bengaluru daily'
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-white border-y border-brand-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          badge="About Our Supply Business"
          title="Fresh Sourcing, Honest Grading, On-Time Hall Delivery"
          tamilSubtitle="நேரடி பண்ணை கொள்முதல் மற்றும் நம்பகமான மொத்த விநியோகம்"
          description="We are a dedicated wholesale supply business connecting direct agricultural harvests with caterers, wedding organizers, retail vendors, and institutional kitchens."
        />

        {/* Content & Imagery Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Column: Visual Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-card border border-brand-border">
              <img
                src="https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?auto=format&fit=crop&w=800&q=80"
                alt="Fresh Green Banana Leaf Plantation Sourcing"
                className="w-full h-80 sm:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-primary text-xs font-bold uppercase tracking-wider mb-2 text-white">
                  <Sparkles className="w-3.5 h-3.5 text-brand-accent" />
                  Wholesale Supply Partner
                </span>
                <h3 className="text-xl sm:text-2xl font-black">
                  Serving Marriage Halls, Caterers &amp; Mandis
                </h3>
                <p className="text-sm text-white/90 mt-1">
                  Coordinating early morning drop-offs across Chennai &amp; Bengaluru daily.
                </p>
              </div>
            </div>

            {/* Overlapping Mini Card */}
            <div className="absolute -bottom-6 -right-4 sm:-bottom-8 sm:right-6 bg-brand-bg p-4 sm:p-5 rounded-2xl shadow-card border border-brand-border max-w-xs hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-brand-primary text-white flex items-center justify-center font-black text-lg">
                  ✓
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-brand-text">100% Carbide-Free</h4>
                  <p className="text-xs text-brand-text-muted">Naturally ripened bananas with original aroma</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Mission and Commitments */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-text leading-tight mb-4">
              Dedicated to Wholesale Excellence and Fresh Delivery
            </h3>
            
            <p className="text-base text-brand-text-muted leading-relaxed mb-4">
              {BUSINESS_CONFIG.companyName} was established to solve the recurring headaches event managers and catering businesses face: delayed morning leaf deliveries, wilted or torn dining leaves, and unevenly ripened fruit.
            </p>

            <p className="text-base text-brand-text-muted leading-relaxed mb-6">
              By working closely with skilled orchard harvesters in Tamil Nadu and Karnataka, we provide fresh-cut leaves and hand-selected banana bunches packed under protective conditions to guarantee freshness from the farm gate right to your banquet kitchen.
            </p>

            {/* Bullet points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {commitmentPoints.map((point, index) => (
                <div key={index} className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-brand-secondary/20 text-brand-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-brand-text leading-snug">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            {/* Contact Actions within About section */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-brand-border">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] text-white font-bold text-sm shadow-soft hover:shadow-card hover:-translate-y-0.5 transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Discuss Wholesale Requirements</span>
              </a>

              <a
                href={telUrl}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-bg text-brand-primary border border-brand-border font-bold text-sm hover:bg-brand-secondary/15 transition-all"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{BUSINESS_CONFIG.phone.display}</span>
              </a>
            </div>

          </div>

        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {corePillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-brand-bg border border-brand-border hover:border-brand-secondary/40 shadow-soft hover:shadow-card transition-all duration-200 flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-white shadow-soft text-brand-primary flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-brand-secondary" />
                </div>
                <h4 className="text-lg font-bold text-brand-text mb-2">{pillar.title}</h4>
                <p className="text-xs sm:text-sm text-brand-text-muted leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
