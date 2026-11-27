import React from 'react';
import { 
  Sparkles, 
  Truck, 
  Store, 
  Utensils, 
  Boxes, 
  MapPin, 
  Globe2, 
  Check, 
  MessageCircle,
  Phone
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { SERVICES_DATA } from '../data/services';
import type { ServiceItem } from '../data/services';
import { openWhatsApp, generateContactFormWhatsAppMessage, createTelUrl } from '../utils/contactLinks';

export const ServicesSection: React.FC = () => {
  const iconMap: Record<string, React.ElementType> = {
    Sparkles,
    Truck,
    Store,
    Utensils,
    Boxes,
    MapPin,
    Globe2,
  };

  const handleServiceEnquiry = (service: ServiceItem) => {
    const message = generateContactFormWhatsAppMessage({
      category: 'Wholesale Supply Services',
      orderType: service.title,
      productName: `${service.title} (${service.tamilTitle})`,
      quantity: service.sampleQuantity,
      deliveryLocation: 'Chennai / Bengaluru',
      additionalMessage: `I am interested in your ${service.title} service. Please provide details on supply coordination and wholesale pricing.`
    });
    openWhatsApp(message);
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-brand-surface border-y border-brand-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          badge="Specialized Services"
          title="Complete Wholesale Supply Solutions"
          tamilSubtitle="எங்கள் தொழில்முறை விநியோக சேவைகள்"
          description="Tailored logistics and supply guarantees designed specifically for event caterers, retail vendors, and commercial distributors."
        />

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES_DATA.map((service) => {
            const Icon = iconMap[service.iconName] || Truck;
            
            return (
              <div
                key={service.id}
                className="bg-brand-bg rounded-3xl p-6 sm:p-7 border border-brand-border hover:border-brand-secondary/40 shadow-soft hover:shadow-card transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  {/* Top Badge and Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-brand-surface shadow-soft text-brand-primary flex items-center justify-center group-hover:bg-brand-primary-solid group-hover:text-white transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-brand-secondary/15 text-brand-primary border border-brand-secondary/20">
                      {service.tag}
                    </span>
                  </div>

                  {/* Title & Tamil Subtitle */}
                  <h3 className="text-xl font-extrabold text-brand-text mb-1">
                    {service.title}
                  </h3>
                  <p className="text-xs font-semibold text-brand-secondary mb-3">
                    {service.tamilTitle}
                  </p>

                  {/* Short Description */}
                  <p className="text-xs sm:text-sm text-brand-text-muted leading-relaxed mb-5">
                    {service.description}
                  </p>

                  {/* Feature Checkpoints */}
                  <div className="space-y-2 mb-6 pt-3 border-t border-brand-border">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-brand-text">
                        <div className="w-4 h-4 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5" />
                        </div>
                        <span className="leading-tight">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Order / Enquiry CTA */}
                <div className="pt-4 border-t border-brand-border flex items-center justify-between gap-3">
                  <div className="text-[11px] text-brand-text-light font-medium">
                    Typical Scale: <span className="font-bold text-brand-text block">{service.sampleQuantity}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleServiceEnquiry(service)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-surface hover:bg-[#25D366] text-brand-primary hover:text-white border border-brand-border hover:border-[#25D366] text-xs font-bold shadow-soft transition-all"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Enquire</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Immediate Assistance Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-brand-banner text-white shadow-card flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl text-center md:text-left">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase bg-brand-accent text-brand-text mb-2">
              Wedding &amp; Event Emergency Supply
            </span>
            <h4 className="text-xl sm:text-2xl font-black">
              Need Last-Minute Leaves or Bananas for an Event Tomorrow Morning?
            </h4>
            <p className="text-sm text-white/80 mt-1">
              Call our 24/7 urgent event dispatch hotline. We coordinate express morning runs directly to marriage halls in Chennai &amp; Bengaluru.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href={createTelUrl()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-surface text-brand-primary font-bold text-sm shadow-soft hover:bg-brand-bg transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Call Dispatch Desk</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
