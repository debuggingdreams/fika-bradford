import React, { useState, useEffect } from 'react';
import { Menu, X, MapPin, Instagram, ExternalLink } from 'lucide-react';
import { FIKA_STORE_INFO } from '../data/fikaData';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isOpenNow, setIsOpenNow] = useState<boolean>(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    const now = new Date();
    const hour = now.getHours();
    setIsOpenNow(hour >= 8 && hour < 19);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Story', href: '#philosophy' },
    { name: 'Menu', href: '#menu' },
    { name: 'Loyalty', href: '#loyalty' },
    { name: 'Craft', href: '#craft' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F4F1EA]/98 backdrop-blur-md shadow-sm py-4 border-b border-[#1C1B19]/10'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-6 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="group flex items-center gap-4">
          <div className="flex flex-col">
            <div className="flex items-center gap-2.5">
              <span className={`text-2xl sm:text-3xl font-serif font-bold tracking-[0.25em] transition-colors ${
                isScrolled ? 'text-[#1C1B19]' : 'text-white'
              }`}>
                FIKA
              </span>
              <span className="font-serif italic text-lg font-normal text-[#C5A059]">فيكا</span>
            </div>
            <span className={`text-[9px] uppercase tracking-[0.4em] font-sans -mt-0.5 font-bold ${
              isScrolled ? 'text-[#4A4843]' : 'text-white/70'
            }`}>
              BRADFORD
            </span>
          </div>
          
          {/* Status Badge */}
          <div className={`hidden sm:flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase border ml-2 ${
            isScrolled
              ? 'bg-[#FAF8F5] text-[#1C1B19] border-[#1C1B19]/20'
              : 'bg-black/50 text-white border-white/30'
          }`}>
            <span className={`w-2 h-2 rounded-full ${isOpenNow ? 'bg-[#6B7A5C]' : 'bg-amber-500'}`} />
            <span>{isOpenNow ? 'Open Now' : 'Opening 8AM'}</span>
          </div>
        </a>

        {/* Desktop Nav Links - Concise & Spacious */}
        <nav className={`hidden md:flex items-center space-x-10 text-xs tracking-[0.25em] uppercase font-bold ${
          isScrolled ? 'text-[#1C1B19]' : 'text-white/90'
        }`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-[#C5A059] transition-colors duration-200 relative py-1.5 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#C5A059] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right CTA Controls */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={FIKA_STORE_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="nav-directions-btn"
            className={`inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase px-5 py-2.5 rounded-full transition-all duration-300 border ${
              isScrolled
                ? 'bg-[#1C1B19] text-[#FAF8F5] border-[#1C1B19] hover:bg-[#C5A059] hover:text-[#1C1B19] hover:border-[#C5A059]'
                : 'bg-white text-[#1C1B19] border-white hover:bg-[#C5A059] hover:border-[#C5A059]'
            }`}
          >
            <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>448 Thornton Rd</span>
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            id="mobile-menu-toggle"
            className={`p-2 rounded-full focus:outline-hidden ${isScrolled ? 'text-[#1C1B19]' : 'text-white'}`}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#F4F1EA] border-b-2 border-[#1C1B19] px-6 py-8 space-y-6 shadow-2xl rounded-b-3xl">
          <div className="flex items-center justify-between pb-4 border-b border-[#1C1B19]/15">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isOpenNow ? 'bg-[#6B7A5C]' : 'bg-amber-600'}`} />
              <span className="text-xs uppercase tracking-[0.2em] text-[#1C1B19] font-bold">
                {isOpenNow ? 'Open Now at 448 Thornton Rd' : 'Opening 8:00 AM Daily'}
              </span>
            </div>
            <span className="text-[10px] bg-[#1C1B19] text-[#FAF8F5] px-3 py-1 rounded-full uppercase tracking-[0.2em] font-bold">
              100% Halal
            </span>
          </div>

          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm uppercase tracking-[0.25em] text-[#1C1B19] font-bold hover:text-[#C5A059] transition-colors py-1 border-b border-[#1C1B19]/5"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-[#1C1B19]/15 flex flex-col gap-3">
            <a
              href={FIKA_STORE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#1C1B19] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] font-bold py-3.5 rounded-full border border-[#1C1B19]"
            >
              <MapPin className="w-4 h-4 text-[#C5A059]" />
              <span>Get Directions to 448 Thornton Rd</span>
            </a>

            <a
              href={FIKA_STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#FAF8F5] text-[#1C1B19] text-xs uppercase tracking-[0.2em] font-bold py-3.5 rounded-full border border-[#1C1B19]"
            >
              <Instagram className="w-4 h-4 text-[#1C1B19]" />
              <span>Follow @fika_bradford</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

