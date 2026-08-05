import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Check, Coffee, Droplets, Flame, ThermometerSnowflake } from 'lucide-react';

export const DrinkCraftingWidget: React.FC = () => {
  const [base, setBase] = useState<'espresso' | 'matcha' | 'chai'>('matcha');
  const [milk, setMilk] = useState<'oat' | 'almond' | 'whole'>('oat');
  const [flavor, setFlavor] = useState<'pistachio' | 'spanish' | 'cardamom' | 'vanilla'>('pistachio');
  const [temp, setTemp] = useState<'iced' | 'hot'>('iced');

  const getDrinkTitle = () => {
    const tempPrefix = temp === 'iced' ? 'Iced ' : 'Warm ';
    const flavorName =
      flavor === 'pistachio'
        ? 'Pistachio'
        : flavor === 'spanish'
        ? 'Spanish'
        : flavor === 'cardamom'
        ? 'Cardamom'
        : 'Vanilla';
    const baseName = base === 'matcha' ? 'Matcha Latte' : base === 'espresso' ? 'Latte' : 'Chai Latte';
    return `${tempPrefix}${flavorName} ${baseName}`;
  };

  const getPrice = () => {
    let basePrice = 4.0;
    if (base === 'matcha') basePrice += 0.4;
    if (flavor === 'pistachio') basePrice += 0.5;
    if (flavor === 'spanish') basePrice += 0.4;
    return `£${basePrice.toFixed(2)}`;
  };

  return (
    <section id="craft" className="py-24 bg-[#F8F6F1] border-y border-[#1A1A1A]/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F5F0] text-[#1A1A1A] text-xs uppercase tracking-[0.2em] font-medium border border-[#D9D7D2]">
            <Sparkles className="w-3.5 h-3.5 text-[#1A1A1A]" />
            <span>Custom Beverage Studio</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-[#1A1A1A] tracking-tight">
            Craft Your <span className="italic font-normal">FIKA Drink</span>
          </h2>
          <p className="text-sm sm:text-base text-[#4A4A4A] font-light">
            Personalize your coffee or ceremonial matcha layer by layer. We will prepare it fresh to your exact preference at 448 Thornton Road.
          </p>
        </div>

        {/* Builder Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Controls Form (Left) */}
          <div className="lg:col-span-7 bg-[#FDFCFB] p-6 sm:p-10 rounded-2xl border border-[#D9D7D2] shadow-xs space-y-8">
            
            {/* 1. Base Selection */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-[0.2em] text-[#1A1A1A] block">
                1. Select Beverage Base
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'matcha', name: 'Uji Matcha', note: 'Ceremonial Grade' },
                  { id: 'espresso', name: 'Speciality Espresso', note: 'Double Shot' },
                  { id: 'chai', name: 'Spiced Chai', note: 'Organic Spices' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setBase(item.id as any)}
                    id={`craft-base-${item.id}`}
                    className={`p-3.5 rounded-xl border text-left transition-all ${
                      base === item.id
                        ? 'border-[#1A1A1A] bg-[#1A1A1A] text-[#FDFCFB]'
                        : 'border-[#D9D7D2] bg-[#FDFCFB] text-[#1A1A1A] hover:border-[#1A1A1A]'
                    }`}
                  >
                    <p className="text-xs font-bold font-serif italic">{item.name}</p>
                    <p className={`text-[10px] ${base === item.id ? 'text-[#D9D7D2]' : 'text-[#A6A39E]'}`}>
                      {item.note}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Flavor Infusion */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-[0.2em] text-[#1A1A1A] block">
                2. Flavor Infusion
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: 'pistachio', label: 'Mediterranean Pistachio' },
                  { id: 'spanish', label: 'Sweet Spanish Milk' },
                  { id: 'cardamom', label: 'Cracked Cardamom' },
                  { id: 'vanilla', label: 'Madagascar Vanilla' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setFlavor(item.id as any)}
                    id={`craft-flavor-${item.id}`}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-medium transition-all ${
                      flavor === item.id
                        ? 'bg-[#1A1A1A] border-[#1A1A1A] text-[#FDFCFB]'
                        : 'bg-[#FDFCFB] border-[#D9D7D2] text-[#4A4A4A] hover:border-[#1A1A1A]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Milk Choice */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-[0.2em] text-[#1A1A1A] block">
                3. Milk Preference (Complimentary)
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'oat', name: 'Minor Figures Oat Milk' },
                  { id: 'almond', name: 'Almond Milk' },
                  { id: 'whole', name: 'Organic Whole Milk' },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMilk(m.id as any)}
                    id={`craft-milk-${m.id}`}
                    className={`p-3 rounded-xl border text-xs font-medium transition-all ${
                      milk === m.id
                        ? 'bg-[#F7F5F0] border-[#1A1A1A] text-[#1A1A1A] font-bold'
                        : 'bg-[#FDFCFB] border-[#D9D7D2] text-[#4A4A4A] hover:border-[#1A1A1A]'
                    }`}
                  >
                    {m.name}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Temperature */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-[0.2em] text-[#1A1A1A] block">
                4. Temperature & Style
              </label>
              <div className="flex gap-4">
                <button
                  onClick={() => setTemp('iced')}
                  id="craft-temp-iced"
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border text-xs font-bold uppercase tracking-[0.15em] transition-all ${
                    temp === 'iced'
                      ? 'bg-[#1A1A1A] border-[#1A1A1A] text-[#FDFCFB]'
                      : 'bg-[#FDFCFB] border-[#D9D7D2] text-[#4A4A4A]'
                  }`}
                >
                  <ThermometerSnowflake className="w-4 h-4 text-sky-400" />
                  <span>Iced over Crystal Cubes</span>
                </button>

                <button
                  onClick={() => setTemp('hot')}
                  id="craft-temp-hot"
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border text-xs font-bold uppercase tracking-[0.15em] transition-all ${
                    temp === 'hot'
                      ? 'bg-[#1A1A1A] border-[#1A1A1A] text-[#FDFCFB]'
                      : 'bg-[#FDFCFB] border-[#D9D7D2] text-[#4A4A4A]'
                  }`}
                >
                  <Flame className="w-4 h-4 text-amber-500" />
                  <span>Steamed Microfoam Hot</span>
                </button>
              </div>
            </div>

          </div>

          {/* Drink Layer Preview (Right Visual Card) */}
          <div className="lg:col-span-5 bg-[#1A1A1A] text-[#FDFCFB] p-8 sm:p-10 rounded-3xl border border-[#333333] shadow-2xl text-center space-y-6 relative overflow-hidden">
            
            {/* Top Badge */}
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059] font-bold block">
              Live Custom Preview
            </span>

            <h3 className="font-serif text-2xl font-bold text-white italic">
              {getDrinkTitle()}
            </h3>

            {/* REALISTIC GLASS / CUP GRAPHIC WITH ANIMATION */}
            <div className="relative w-48 h-64 mx-auto my-6 flex items-center justify-center">
              
              {/* Hot Steam Animation Wisps (If Hot) */}
              {temp === 'hot' && (
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex gap-3 pointer-events-none z-20">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-1.5 h-8 bg-white/40 rounded-full blur-[2px]"
                      animate={{
                        y: [-5, -25],
                        opacity: [0, 0.7, 0],
                        scaleX: [1, 1.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.4,
                        ease: 'easeOut',
                      }}
                    />
                  ))}
                </div>
              )}

              {/* Ceramic Mug Handle (If Hot) */}
              {temp === 'hot' && (
                <div className="absolute top-12 -right-4 w-7 h-24 border-4 border-white/25 rounded-r-2xl pointer-events-none" />
              )}

              {/* Glass / Mug Body Silhouette */}
              <div
                className={`relative w-44 h-60 border-2 border-white/30 p-1.5 overflow-hidden flex flex-col justify-end shadow-2xl transition-all duration-500 ${
                  temp === 'iced'
                    ? 'rounded-b-[2.5rem] rounded-t-md bg-gradient-to-b from-white/15 via-white/5 to-white/10'
                    : 'rounded-b-[3rem] rounded-t-xl bg-[#2A2825]'
                }`}
              >
                {/* Glass Rim Top Highlight */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-white/40 rounded-t-md z-30" />
                
                {/* Glass Side Light Reflection Shine */}
                <div className="absolute top-2 left-2 bottom-6 w-2 bg-white/20 rounded-full blur-[1px] z-30 pointer-events-none" />

                {/* Animated Ice Cubes (If Iced) */}
                {temp === 'iced' && (
                  <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
                    <motion.div
                      className="absolute top-10 left-4 w-7 h-7 bg-white/30 border border-white/50 rounded-md backdrop-blur-xs shadow-inner"
                      animate={{ y: [0, 6, 0], rotate: [0, 8, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <motion.div
                      className="absolute top-20 right-6 w-8 h-8 bg-white/35 border border-white/50 rounded-md backdrop-blur-xs shadow-inner"
                      animate={{ y: [0, -8, 0], rotate: [0, -12, 0] }}
                      transition={{ duration: 3.5, repeat: Infinity, delay: 0.5, ease: 'easeInOut' }}
                    />
                    <motion.div
                      className="absolute top-36 left-10 w-6 h-6 bg-white/25 border border-white/40 rounded-md backdrop-blur-xs shadow-inner"
                      animate={{ y: [0, 5, 0], rotate: [0, 15, 0] }}
                      transition={{ duration: 2.8, repeat: Infinity, delay: 1, ease: 'easeInOut' }}
                    />
                  </div>
                )}

                {/* Animated Liquid Layers Container */}
                <div className={`w-full flex flex-col justify-end overflow-hidden ${
                  temp === 'iced' ? 'rounded-b-[2.2rem]' : 'rounded-b-[2.8rem]'
                }`}>
                  
                  {/* Top Foam Layer */}
                  <motion.div
                    layout
                    initial={{ height: 0 }}
                    animate={{ height: '38px' }}
                    transition={{ duration: 0.4 }}
                    className={`w-full flex items-center justify-center text-[9px] font-bold tracking-wider uppercase text-white shadow-sm z-10 ${
                      flavor === 'pistachio'
                        ? 'bg-[#8A9B6E]'
                        : flavor === 'spanish'
                        ? 'bg-[#F2E3C6] text-black'
                        : 'bg-[#3A3835]'
                    }`}
                  >
                    <span>{flavor} foam</span>
                  </motion.div>

                  {/* Middle Milk Layer */}
                  <motion.div
                    layout
                    initial={{ height: 0 }}
                    animate={{ height: '110px' }}
                    transition={{ duration: 0.5 }}
                    className="w-full bg-[#FDFCFB] text-[#1A1A1A] flex items-center justify-center text-[10px] font-bold uppercase tracking-wider my-0.5 shadow-inner"
                  >
                    <span>{milk} milk</span>
                  </motion.div>

                  {/* Bottom Base Layer */}
                  <motion.div
                    layout
                    initial={{ height: 0 }}
                    animate={{ height: '64px' }}
                    transition={{ duration: 0.6 }}
                    className={`w-full flex items-center justify-center text-[10px] font-bold uppercase tracking-wider text-white shadow-md ${
                      base === 'matcha'
                        ? 'bg-emerald-800'
                        : base === 'espresso'
                        ? 'bg-[#2B231D]'
                        : 'bg-[#5C3D28]'
                    }`}
                  >
                    <span>{base}</span>
                  </motion.div>

                </div>

              </div>

            </div>

            {/* Price & Summary */}
            <div className="pt-4 border-t border-[#333333] flex items-center justify-between">
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A6A39E]">Est. Price</p>
                <p className="font-serif text-3xl font-bold text-[#FDFCFB]">{getPrice()}</p>
              </div>

              <a
                href="#location"
                className="bg-[#C5A059] text-[#1A1A1A] px-6 py-3 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-white transition-colors"
              >
                Order at Bar
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
