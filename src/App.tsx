import { useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { EnquirySection } from './components/EnquirySection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { MenuSection } from './components/MenuSection';
import { MobileActionBar } from './components/MobileActionBar';
import { SignatureDishesSection } from './components/SignatureDishesSection';
import { WhyVisitSection } from './components/WhyVisitSection';
import type { SignatureDish } from './data/restaurantData';

export default function App() {
  const [prefilledDishName, setPrefilledDishName] = useState<string | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  const handleEnquireDish = (dish: SignatureDish) => {
    setPrefilledDishName(dish.name);
    scrollToContact();
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F6F0E5] text-[#292820]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-[#344B35] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Header onOrderEnquireClick={scrollToContact} />

      <main id="main-content">
        <HeroSection onContactClick={scrollToContact} />
        <AboutSection />
        <SignatureDishesSection onEnquireDish={handleEnquireDish} />
        <MenuSection />
        <GallerySection />
        <WhyVisitSection />
        <EnquirySection
          prefilledDishName={prefilledDishName}
          onClearPrefill={() => setPrefilledDishName(null)}
          nameInputRef={nameInputRef}
        />
        <LocationSection />
      </main>

      <Footer />
      <MobileActionBar onEnquireClick={scrollToContact} />
    </div>
  );
}
