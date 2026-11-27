import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessInfo';
import { openWhatsApp, generateGeneralGreetingWhatsAppMessage } from '../utils/contactLinks';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [quickMsg, setQuickMsg] = useState('');

  const handleSendQuickMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const finalMsg = quickMsg.trim() || generateGeneralGreetingWhatsAppMessage();
    openWhatsApp(finalMsg);
    setIsOpen(false);
    setQuickMsg('');
  };

  const handleDirectClick = () => {
    openWhatsApp(generateGeneralGreetingWhatsAppMessage());
  };

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end">
      
      {/* Popover Mini Chat Window */}
      {isOpen && (
        <div className="mb-3 w-80 bg-brand-surface rounded-3xl shadow-2xl border border-brand-border overflow-hidden animate-fade-in text-brand-text">
          {/* Header */}
          <div className="bg-[#25D366] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold">
                <MessageCircle className="w-5 h-5 fill-white" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm leading-tight">{BUSINESS_CONFIG.companyName}</h4>
                <p className="text-[11px] text-white/90">Wholesale Dispatch &middot; Online</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/20 transition-colors"
              aria-label="Close chat window"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 bg-brand-bg space-y-3 text-xs">
            <div className="bg-brand-surface p-3 rounded-2xl rounded-tl-sm shadow-sm border border-brand-border text-brand-text">
              <p className="font-semibold text-brand-primary mb-1">
                Vanakkam! 🙏 How can we assist your order today?
              </p>
              <p className="text-brand-text-muted">
                We supply fresh Muzhu Vazha Ilai (Banana Leaves) and wholesale Bananas to Chennai &amp; Bengaluru daily.
              </p>
            </div>

            {/* Quick Prompt Suggestions */}
            <div className="flex flex-col gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  openWhatsApp('Hello, I need pricing for 500 Wedding Banana Leaves (Muzhu Ilai) for Chennai.');
                  setIsOpen(false);
                }}
                className="text-left p-2 rounded-xl bg-brand-surface hover:bg-brand-secondary/15 border border-brand-border text-[11px] font-semibold text-brand-text transition-colors"
              >
                🌿 Wedding Banana Leaves Quote (500 pcs)
              </button>

              <button
                type="button"
                onClick={() => {
                  openWhatsApp('Hello, what is today wholesale crate rate for Robusta and Poovan bananas?');
                  setIsOpen(false);
                }}
                className="text-left p-2 rounded-xl bg-brand-surface hover:bg-brand-secondary/15 border border-brand-border text-[11px] font-semibold text-brand-text transition-colors"
              >
                🍌 Today's Wholesale Banana Rates
              </button>
            </div>
          </div>

          {/* Chat Input Form */}
          <form onSubmit={handleSendQuickMessage} className="p-3 bg-brand-surface border-t border-brand-border flex items-center gap-2">
            <input
              type="text"
              value={quickMsg}
              onChange={(e) => setQuickMsg(e.target.value)}
              placeholder="Type your requirements..."
              className="flex-1 px-3 py-2 text-xs rounded-xl bg-brand-bg border border-brand-border text-brand-text focus:outline-none focus:border-[#25D366]"
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-[#25D366] text-white hover:bg-[#20bd5a] transition-colors"
              title="Start WhatsApp Chat"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Action Buttons Area */}
      <div className="flex items-center gap-2">
        {/* Toggle Mini Chat Button */}
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-brand-surface text-brand-text border border-brand-border shadow-card hover:bg-brand-bg transition-all text-xs font-bold"
          >
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
            <span>Chat on WhatsApp</span>
          </button>
        )}

        {/* Main WhatsApp Round Button with Pulse badge */}
        <button
          type="button"
          onClick={() => {
            if (isOpen) {
              setIsOpen(false);
            } else {
              handleDirectClick();
            }
          }}
          className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-hover flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 group focus:outline-none"
          aria-label="Direct WhatsApp Wholesale Chat"
          title="Direct WhatsApp Wholesale Chat"
        >
          {/* Notification Ping Circle */}
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-brand-accent"></span>
          </span>

          <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8 fill-white transition-transform group-hover:scale-110" />
        </button>
      </div>

    </div>
  );
};
