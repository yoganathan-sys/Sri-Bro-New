import React from 'react';
import { MapPin, Clock, Truck, ShieldCheck, ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { DELIVERY_ZONES } from '../data/deliveryLocations';
import type { DeliveryZone } from '../data/deliveryLocations';
import { openWhatsApp, generateContactFormWhatsAppMessage, createTelUrl } from '../utils/contactLinks';

export const DeliverySection: React.FC = () => {
  const handleZoneEnquiry = (zone: DeliveryZone) => {
    const message = generateContactFormWhatsAppMessage({
      deliveryLocation: `${zone.city}, ${zone.state}`,
      orderType: 'City Wholesale Delivery',
      category: 'Fresh Bananas & Banana Leaves',
      additionalMessage: `I am inquiring about scheduled delivery routes and dispatch timings in ${zone.city}.`
    });
    openWhatsApp(message);
  };

  return (
    <section id="delivery" className="py-16 md:py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          badge="Logistics & Coverage"
          title="Daily Delivery Destinations"
          tamilSubtitle="சென்னை & பெங்களூரு தினசரி விநியோகம்"
          description="Dedicated refrigerated and covered transit fleets operating daily to ensure morning freshness at wedding halls and trading markets."
        />

        {/* 2 Clean Location Cards: Chennai & Bengaluru */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {DELIVERY_ZONES.map((zone) => (
            <div
              key={zone.id}
              className="bg-brand-surface rounded-3xl p-7 sm:p-8 border border-brand-border shadow-soft hover:shadow-card transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* City Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-brand-primary-solid text-brand-accent flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-black text-brand-text">
                        {zone.city}
                      </h3>
                      <p className="text-xs font-bold text-brand-secondary">
                        {zone.state} &middot; {zone.tamilName}
                      </p>
                    </div>
                  </div>

                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-brand-secondary/15 text-brand-primary border border-brand-secondary/25">
                    {zone.badge}
                  </span>
                </div>

                {/* Hero Note */}
                <p className="text-xs sm:text-sm text-brand-text-muted leading-relaxed mb-6">
                  {zone.heroNote}
                </p>

                {/* Dispatch Timing Specs */}
                <div className="p-4 rounded-2xl bg-brand-bg border border-brand-border/70 mb-6 space-y-2.5">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-brand-text">
                    <Clock className="w-4 h-4 text-brand-primary shrink-0" />
                    <span>Morning Dispatch: <strong className="text-brand-primary">{zone.dispatchSchedule.morning}</strong></span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-brand-text">
                    <Clock className="w-4 h-4 text-brand-secondary shrink-0" />
                    <span>Evening Dispatch: <strong className="text-brand-primary">{zone.dispatchSchedule.evening}</strong></span>
                  </div>
                  <div className="text-[11px] text-brand-text-muted pt-1 border-t border-brand-border/60">
                    Order Cut-off: {zone.orderCutoff}
                  </div>
                </div>

                {/* Key Area Coverage Clusters */}
                <div className="mb-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-text mb-3">
                    Major Areas &amp; Market Hubs Covered:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {zone.keyAreas.map((area, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-brand-bg/60 border border-brand-border/60 text-xs"
                      >
                        <p className="font-bold text-brand-text leading-tight">{area.name}</p>
                        <p className="text-[11px] text-brand-text-muted mt-0.5 leading-snug">{area.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hall Guarantee */}
                <div className="p-3.5 rounded-xl bg-brand-primary/5 border border-brand-primary/10 flex items-start gap-2.5 text-xs text-brand-text mb-6">
                  <ShieldCheck className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                  <span>{zone.hallCoverage}</span>
                </div>
              </div>

              {/* Action Buttons for this Location */}
              <div className="pt-4 border-t border-brand-border flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => handleZoneEnquiry(zone)}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-bold shadow-soft transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Enquire {zone.city} Delivery</span>
                </button>

                <a
                  href={createTelUrl()}
                  className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-brand-bg hover:bg-brand-secondary/15 text-brand-primary border border-brand-border text-xs sm:text-sm font-bold transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {zone.city} Rep</span>
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Future expansion note */}
        <div className="p-6 rounded-2xl bg-brand-surface border border-brand-border/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-secondary/20 text-brand-primary flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-brand-text">
                Need Bulk Delivery in Other Cities / States?
              </h4>
              <p className="text-xs text-brand-text-muted">
                We also arrange interstate truckloads to Coimbatore, Madurai, Salem, Tiruchirappalli, Hyderabad, and Airport Cargo.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-primary-solid text-white font-bold text-xs shadow-soft hover:bg-brand-primary-dark shrink-0"
          >
            <span>Ask for Custom Route</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};
