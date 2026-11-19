import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProductsSection } from './components/ProductsSection';
import { ServicesSection } from './components/ServicesSection';
import { DeliverySection } from './components/DeliverySection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { MobileQuickContactBar } from './components/MobileQuickContactBar';

export const App: React.FC = () => {
  const handleScrollToProducts = () => {
    const productsElement = document.querySelector('#products');
    if (productsElement) {
      productsElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg text-brand-text font-sans antialiased">
      {/* Sticky Header Navigation */}
      <Navbar onOpenQuickEnquiry={handleScrollToProducts} />

      {/* Main Page Sections */}
      <main className="flex-1">
        {/* Premium Hero Section */}
        <HeroSection onExploreProducts={handleScrollToProducts} />

        {/* About Us Section */}
        <AboutSection />

        {/* Products Section: Fresh Bananas & Banana Leaves */}
        <ProductsSection />

        {/* Specialized Wholesale Services */}
        <ServicesSection />

        {/* Delivery Locations: Chennai & Bengaluru */}
        <DeliverySection />

        {/* Product Gallery with Interactive Lightbox */}
        <GallerySection />

        {/* Direct Contact & Enquiry Form Section */}
        <ContactSection />
      </main>

      {/* Comprehensive Footer */}
      <Footer />

      {/* Floating 1-Click WhatsApp Shortcut */}
      <FloatingWhatsApp />

      {/* Mobile Sticky Quick Contact Action Bar */}
      <MobileQuickContactBar />
    </div>
  );
};

export default App;
