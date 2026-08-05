import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InstagramReelSection } from './components/InstagramReelSection';
import { FikaPhilosophy } from './components/FikaPhilosophy';
import { MenuSection } from './components/MenuSection';
import { CoffeeOriginsSection } from './components/CoffeeOriginsSection';
import { DrinkCraftingWidget } from './components/DrinkCraftingWidget';
import { BrewingExperienceSection } from './components/BrewingExperienceSection';
import { CareersSection } from './components/CareersSection';
import { GiftCardSection } from './components/GiftCardSection';
import { LoyaltyCardSection } from './components/LoyaltyCardSection';
import { LocationSection } from './components/LocationSection';
import { InstagramFeed } from './components/InstagramFeed';
import { Footer } from './components/Footer';
import { FloatingCoffeeBeans } from './components/FloatingCoffeeBeans';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] font-sans antialiased selection:bg-[#1A1A1A] selection:text-[#FDFCFB] relative">
      
      {/* Subtle Floating Coffee Beans Background Layer */}
      <FloatingCoffeeBeans />

      {/* Sticky Header Navigation */}
      <Navbar />

      {/* Main Landing Page Content */}
      <main className="relative z-10">
        {/* 1. Hero Banner with Main Video Background */}
        <HeroSection />

        {/* 2. Swedish Fika Story & Philosophy */}
        <FikaPhilosophy />

        {/* 3. Interactive Menu & Authentic Cafe Offerings */}
        <MenuSection />

        {/* 4. Custom Drink Crafting Studio */}
        <DrinkCraftingWidget />

        {/* 5. Featured Video Atmosphere */}
        <InstagramReelSection />

        {/* 6. Single Origin Bean Origins */}
        <CoffeeOriginsSection />

        {/* 7. Brewing Ratio Guide */}
        <BrewingExperienceSection />

        {/* 8. Gift Vouchers */}
        <GiftCardSection />

        {/* 9. Digital Stampet Loyalty Pass */}
        <LoyaltyCardSection />

        {/* 10. Join The Team */}
        <CareersSection />

        {/* 10. Location, Hours & Directions (448 Thornton Rd, Bradford) */}
        <LocationSection />

        {/* 11. Social Hub */}
        <InstagramFeed />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}


