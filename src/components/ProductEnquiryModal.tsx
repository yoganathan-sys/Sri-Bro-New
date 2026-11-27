import React, { useState } from 'react';
import { X, MessageCircle, Phone } from 'lucide-react';
import type { ProductItem } from '../data/products';
import { openWhatsApp, createTelUrl, generateContactFormWhatsAppMessage } from '../utils/contactLinks';

interface ProductEnquiryModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export const ProductEnquiryModal: React.FC<ProductEnquiryModalProps> = ({ product, onClose }) => {
  if (!product) return null;

  const [orderType, setOrderType] = useState('Wedding Function');
  const [quantity, setQuantity] = useState(product.category === 'leaves' ? '500 Pieces' : '10 Crates / 150 kg');
  const [deliveryLocation, setDeliveryLocation] = useState('Chennai');
  const [requiredDate, setRequiredDate] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');

  const orderTypes = [
    'Wedding Function',
    'Catering Event',
    'Wholesale Supply / Resale',
    'Retail Shop Supply',
    'Bulk Corporate / Temple',
    'Export Enquiry'
  ];

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    const message = generateContactFormWhatsAppMessage({
      customerName: customerName.trim() || 'Wholesale Buyer',
      category: product.category === 'leaves' ? 'Fresh Banana Leaves (Vazha Ilai)' : 'Fresh Bananas Wholesale',
      productName: `${product.name} (${product.tamilName})`,
      orderType,
      quantity,
      deliveryLocation,
      requiredDate: requiredDate || 'Immediate / Upcoming Date',
      additionalMessage: notes.trim() || undefined
    });

    openWhatsApp(message);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div 
        className="relative w-full max-w-xl bg-brand-surface rounded-3xl shadow-2xl border border-brand-border overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-brand-banner p-5 sm:p-6 text-white flex items-start justify-between">
          <div className="flex items-center gap-3.5">
            <img
              src={product.image}
              alt={product.name}
              className="w-14 h-14 rounded-xl object-cover border-2 border-white/40 shrink-0"
            />
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase bg-brand-accent text-brand-text mb-1">
                {product.category === 'leaves' ? 'Vazha Ilai Supply' : 'Fresh Banana Supply'}
              </span>
              <h3 className="text-lg sm:text-xl font-bold leading-tight">{product.name}</h3>
              <p className="text-xs text-brand-secondary-light font-medium">{product.tamilName}</p>
            </div>
          </div>
          
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/20 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body Form */}
        <form onSubmit={handleSendWhatsApp} className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          
          <div className="p-3 bg-brand-bg rounded-xl border border-brand-border text-xs text-brand-text-muted">
            <p className="font-semibold text-brand-primary mb-1">
              ✓ Fast 1-Click WhatsApp Enquiry
            </p>
            <p>
              Fill in your requirements below. Clicking the green button will open your WhatsApp with this exact enquiry ready to send to our dispatch team!
            </p>
          </div>

          {/* Customer Name */}
          <div>
            <label className="block text-xs font-bold text-brand-text mb-1 uppercase tracking-wider">
              Your Name / Business Name
            </label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="e.g. Anand Caterers / Sri Hall Manager"
              className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-bg/50 focus:bg-brand-surface focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary text-sm font-medium"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Order Type */}
            <div>
              <label className="block text-xs font-bold text-brand-text mb-1 uppercase tracking-wider">
                Order Type
              </label>
              <select
                value={orderType}
                onChange={(e) => setOrderType(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-brand-border bg-brand-bg/50 focus:bg-brand-surface focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary text-sm font-medium"
              >
                {orderTypes.map((ot) => (
                  <option key={ot} value={ot}>{ot}</option>
                ))}
              </select>
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-xs font-bold text-brand-text mb-1 uppercase tracking-wider">
                Quantity Needed
              </label>
              <input
                type="text"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="e.g. 500 Leaves / 20 Bunches / 1 Ton"
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-bg/50 focus:bg-brand-surface focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary text-sm font-medium"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Delivery Location */}
            <div>
              <label className="block text-xs font-bold text-brand-text mb-1 uppercase tracking-wider">
                Delivery Destination
              </label>
              <select
                value={deliveryLocation}
                onChange={(e) => setDeliveryLocation(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-brand-border bg-brand-bg/50 focus:bg-brand-surface focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary text-sm font-medium"
              >
                <option value="Chennai (All Wedding Halls & Markets)">Chennai, Tamil Nadu</option>
                <option value="Bengaluru (All Halls & Markets)">Bengaluru, Karnataka</option>
                <option value="Interstate / Other City">Interstate / Other Location</option>
                <option value="Export Consignment (Airport / Port)">Export Consignment</option>
              </select>
            </div>

            {/* Required Date */}
            <div>
              <label className="block text-xs font-bold text-brand-text mb-1 uppercase tracking-wider">
                Required Date / Schedule
              </label>
              <input
                type="text"
                value={requiredDate}
                onChange={(e) => setRequiredDate(e.target.value)}
                placeholder="e.g. 25 Dec Morning 4:00 AM"
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border bg-brand-bg/50 focus:bg-brand-surface focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary text-sm font-medium"
              />
            </div>
          </div>

          {/* Additional Notes */}
          <div>
            <label className="block text-xs font-bold text-brand-text mb-1 uppercase tracking-wider">
              Specific Instructions (Optional)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Please send Muzhu Ilai with thick rib, require hall gate delivery"
              className="w-full px-3.5 py-2 rounded-xl border border-brand-border bg-brand-bg/50 focus:bg-brand-surface focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary text-sm font-medium"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-3 border-t border-brand-border flex flex-col sm:flex-row items-center gap-3">
            <button
              type="submit"
              className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-soft hover:shadow-card transition-all"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Send Enquiry on WhatsApp</span>
            </button>

            <a
              href={createTelUrl()}
              className="w-full sm:w-auto py-3 px-4 rounded-xl bg-brand-bg hover:bg-brand-secondary/15 text-brand-primary border border-brand-border font-bold text-sm flex items-center justify-center gap-2 transition-all"
            >
              <Phone className="w-4 h-4 text-brand-primary" />
              <span>Call Directly</span>
            </a>
          </div>

          <p className="text-center text-[11px] text-brand-text-muted">
            WhatsApp opens with your prefilled details. No sign-up or registration needed.
          </p>

        </form>
      </div>
    </div>
  );
};
