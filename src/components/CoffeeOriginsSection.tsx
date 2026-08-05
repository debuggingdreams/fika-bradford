import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, MapPin, Sparkles, Compass, Award, Droplets } from 'lucide-react';
import { COFFEE_ORIGINS } from '../data/fikaData';
import { CoffeeOrigin } from '../types';

export const CoffeeOriginsSection: React.FC = () => {
  const [selectedOrigin, setSelectedOrigin] = useState<CoffeeOrigin>(COFFEE_ORIGINS[0]);

  return (
    <section id="origins" className="py-24 bg-[#F8F6F1] border-b border-[#1A1A1A]/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#1A1A1A]/10 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none bg-[#F7F5F0] text-[#1A1A1A] text-xs uppercase tracking-[0.2em] font-medium border border-[#D9D7D2]">
              <Globe className="w-3.5 h-3.5 text-[#1A1A1A]" />
              <span>Ethical Direct Trade & Single Origin</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-serif font-bold text-[#1A1A1A] tracking-tight">
              Coffee <span className="italic font-normal">Origins</span>
            </h2>
            <p className="text-sm sm:text-base text-[#4A4A4A] font-light max-w-xl">
              We source directly from smallholder washing stations and multi-generational farms committed to high-altitude terroir and eco-friendly processing.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-[0.2em] text-[#A6A39E] font-medium">Select Region:</span>
          </div>
        </div>

        {/* Region Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 mb-12">
          {COFFEE_ORIGINS.map((origin) => (
            <button
              key={origin.id}
              onClick={() => setSelectedOrigin(origin)}
              id={`origin-btn-${origin.id}`}
              className={`px-6 py-3 rounded-none text-xs font-medium uppercase tracking-[0.2em] transition-all duration-300 ${
                selectedOrigin.id === origin.id
                  ? 'bg-[#1A1A1A] text-[#FDFCFB]'
                  : 'bg-[#F7F5F0] text-[#4A4A4A] hover:bg-[#EBE8E0] border border-[#D9D7D2]'
              }`}
            >
              {origin.country} — {origin.region.split(',')[0]}
            </button>
          ))}
        </div>

        {/* Main Content Grid: Interactive World Map & Origin Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Interactive World Map / Terroir Graphic (Left 6 cols) */}
          <div className="lg:col-span-6 bg-[#1A1A1A] rounded-none p-8 border border-[#333333] shadow-xl relative min-h-[380px] flex flex-col justify-between overflow-hidden">
            
            {/* Background Map Graphic Overlay */}
            <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#D9D7D2_1px,transparent_1px)] [background-size:20px_20px]" />

            <div className="flex items-center justify-between text-xs text-[#A6A39E] uppercase tracking-[0.2em] relative z-10 border-b border-white/10 pb-4">
              <span className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#D9D7D2]" />
                Interactive Terroir Map
              </span>
              <span>{selectedOrigin.country}</span>
            </div>

            {/* Map Canvas Pin Spots */}
            <div className="relative w-full h-64 my-6 flex items-center justify-center">
              <div className="w-full h-full border border-white/10 rounded-none relative bg-[#222222]/50 p-6 flex flex-col justify-center items-center text-center">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#A6A39E] mb-2">High Altitude Terroir</span>
                <h3 className="font-serif text-3xl font-bold text-[#FDFCFB] italic mb-1">{selectedOrigin.farm}</h3>
                <p className="text-xs text-[#D9D7D2] font-mono">{selectedOrigin.altitude}</p>

                {/* Animated Pulsing Pin */}
                <div className="mt-6 flex items-center gap-2 bg-[#2B2B2B] px-4 py-2 rounded-none border border-white/10">
                  <span className="w-2 h-2 rounded-none bg-emerald-400 animate-ping" />
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#FDFCFB] font-bold">
                    Active Direct Trade Lot
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Stats Bar */}
            <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center relative z-10">
              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#A6A39E]">Altitude</p>
                <p className="text-xs font-mono font-bold text-[#FDFCFB] mt-0.5">{selectedOrigin.altitude.split(' ')[0]}</p>
              </div>
              <div className="border-x border-white/10">
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#A6A39E]">Process</p>
                <p className="text-xs font-mono font-bold text-[#FDFCFB] mt-0.5">{selectedOrigin.process.split(' ')[0]}</p>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#A6A39E]">Variety</p>
                <p className="text-xs font-mono font-bold text-[#FDFCFB] mt-0.5">{selectedOrigin.variety.split(' ')[0]}</p>
              </div>
            </div>
          </div>

          {/* Detailed Editorial Story Card (Right 6 cols) */}
          <div className="lg:col-span-6 bg-[#FDFCFB] p-8 sm:p-10 rounded-none border border-[#D9D7D2] shadow-xs space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedOrigin.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#A6A39E] mb-1">
                    <MapPin className="w-3.5 h-3.5 text-[#1A1A1A]" />
                    <span>{selectedOrigin.region}, {selectedOrigin.country}</span>
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A1A1A] italic">
                    {selectedOrigin.farm}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-[#4A4A4A] font-light leading-relaxed">
                  {selectedOrigin.description}
                </p>

                {/* Cup Profile Notes Tags */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1A1A1A] block">
                    Sensory Cup Profile
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedOrigin.notes.map((note, idx) => (
                      <span
                        key={idx}
                        className="px-3.5 py-1.5 rounded-none bg-[#F7F5F0] text-[#1A1A1A] text-xs font-medium uppercase tracking-[0.15em] border border-[#D9D7D2] flex items-center gap-1.5"
                      >
                        <Sparkles className="w-3 h-3 text-[#1A1A1A]" />
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Processing & Roast level info */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#1A1A1A]/10 text-xs">
                  <div className="p-4 rounded-none bg-[#F8F6F1] border border-[#D9D7D2]">
                    <div className="flex items-center gap-1.5 text-[#A6A39E] text-[10px] font-bold uppercase tracking-[0.15em] mb-1">
                      <Droplets className="w-3.5 h-3.5 text-[#1A1A1A]" />
                      Processing
                    </div>
                    <p className="font-medium text-[#1A1A1A]">{selectedOrigin.process}</p>
                  </div>

                  <div className="p-4 rounded-none bg-[#F8F6F1] border border-[#D9D7D2]">
                    <div className="flex items-center gap-1.5 text-[#A6A39E] text-[10px] font-bold uppercase tracking-[0.15em] mb-1">
                      <Award className="w-3.5 h-3.5 text-[#1A1A1A]" />
                      Roast Standard
                    </div>
                    <p className="font-medium text-[#1A1A1A]">{selectedOrigin.roastLevel}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};
