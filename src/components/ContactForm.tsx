import React, { useState } from 'react';
import { MessageCircle, Mail, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { 
  openWhatsApp, 
  generateContactFormWhatsAppMessage, 
  generateContactFormMailtoUrl
} from '../utils/contactLinks';
import type { WhatsAppEnquiryParams } from '../utils/contactLinks';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    category: 'Fresh Banana Leaves (Vazha Ilai)',
    orderType: 'Wedding & Function',
    quantity: '',
    deliveryLocation: 'Chennai, Tamil Nadu',
    requiredDate: '',
    additionalMessage: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submissionFeedback, setSubmissionFeedback] = useState<{
    type: 'whatsapp' | 'email';
    message: string;
  } | null>(null);

  const productCategories = [
    'Fresh Banana Leaves (Vazha Ilai)',
    'Fresh Bananas (Wholesale)',
    'Both Bananas & Leaves Combo',
    'Custom Catering Cut Leaves',
    'Export Consignment'
  ];

  const orderTypes = [
    'Wedding & Function',
    'Catering Business Supply',
    'Banana Wholesale Supply',
    'Banana Leaf Store Supply',
    'Bulk Corporate / Temple Order',
    'City Distribution',
    'Export Enquiry'
  ];

  const deliveryLocations = [
    'Chennai, Tamil Nadu (All Halls & Mandis)',
    'Bengaluru, Karnataka (All Halls & Mandis)',
    'Other Tamil Nadu District',
    'Other Karnataka District',
    'Interstate Supply (Specify in Notes)',
    'Airport Cargo / Export Consignment'
  ];

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your full name or company name.';
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile phone number is required.';
    } else if (formData.mobile.replace(/\D/g, '').length < 10) {
      newErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }

    if (formData.email.trim() && !/^\S+@\S+\.\S+$/.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email format (e.g. name@example.com).';
    }

    if (!formData.quantity.trim()) {
      newErrors.quantity = 'Please specify estimated quantity (e.g. 500 leaves or 15 crates).';
    }

    if (!formData.requiredDate.trim()) {
      newErrors.requiredDate = 'Please specify your required event or delivery date.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSendViaWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const params: WhatsAppEnquiryParams = {
      customerName: formData.name,
      category: formData.category,
      orderType: formData.orderType,
      quantity: formData.quantity,
      deliveryLocation: formData.deliveryLocation,
      requiredDate: formData.requiredDate,
      additionalMessage: formData.additionalMessage + (formData.mobile ? ` | Phone: ${formData.mobile}` : '') + (formData.email ? ` | Email: ${formData.email}` : '')
    };

    const message = generateContactFormWhatsAppMessage(params);
    openWhatsApp(message);

    setSubmissionFeedback({
      type: 'whatsapp',
      message: 'Opening WhatsApp with your formatted enquiry! Click "Send" in WhatsApp to deliver it directly to our wholesale dispatch team.'
    });
  };

  const handleSendViaEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const mailtoUrl = generateContactFormMailtoUrl({
      customerName: formData.name,
      phone: formData.mobile,
      email: formData.email,
      category: formData.category,
      orderType: formData.orderType,
      quantity: formData.quantity,
      deliveryLocation: formData.deliveryLocation,
      requiredDate: formData.requiredDate,
      additionalMessage: formData.additionalMessage
    });

    window.location.href = mailtoUrl;

    setSubmissionFeedback({
      type: 'email',
      message: 'Opening your default email application with prefilled quotation details! Click "Send" in your email client to reach our wholesale desk.'
    });
  };

  return (
    <div className="bg-brand-surface rounded-3xl p-6 sm:p-8 lg:p-10 border border-brand-border shadow-card">
      <div className="mb-6">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase bg-brand-primary-solid text-white mb-2">
          Direct Wholesale Quote Request
        </span>
        <h3 className="text-2xl font-black text-brand-text">
          Submit Wholesale Order Enquiry
        </h3>
        <p className="text-xs sm:text-sm text-brand-text-muted mt-1">
          No sign-up or login required. Fill out your requirements and choose to transmit via WhatsApp or Email.
        </p>
      </div>

      {submissionFeedback && (
        <div className="mb-6 p-4 rounded-2xl bg-brand-secondary/15 border border-brand-secondary/30 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-brand-text">
            <p className="font-bold text-brand-primary">Action Triggered Successfully</p>
            <p className="mt-0.5">{submissionFeedback.message}</p>
          </div>
        </div>
      )}

      <form className="space-y-4 sm:space-y-5">
        
        {/* Name and Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-brand-text mb-1 uppercase tracking-wider">
              Full Name / Business Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => {
                setFormData({ ...formData, name: e.target.value });
                if (errors.name) setErrors({ ...errors, name: '' });
              }}
              placeholder="e.g. S. Ramanathan / Krishna Catering"
              className={`w-full px-4 py-3 rounded-xl border text-sm font-medium bg-brand-bg/50 focus:bg-brand-surface focus:outline-none transition-colors ${
                errors.name ? 'border-red-500 ring-1 ring-red-500' : 'border-brand-border focus:border-brand-primary'
              }`}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-brand-text mb-1 uppercase tracking-wider">
              Mobile Number (WhatsApp) <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              value={formData.mobile}
              onChange={(e) => {
                setFormData({ ...formData, mobile: e.target.value });
                if (errors.mobile) setErrors({ ...errors, mobile: '' });
              }}
              placeholder="e.g. 6369595170"
              className={`w-full px-4 py-3 rounded-xl border text-sm font-medium bg-brand-bg/50 focus:bg-brand-surface focus:outline-none transition-colors ${
                errors.mobile ? 'border-red-500 ring-1 ring-red-500' : 'border-brand-border focus:border-brand-primary'
              }`}
            />
            {errors.mobile && (
              <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.mobile}</span>
              </p>
            )}
          </div>
        </div>

        {/* Email (Optional) & Category */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-brand-text mb-1 uppercase tracking-wider">
              Email Address <span className="text-brand-text-light font-normal">(Optional)</span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: '' });
              }}
              placeholder="e.g. wholesale@yourcatering.com"
              className={`w-full px-4 py-3 rounded-xl border text-sm font-medium bg-brand-bg/50 focus:bg-brand-surface focus:outline-none transition-colors ${
                errors.email ? 'border-red-500 ring-1 ring-red-500' : 'border-brand-border focus:border-brand-primary'
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-brand-text mb-1 uppercase tracking-wider">
              Product Category <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-brand-border bg-brand-bg/50 focus:bg-brand-surface focus:outline-none focus:border-brand-primary text-sm font-medium"
            >
              {productCategories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Order Type & Quantity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-brand-text mb-1 uppercase tracking-wider">
              Order Type <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.orderType}
              onChange={(e) => setFormData({ ...formData, orderType: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-brand-border bg-brand-bg/50 focus:bg-brand-surface focus:outline-none focus:border-brand-primary text-sm font-medium"
            >
              {orderTypes.map((ot) => (
                <option key={ot} value={ot}>{ot}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-brand-text mb-1 uppercase tracking-wider">
              Estimated Quantity <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.quantity}
              onChange={(e) => {
                setFormData({ ...formData, quantity: e.target.value });
                if (errors.quantity) setErrors({ ...errors, quantity: '' });
              }}
              placeholder="e.g. 500 Dining Leaves / 25 Bunches Poovan"
              className={`w-full px-4 py-3 rounded-xl border text-sm font-medium bg-brand-bg/50 focus:bg-brand-surface focus:outline-none transition-colors ${
                errors.quantity ? 'border-red-500 ring-1 ring-red-500' : 'border-brand-border focus:border-brand-primary'
              }`}
            />
            {errors.quantity && (
              <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.quantity}</span>
              </p>
            )}
          </div>
        </div>

        {/* Delivery Location & Required Date */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-brand-text mb-1 uppercase tracking-wider">
              Delivery Destination <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.deliveryLocation}
              onChange={(e) => setFormData({ ...formData, deliveryLocation: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-brand-border bg-brand-bg/50 focus:bg-brand-surface focus:outline-none focus:border-brand-primary text-sm font-medium"
            >
              {deliveryLocations.map((loc) => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-brand-text mb-1 uppercase tracking-wider">
              Required Delivery Date <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.requiredDate}
              onChange={(e) => {
                setFormData({ ...formData, requiredDate: e.target.value });
                if (errors.requiredDate) setErrors({ ...errors, requiredDate: '' });
              }}
              placeholder="e.g. 25 December, 4:00 AM Morning"
              className={`w-full px-4 py-3 rounded-xl border text-sm font-medium bg-brand-bg/50 focus:bg-brand-surface focus:outline-none transition-colors ${
                errors.requiredDate ? 'border-red-500 ring-1 ring-red-500' : 'border-brand-border focus:border-brand-primary'
              }`}
            />
            {errors.requiredDate && (
              <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{errors.requiredDate}</span>
              </p>
            )}
          </div>
        </div>

        {/* Additional Message */}
        <div>
          <label className="block text-xs font-bold text-brand-text mb-1 uppercase tracking-wider">
            Additional Specifications / Hall Details <span className="text-brand-text-light font-normal">(Optional)</span>
          </label>
          <textarea
            rows={3}
            value={formData.additionalMessage}
            onChange={(e) => setFormData({ ...formData, additionalMessage: e.target.value })}
            placeholder="e.g. Hall name, stage timing, requirement for extra broad banana leaves for VIP table, or export packing preference"
            className="w-full px-4 py-2.5 rounded-xl border border-brand-border bg-brand-bg/50 focus:bg-brand-surface focus:outline-none focus:border-brand-primary text-sm font-medium"
          />
        </div>

        {/* Clear Explanatory Notice */}
        <div className="p-3.5 rounded-2xl bg-brand-bg border border-brand-border text-xs text-brand-text-muted flex items-start gap-2.5">
          <Info className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
          <p>
            <strong>Direct Communication Process:</strong> This website does not store order data in a database. When you click either button below, your enquiry will immediately open in <strong>WhatsApp</strong> or your <strong>Email client</strong> with all entered details ready for review and transmission.
          </p>
        </div>

        {/* Two Submission Actions */}
        <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* Action 1: Send via WhatsApp */}
          <button
            type="button"
            onClick={handleSendViaWhatsApp}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-soft hover:shadow-card transition-all duration-200 text-sm hover:-translate-y-0.5"
          >
            <MessageCircle className="w-5 h-5 fill-white" />
            <span>Send Enquiry via WhatsApp</span>
          </button>

          {/* Action 2: Send via Email */}
          <button
            type="button"
            onClick={handleSendViaEmail}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-brand-primary bg-brand-surface hover:bg-brand-secondary/15 border border-brand-border shadow-soft transition-all duration-200 text-sm hover:-translate-y-0.5"
          >
            <Mail className="w-4 h-4 text-brand-primary" />
            <span>Send Enquiry via Email</span>
          </button>
        </div>

      </form>
    </div>
  );
};
