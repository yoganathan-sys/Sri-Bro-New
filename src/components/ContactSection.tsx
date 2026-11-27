import React from 'react';
import { Phone, MessageCircle, Mail, MapPin, Clock, ExternalLink } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { ContactForm } from './ContactForm';
import { BUSINESS_CONFIG } from '../config/businessInfo';
import { createWhatsAppUrl, createTelUrl, createSecondaryTelUrl, createMailtoUrl, generateGeneralGreetingWhatsAppMessage } from '../utils/contactLinks';

export const ContactSection: React.FC = () => {
  const whatsappUrl = createWhatsAppUrl(generateGeneralGreetingWhatsAppMessage());
  const primaryTelUrl = createTelUrl();
  const secondaryTelUrl = createSecondaryTelUrl();
  const mailtoUrl = createMailtoUrl('Wholesale Supply Enquiry', `Hello ${BUSINESS_CONFIG.companyName} team, I would like to enquire about bulk banana & banana leaf supply.`);

  return (
    <section id="contact" className="py-16 md:py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          badge="Direct Communication"
          title="Connect Directly with Our Wholesale Team"
          tamilSubtitle="எங்களை தொடர்பு கொள்ளவும் &middot; வாட்ஸ்அப் அல்லது நேரடி அழைப்பு"
          description="Speak directly with our supply coordinators for immediate quotation, delivery dispatch schedules, and bulk order discounts."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Direct Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* WhatsApp Direct Card */}
            <div className="bg-brand-surface rounded-3xl p-6 border border-brand-border shadow-soft flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#25D366]/15 text-[#25D366] flex items-center justify-center shrink-0">
                <MessageCircle className="w-6 h-6 fill-[#25D366]" />
              </div>
              <div className="flex-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-secondary">
                  Instant Messaging &middot; Fastest Response
                </span>
                <h4 className="text-lg font-bold text-brand-text mt-0.5">WhatsApp Wholesale Desk</h4>
                <p className="text-xs text-brand-text-muted mt-1 leading-relaxed">
                  Available for quick availability queries, photos of current day harvest, and instant quotations.
                </p>
                <div className="mt-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs shadow-soft transition-all"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Chat on WhatsApp ({BUSINESS_CONFIG.whatsapp.display})</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Phone Call Direct Card with BOTH numbers */}
            <div className="bg-brand-surface rounded-3xl p-6 border border-brand-border shadow-soft flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-secondary">
                  Voice Calling &middot; 24/7 Dispatch
                </span>
                <h4 className="text-lg font-bold text-brand-text mt-0.5">Direct Phone Lines</h4>
                <p className="text-xs text-brand-text-muted mt-1 leading-relaxed">
                  Call our wholesale supply &amp; event delivery supervisors directly.
                </p>
                <div className="mt-3 flex flex-col sm:flex-row flex-wrap gap-2.5">
                  {/* Primary Phone */}
                  <a
                    href={primaryTelUrl}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-primary-solid hover:bg-brand-primary-dark text-white font-bold text-xs shadow-soft transition-all"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Primary: {BUSINESS_CONFIG.phone.primary.display}</span>
                  </a>

                  {/* Secondary Phone */}
                  <a
                    href={secondaryTelUrl}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-bg hover:bg-brand-secondary/15 text-brand-primary border border-brand-border font-bold text-xs shadow-soft transition-all"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Secondary: {BUSINESS_CONFIG.phone.secondary.display}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Email Contact Card */}
            <div className="bg-brand-surface rounded-3xl p-6 border border-brand-border shadow-soft flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-secondary/20 text-brand-primary flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-secondary">
                  Formal RFQ &middot; Billing Enquiries
                </span>
                <h4 className="text-lg font-bold text-brand-text mt-0.5">Email Communications</h4>
                <p className="text-xs text-brand-text-muted mt-1 leading-relaxed">
                  Send corporate procurement proposals, institutional tenders, or export inquiries.
                </p>
                <div className="mt-3">
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-bg hover:bg-brand-secondary/15 text-brand-primary border border-brand-border font-bold text-xs transition-all"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email Us: {BUSINESS_CONFIG.email.display}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Business Address & Google Maps Card */}
            <div className="bg-brand-surface rounded-3xl p-6 border border-brand-border shadow-soft space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-brand-primary-solid text-brand-accent flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-brand-text">Our Location &middot; Visit Us</h4>
                  <p className="text-xs text-brand-text-muted mt-1 leading-relaxed">
                    {BUSINESS_CONFIG.address.full}
                  </p>
                  <p className="text-[11px] text-brand-secondary font-medium mt-1">
                    Landmark: {BUSINESS_CONFIG.address.landmark}
                  </p>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-start gap-3.5 pt-3 border-t border-brand-border">
                <div className="w-10 h-10 rounded-xl bg-brand-bg text-brand-primary flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-brand-text">{BUSINESS_CONFIG.operatingHours.title}</h4>
                  <p className="text-xs text-brand-text-muted mt-0.5">
                    {BUSINESS_CONFIG.operatingHours.hours}
                  </p>
                  <p className="text-[11px] text-brand-primary font-semibold mt-0.5">
                    {BUSINESS_CONFIG.operatingHours.dispatchSchedule}
                  </p>
                </div>
              </div>

              {/* Google Maps Link */}
              <div className="pt-2">
                <a
                  href={BUSINESS_CONFIG.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-brand-bg hover:bg-brand-secondary/15 text-brand-primary border border-brand-border text-xs font-bold transition-colors"
                >
                  <MapPin className="w-4 h-4 text-brand-secondary" />
                  <span>View Location on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1 text-brand-text-light" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Enquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

        </div>

      </div>
    </section>
  );
};
