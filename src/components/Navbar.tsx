import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, Leaf, ChevronRight, Clock, MapPin, Sun, Moon, Download } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessInfo';
import { createWhatsAppUrl, createTelUrl, generateGeneralGreetingWhatsAppMessage } from '../utils/contactLinks';
import { useTheme } from '../hooks/useTheme';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { InstallAppModal } from './InstallAppModal';

interface NavbarProps {
  onOpenQuickEnquiry?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuickEnquiry }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const {
    canPromptNative,
    isInstalled,
    platform,
    showInstructionsModal,
    setShowInstructionsModal,
    triggerInstall,
  } = usePWAInstall();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Fresh Bananas', href: '#bananas' },
    { label: 'Banana Leaves', href: '#leaves' },
    { label: 'Services', href: '#services' },
    { label: 'Delivery Hubs', href: '#delivery' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const generalWhatsAppUrl = createWhatsAppUrl(generateGeneralGreetingWhatsAppMessage());
  const telUrl = createTelUrl();

  return (
    <>
      {/* Top Notification Announcement Bar - Continuous Seamless Marquee */}
      <div className="bg-brand-banner text-white text-xs sm:text-sm py-2 border-b border-white/10 overflow-hidden marquee-container">
        <div className="animate-marquee whitespace-nowrap">
          {[0, 1].map((trackIndex) => (
            <div
              key={trackIndex}
              aria-hidden={trackIndex === 1 ? true : undefined}
              className="flex items-center shrink-0 gap-6 pr-6"
            >
              <span className="flex items-center gap-1.5 font-medium">
                <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse shrink-0" />
                <span>Daily Fresh Harvest Supply &middot; Chennai &amp; Bengaluru Daily Delivery</span>
              </span>

              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent shrink-0" />

              <span className="flex items-center gap-1.5 text-white/90">
                <Clock className="w-3.5 h-3.5 text-brand-accent shrink-0" />
                <span>Early Morning 4:00 AM Hall Dispatch Available</span>
              </span>

              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent shrink-0" />

              <a
                href={telUrl}
                tabIndex={trackIndex === 1 ? -1 : undefined}
                className="flex items-center gap-1.5 hover:text-brand-accent transition-colors font-medium"
              >
                <Phone className="w-3.5 h-3.5 text-brand-accent shrink-0" />
                <span>Direct Line: {BUSINESS_CONFIG.phone.display}</span>
              </a>

              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent shrink-0" />

              <a
                href={BUSINESS_CONFIG.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={trackIndex === 1 ? -1 : undefined}
                className="flex items-center gap-1.5 hover:text-brand-accent transition-colors text-white/90"
              >
                <MapPin className="w-3.5 h-3.5 text-brand-accent shrink-0" />
                <span>Location: {BUSINESS_CONFIG.address.city}, {BUSINESS_CONFIG.address.state}</span>
              </a>

              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-brand-surface/95 backdrop-blur-md shadow-card py-3 border-b border-brand-border/60'
            : 'bg-brand-surface/90 backdrop-blur-sm py-4 border-b border-brand-border/40'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center gap-3 group focus:outline-none"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-brand-primary-solid to-brand-banner-dark flex items-center justify-center text-white shadow-soft group-hover:scale-105 transition-transform duration-200">
                <Leaf className="w-6 h-6 text-brand-accent transform group-hover:rotate-12 transition-transform duration-300" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-extrabold tracking-tight text-brand-primary leading-tight">
                  {BUSINESS_CONFIG.companyName}
                </span>
                <span className="text-[11px] sm:text-xs font-semibold text-brand-secondary tracking-wide uppercase">
                  Bananas &middot; Vazha Ilai Wholesale
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="px-3 py-1.5 rounded-lg text-sm font-semibold text-brand-text hover:text-brand-primary hover:bg-brand-bg transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop Direct Contact Action Buttons + Theme Toggle */}
            <div className="hidden sm:flex items-center gap-2.5">
              {onOpenQuickEnquiry && (
                <button
                  type="button"
                  onClick={onOpenQuickEnquiry}
                  className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-brand-primary bg-brand-secondary/15 hover:bg-brand-secondary/25 transition-colors"
                >
                  <span>Quick Catalogue</span>
                </button>
              )}

              {/* Install App Button (Desktop: shown only when installable) */}
              {!isInstalled && canPromptNative && (
                <button
                  type="button"
                  onClick={triggerInstall}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-brand-primary bg-brand-accent/25 hover:bg-brand-accent/40 border border-brand-accent/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                  title="Install Kavitha Industry App"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Install App</span>
                </button>
              )}

              {/* Compact Theme Switcher Button */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                className="p-2 rounded-xl text-brand-text hover:text-brand-primary bg-brand-bg hover:bg-brand-secondary/15 border border-brand-border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              >
                {isDark ? (
                  <Sun className="w-4 h-4 text-brand-accent transition-transform duration-200" />
                ) : (
                  <Moon className="w-4 h-4 text-brand-primary transition-transform duration-200" />
                )}
              </button>

              {/* Phone Call Link */}
              <a
                href={telUrl}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold text-brand-primary bg-brand-bg hover:bg-brand-secondary/15 border border-brand-border transition-all duration-200"
                title="Call Wholesale Direct Line"
              >
                <Phone className="w-4 h-4 text-brand-primary" />
                <span className="hidden xl:inline">Call Now</span>
              </a>

              {/* WhatsApp Button */}
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-soft hover:shadow-card transition-all duration-200 hover:-translate-y-0.5"
                title="Chat on WhatsApp"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Mobile Controls: Theme Toggle + Hamburger Button */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                className="sm:hidden p-2 rounded-xl text-brand-text hover:text-brand-primary bg-brand-bg hover:bg-brand-secondary/15 border border-brand-border/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              >
                {isDark ? (
                  <Sun className="w-5 h-5 text-brand-accent" />
                ) : (
                  <Moon className="w-5 h-5 text-brand-primary" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-brand-text hover:text-brand-primary hover:bg-brand-bg border border-brand-border/60 transition-colors"
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="fixed inset-y-0 right-0 max-w-xs w-full bg-brand-surface shadow-2xl flex flex-col p-6 overflow-y-auto">
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-4 border-b border-brand-border">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-brand-primary-solid flex items-center justify-center text-brand-accent">
                  <Leaf className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm text-brand-primary">{BUSINESS_CONFIG.companyName}</h3>
                  <p className="text-[10px] text-brand-secondary font-semibold">Wholesale Fresh Supply</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 rounded-lg text-brand-text hover:bg-brand-bg"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Links */}
            <div className="py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-semibold text-brand-text hover:text-brand-primary hover:bg-brand-bg transition-colors"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-brand-text-light" />
                </a>
              ))}
            </div>

            {/* Drawer Fast Actions */}
            <div className="mt-auto pt-4 border-t border-brand-border flex flex-col gap-3">
              {!isInstalled && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    triggerInstall();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-brand-accent/25 hover:bg-brand-accent/40 text-brand-text border border-brand-accent/50 font-bold text-sm transition-colors"
                >
                  <Download className="w-4 h-4 text-brand-primary" />
                  <span>Install App</span>
                </button>
              )}

              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#25D366] text-white font-bold text-sm shadow-soft"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={telUrl}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-primary-solid text-white font-bold text-sm shadow-soft"
              >
                <Phone className="w-4 h-4" />
                <span>Call {BUSINESS_CONFIG.phone.display}</span>
              </a>

              <div className="text-center text-xs text-brand-text-muted pt-2">
                Chennai &amp; Bengaluru Daily Supply
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PWA Install Instructions Modal for Unsupported / iOS Browsers */}
      <InstallAppModal
        isOpen={showInstructionsModal}
        platform={platform}
        onClose={() => setShowInstructionsModal(false)}
      />
    </>
  );
};
