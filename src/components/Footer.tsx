import React from 'react';
import { Instagram, MapPin, ArrowUp, ShieldCheck, Heart } from 'lucide-react';
import { FIKA_STORE_INFO, OPENING_HOURS } from '../data/fikaData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1A1A1A] text-[#FDFCFB] pt-20 pb-12 border-t border-[#333333] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#333333]">
          
          {/* Brand & Ethos (Col 1-5) */}
          <div className="md:col-span-5 space-y-6">
            <div className="space-y-1">
              <span className="text-3xl font-serif font-semibold tracking-[0.15em] text-white">
                FIKA
              </span>
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#A6A39E] font-sans">
                BRADFORD
              </p>
            </div>

            <p className="text-sm text-[#A6A39E] max-w-sm font-sans leading-relaxed font-light">
              Bringing the Swedish ritual of pause to Bradford. Speciality coffee, hand-whisked Uji matcha, and fresh artisan baked goods baked daily at 448 Thornton Road.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="px-3.5 py-1.5 rounded-full bg-[#2B2B2B] text-[#D9D7D2] text-xs font-medium border border-[#333333]">
                ✓ 100% Halal Certified
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#2B2B2B] text-[#D9D7D2] text-xs font-medium border border-[#333333]">
                ★ 5 Star Hygiene
              </span>
            </div>
          </div>

          {/* Location & Contact (Col 6-8) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#A6A39E] font-bold">
              Visit Us
            </h4>
            
            <div className="space-y-2 text-xs text-[#D9D7D2]">
              <p className="font-bold text-white italic">FIKA Bradford</p>
              <p>448 Thornton Road</p>
              <p>Bradford, BD8 9BS</p>
              <p>West Yorkshire, United Kingdom</p>
            </div>

            <div className="pt-2">
              <a
                href={FIKA_STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#D9D7D2] hover:text-[#C5A059] transition-colors"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>

          {/* Social & Hours (Col 9-12) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#A6A39E] font-bold">
              Connect & Hours
            </h4>

            <div className="space-y-1 text-xs text-[#A6A39E]">
              <p className="text-white font-medium">Mon – Sat: 8:00 AM – 8:00 PM</p>
              <p className="text-white font-medium">Sunday: 9:00 AM – 6:00 PM</p>
            </div>

            {/* Expanded Social Icons */}
            <div className="pt-4 flex items-center gap-2.5">
              <a
                href={FIKA_STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-[#2B2B2B] text-white hover:bg-[#C5A059] hover:text-[#1A1A1A] transition-colors"
                title="Follow on Instagram @fika_bradford"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href="https://www.tiktok.com/@fika_bradford"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2.5 rounded-full bg-[#2B2B2B] text-white text-xs font-bold hover:bg-[#C5A059] hover:text-[#1A1A1A] transition-colors"
                title="Follow on TikTok @fika_bradford"
              >
                TikTok
              </a>

              <a
                href="https://www.facebook.com/fika.bradford"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2.5 rounded-full bg-[#2B2B2B] text-white text-xs font-bold hover:bg-[#C5A059] hover:text-[#1A1A1A] transition-colors"
                title="Facebook Community"
              >
                FB
              </a>

              <a
                href={FIKA_STORE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-[#2B2B2B] text-white hover:bg-[#C5A059] hover:text-[#1A1A1A] transition-colors"
                title="Google Maps Reviews"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Rights & Back To Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#888888] gap-4">
          <p>© {new Date().getFullYear()} FIKA Coffeehouse Ltd (Bradford BD8 9BS). All rights reserved.</p>

          <button
            onClick={scrollToTop}
            id="footer-scroll-top-btn"
            className="inline-flex items-center gap-2 text-[#A6A39E] hover:text-white transition-colors py-1"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
