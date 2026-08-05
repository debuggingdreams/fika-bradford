import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Sparkles, Plus, Check, X, Coffee, AlertCircle, LayoutGrid, FileText } from 'lucide-react';
import { MENU_ITEMS } from '../data/fikaData';
import { MenuItem } from '../types';

export const MenuSection: React.FC = () => {
  const [viewMode, setViewMode] = useState<'board' | 'grid'>('board');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [tray, setTray] = useState<MenuItem[]>([]);
  const [selectedItemModal, setSelectedItemModal] = useState<MenuItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'coffee', label: '☕ Speciality Coffee' },
    { id: 'matcha', label: '🍵 Ceremonial Matcha' },
    { id: 'bakes', label: '🥐 Fresh Bakes' },
    { id: 'drinks', label: '🫖 Wellness & Drinks' },
  ];

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.tags && item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));
    return matchesCategory && matchesSearch;
  });

  const toggleTrayItem = (item: MenuItem) => {
    if (tray.some((i) => i.id === item.id)) {
      setTray(tray.filter((i) => i.id !== item.id));
    } else {
      setTray([...tray, item]);
    }
  };

  const calculateTotal = () => {
    return tray
      .reduce((acc, curr) => {
        const numeric = parseFloat(curr.price.replace('£', ''));
        return acc + (isNaN(numeric) ? 0 : numeric);
      }, 0)
      .toFixed(2);
  };

  // Grouped Menu Items for the Authentic Physical Board View
  const hotCoffees = MENU_ITEMS.filter(i => i.category === 'coffee' && !i.name.toLowerCase().includes('iced'));
  const icedCoffees = MENU_ITEMS.filter(i => i.category === 'coffee' && i.name.toLowerCase().includes('iced'));
  const matchasAndDrinks = MENU_ITEMS.filter(i => i.category === 'matcha' || i.category === 'drinks');
  const bakesAndDesserts = MENU_ITEMS.filter(i => i.category === 'bakes');

  return (
    <section id="menu" className="py-20 bg-[#F4F1EA] relative border-b border-[#1C1B19]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-[#1C1B19]/15 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-none bg-[#FAF8F5] text-[#1C1B19] text-xs uppercase tracking-[0.2em] font-medium border border-[#1C1B19]/20 shadow-2xs">
              <span className="text-[#C5A059] font-serif font-bold italic">FIKA • فيكا</span>
              <span className="text-[#1C1B19]/20">|</span>
              <Coffee className="w-3.5 h-3.5 text-[#1C1B19]" />
              <span>100% Halal Certified</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-serif font-bold text-[#1C1B19] tracking-tight">
              Our <span className="italic font-normal text-[#1C1B19]">Menu Board</span>
            </h2>
            <p className="text-sm sm:text-base text-[#4A4843] font-light max-w-xl">
              Freshly ground single-origin coffee, hand-whisked Uji matcha, and sourdough pastries baked every morning at 448 Thornton Road.
            </p>
          </div>

          {/* Controls: Search & View Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            {/* View Mode Toggle Switch */}
            <div className="bg-[#FAF8F5] p-1 rounded-none border border-[#1C1B19]/20 flex items-center gap-1 shadow-2xs">
              <button
                onClick={() => setViewMode('board')}
                id="menu-view-board-btn"
                className={`px-3.5 py-1.5 rounded-none text-xs font-bold uppercase tracking-[0.15em] transition-all flex items-center gap-1.5 ${
                  viewMode === 'board'
                    ? 'bg-[#1C1B19] text-[#FAF8F5]'
                    : 'text-[#4A4843] hover:text-[#1C1B19]'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Café Board</span>
              </button>

              <button
                onClick={() => setViewMode('grid')}
                id="menu-view-grid-btn"
                className={`px-3.5 py-1.5 rounded-none text-xs font-bold uppercase tracking-[0.15em] transition-all flex items-center gap-1.5 ${
                  viewMode === 'grid'
                    ? 'bg-[#1C1B19] text-[#FAF8F5]'
                    : 'text-[#4A4843] hover:text-[#1C1B19]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Sensory Grid</span>
              </button>
            </div>

            {/* Search Input */}
            <div className="relative min-w-[220px]">
              <Search className="w-3.5 h-3.5 text-[#A6A29A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search coffee, matcha..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                id="menu-search-input"
                className="w-full bg-[#FAF8F5] text-[#1C1B19] text-xs font-medium pl-9 pr-4 py-2.5 rounded-none border border-[#1C1B19]/20 focus:outline-hidden focus:border-[#1C1B19] transition-all placeholder-[#A6A29A]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#A6A29A] hover:text-[#1C1C1A]"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* VIEW MODE 1: AUTHENTIC PHYSICAL CAFÉ MENU CARD BOARD */}
        {viewMode === 'board' && !searchQuery && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-[#FAF8F5] rounded-none p-6 sm:p-12 border border-[#1C1B19]/20 shadow-xl relative overflow-hidden"
          >
            {/* Header Stamp on Paper */}
            <div className="text-center pb-10 border-b border-[#1C1B19]/10 space-y-2">
              <div className="inline-block border-t-2 border-b-2 border-[#1C1B19] px-6 py-1">
                <span className="font-serif text-3xl sm:text-4xl font-bold tracking-widest text-[#1C1B19]">
                  FIKA <span className="font-normal font-serif text-2xl text-[#C5A059] ml-2">فيكا</span>
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-[0.3em] font-mono text-[#4A4843]">
                448 THORNTON ROAD • BRADFORD BD8 9BS
              </p>
            </div>

            {/* Dual Column Physical Menu Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-10">
              
              {/* Left Board Column: Hot Coffee & Iced Coffee */}
              <div className="space-y-10">
                {/* Hot Coffee */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[#1C1B19]/15 pb-2">
                    <h3 className="font-serif text-xl font-bold text-[#1C1B19] uppercase tracking-wider italic flex items-center gap-2">
                      <span className="w-2 h-2 rounded-none bg-[#1C1B19]" />
                      hot coffee
                    </h3>
                    <span className="text-[10px] font-mono uppercase text-[#A6A29A]">single origin</span>
                  </div>
                  <div className="space-y-3">
                    {hotCoffees.map((item) => {
                      const inTray = tray.some((i) => i.id === item.id);
                      return (
                        <div
                          key={item.id}
                          onClick={() => toggleTrayItem(item)}
                          className="group flex items-baseline justify-between cursor-pointer hover:bg-[#F4F1EA] p-2 rounded-none transition-colors border-b border-dashed border-[#1C1B19]/10"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-serif text-base font-bold text-[#1C1B19] group-hover:text-[#6B7A5C] transition-colors">
                                {item.name}
                              </span>
                              {item.popular && (
                                <span className="px-1.5 py-0.5 rounded-none bg-[#6B7A5C] text-[#FAF8F5] text-[8px] font-bold uppercase">
                                  Fav
                                </span>
                              )}
                              {inTray && <Check className="w-3.5 h-3.5 text-[#6B7A5C]" />}
                            </div>
                            <p className="text-[11px] text-[#4A4843] font-light max-w-xs">{item.description}</p>
                          </div>
                          <span className="font-serif text-base font-bold text-[#1C1B19] shrink-0 font-mono ml-4">
                            {item.price}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Iced Coffee */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[#1C1B19]/15 pb-2">
                    <h3 className="font-serif text-xl font-bold text-[#1C1B19] uppercase tracking-wider italic flex items-center gap-2">
                      <span className="w-2 h-2 rounded-none bg-[#6B7A5C]" />
                      iced coffee & cold drinks
                    </h3>
                    <span className="text-[10px] font-mono uppercase text-[#A6A29A]">slow steeped</span>
                  </div>
                  <div className="space-y-3">
                    {icedCoffees.map((item) => {
                      const inTray = tray.some((i) => i.id === item.id);
                      return (
                        <div
                          key={item.id}
                          onClick={() => toggleTrayItem(item)}
                          className="group flex items-baseline justify-between cursor-pointer hover:bg-[#F4F1EA] p-2 rounded-none transition-colors border-b border-dashed border-[#1C1B19]/10"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-serif text-base font-bold text-[#1C1B19] group-hover:text-[#6B7A5C] transition-colors">
                                {item.name}
                              </span>
                              {inTray && <Check className="w-3.5 h-3.5 text-[#6B7A5C]" />}
                            </div>
                            <p className="text-[11px] text-[#4A4843] font-light max-w-xs">{item.description}</p>
                          </div>
                          <span className="font-serif text-base font-bold text-[#1C1B19] shrink-0 font-mono ml-4">
                            {item.price}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Board Column: Ceremonial Matcha & Fresh Daily Bakes */}
              <div className="space-y-10">
                {/* Matcha & Teas */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[#1C1B19]/15 pb-2">
                    <h3 className="font-serif text-xl font-bold text-[#1C1B19] uppercase tracking-wider italic flex items-center gap-2">
                      <span className="w-2 h-2 rounded-none bg-[#6B7A5C]" />
                      ceremonial uji matcha
                    </h3>
                    <span className="text-[10px] font-mono uppercase text-[#A6A29A]">kyoto harvest</span>
                  </div>
                  <div className="space-y-3">
                    {matchasAndDrinks.map((item) => {
                      const inTray = tray.some((i) => i.id === item.id);
                      return (
                        <div
                          key={item.id}
                          onClick={() => toggleTrayItem(item)}
                          className="group flex items-baseline justify-between cursor-pointer hover:bg-[#F4F1EA] p-2 rounded-none transition-colors border-b border-dashed border-[#1C1B19]/10"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-serif text-base font-bold text-[#1C1B19] group-hover:text-[#6B7A5C] transition-colors">
                                {item.name}
                              </span>
                              {inTray && <Check className="w-3.5 h-3.5 text-[#6B7A5C]" />}
                            </div>
                            <p className="text-[11px] text-[#4A4843] font-light max-w-xs">{item.description}</p>
                          </div>
                          <span className="font-serif text-base font-bold text-[#1C1B19] shrink-0 font-mono ml-4">
                            {item.price}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Bakery & Desserts */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[#1C1B19]/15 pb-2">
                    <h3 className="font-serif text-xl font-bold text-[#1C1B19] uppercase tracking-wider italic flex items-center gap-2">
                      <span className="w-2 h-2 rounded-none bg-[#C5A059]" />
                      fresh bakes & desserts
                    </h3>
                    <span className="text-[10px] font-mono uppercase text-[#A6A29A]">baked daily</span>
                  </div>
                  <div className="space-y-3">
                    {bakesAndDesserts.map((item) => {
                      const inTray = tray.some((i) => i.id === item.id);
                      return (
                        <div
                          key={item.id}
                          onClick={() => toggleTrayItem(item)}
                          className="group flex items-baseline justify-between cursor-pointer hover:bg-[#F4F1EA] p-2 rounded-none transition-colors border-b border-dashed border-[#1C1B19]/10"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-serif text-base font-bold text-[#1C1B19] group-hover:text-[#6B7A5C] transition-colors">
                                {item.name}
                              </span>
                              {inTray && <Check className="w-3.5 h-3.5 text-[#6B7A5C]" />}
                            </div>
                            <p className="text-[11px] text-[#4A4843] font-light max-w-xs">{item.description}</p>
                          </div>
                          <span className="font-serif text-base font-bold text-[#1C1B19] shrink-0 font-mono ml-4">
                            {item.price}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom Footer Note */}
            <div className="mt-12 pt-6 border-t border-[#1C1B19]/10 text-center flex flex-wrap items-center justify-between text-xs text-[#A6A29A] font-mono">
              <span>* Click any item to select for your Fika Tray</span>
              <span>All Milk Options Available (Oat, Almond, Coconut)</span>
              <span>5★ Food Hygiene Rated</span>
            </div>
          </motion.div>
        )}

        {/* VIEW MODE 2: VISUAL SENSORY GRID WITH CATEGORY TABS & HIGH-RES IMAGERY */}
        {(viewMode === 'grid' || searchQuery) && (
          <div className="space-y-8">
            
            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  id={`menu-cat-${cat.id}`}
                  className={`px-5 py-2 rounded-none text-xs font-bold uppercase tracking-[0.18em] whitespace-nowrap transition-all duration-200 ${
                    activeCategory === cat.id
                      ? 'bg-[#1C1B19] text-[#FAF8F5]'
                      : 'bg-[#FAF8F5] text-[#4A4843] hover:bg-[#EAE6DD] border border-[#1C1B19]/20'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Menu Items Cards Grid */}
            {filteredItems.length === 0 ? (
              <div className="text-center py-16 bg-[#FAF8F5] rounded-none border border-[#1C1B19]/20 space-y-3">
                <AlertCircle className="w-8 h-8 text-[#A6A29A] mx-auto" />
                <p className="text-base font-serif font-bold text-[#1C1B19]">No menu items found</p>
                <p className="text-xs text-[#A6A29A]">Try adjusting your search query or switching categories.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item) => {
                  const inTray = tray.some((i) => i.id === item.id);
                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="bg-[#FAF8F5] p-6 rounded-none border border-[#1C1B19]/20 hover:border-[#1C1B19] transition-all duration-300 shadow-xs flex flex-col justify-between group relative"
                    >
                      <div className="space-y-4">
                        {/* Item Photography */}
                        {item.image && (
                          <div
                            onClick={() => setSelectedItemModal(item)}
                            className="rounded-none overflow-hidden aspect-[16/10] cursor-pointer mb-3 border border-[#1C1B19]/20"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        )}

                        {/* Tags */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          {item.popular && (
                            <span className="px-2.5 py-0.5 rounded-none bg-[#1C1B19] text-[#FAF8F5] text-[9px] font-bold uppercase tracking-[0.2em]">
                              Popular
                            </span>
                          )}
                          {item.tags?.map((t, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-0.5 rounded-none bg-[#F4F1EA] text-[#1C1B19] text-[9px] uppercase tracking-[0.15em] font-medium border border-[#1C1B19]/20"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        {/* Title & Price */}
                        <div className="flex items-start justify-between gap-4">
                          <h3
                            onClick={() => setSelectedItemModal(item)}
                            className="font-serif text-xl font-bold text-[#1C1B19] italic group-hover:text-[#6B7A5C] transition-colors cursor-pointer"
                          >
                            {item.name}
                          </h3>
                          <span className="font-serif text-lg font-bold text-[#1C1C1A] shrink-0 font-mono">
                            {item.price}
                          </span>
                        </div>

                        {/* Description */}
                        <p className="text-xs text-[#4A4843] leading-relaxed line-clamp-3 font-light">
                          {item.description}
                        </p>
                      </div>

                      {/* Bottom Action Bar */}
                      <div className="pt-5 mt-4 border-t border-[#1C1B19]/10 flex items-center justify-between">
                        <button
                          onClick={() => setSelectedItemModal(item)}
                          className="text-[10px] uppercase tracking-[0.2em] text-[#A6A29A] hover:text-[#1C1B19] font-medium"
                        >
                          View Details
                        </button>

                        <button
                          onClick={() => toggleTrayItem(item)}
                          id={`add-tray-${item.id}`}
                          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-none text-xs font-bold uppercase tracking-[0.15em] transition-all ${
                            inTray
                              ? 'bg-[#1C1B19] text-[#FAF8F5]'
                              : 'bg-[#F4F1EA] text-[#1C1B19] border border-[#1C1B19]/20 hover:bg-[#1C1B19] hover:text-[#FAF8F5]'
                          }`}
                        >
                          {inTray ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>In Tray</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add to Tray</span>
                            </>
                          )}
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Floating Fika Tray Bar (If items selected) */}
        <AnimatePresence>
          {tray.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-11/12 max-w-xl bg-[#1C1B19] text-[#FAF8F5] px-6 py-4 rounded-none shadow-2xl border border-white/20 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-none bg-[#6B7A5C] flex items-center justify-center text-white font-bold text-xs">
                  {tray.length}
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider">Your Fika Selection</p>
                  <p className="text-[11px] text-[#A6A29A]">Est. Total: <span className="font-serif text-white font-bold font-mono">£{calculateTotal()}</span></p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="#location"
                  className="bg-[#FAF8F5] text-[#1C1B19] px-4 py-2 rounded-none text-xs font-bold uppercase tracking-wider hover:bg-[#C5A059] transition-colors"
                >
                  Visit & Order
                </a>
                <button
                  onClick={() => setTray([])}
                  className="text-xs text-[#A6A29A] hover:text-white p-1"
                  title="Clear selection"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Item Details Modal */}
        <AnimatePresence>
          {selectedItemModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[#FAF8F5] rounded-none p-6 sm:p-8 max-w-lg w-full border border-[#1C1B19]/20 shadow-2xl relative space-y-6"
              >
                <button
                  onClick={() => setSelectedItemModal(null)}
                  className="absolute top-4 right-4 p-2 rounded-none bg-[#F4F1EA] text-[#1C1B19] hover:bg-[#1C1B19] hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                {selectedItemModal.image && (
                  <div className="rounded-none overflow-hidden aspect-[16/9] border border-[#1C1B19]/20">
                    <img
                      src={selectedItemModal.image}
                      alt={selectedItemModal.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-widest text-[#6B7A5C] font-bold">
                      {selectedItemModal.category}
                    </span>
                    <span className="font-serif text-2xl font-bold text-[#1C1B19] font-mono">
                      {selectedItemModal.price}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl font-bold text-[#1C1B19]">
                    {selectedItemModal.name}
                  </h3>

                  <p className="text-sm text-[#4A4843] leading-relaxed font-light">
                    {selectedItemModal.description}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-none bg-[#F4F1EA] text-xs font-medium text-[#1C1B19] border border-[#1C1B19]/10">
                      ✓ 100% Halal
                    </span>
                    <span className="px-3 py-1 rounded-none bg-[#F4F1EA] text-xs font-medium text-[#1C1B19] border border-[#1C1B19]/10">
                      ✓ Plant Milk Available
                    </span>
                    <span className="px-3 py-1 rounded-none bg-[#F4F1EA] text-xs font-medium text-[#1C1B19] border border-[#1C1B19]/10">
                      ✓ Fresh at 448 Thornton Rd
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#1C1B19]/15 flex items-center gap-3">
                  <button
                    onClick={() => {
                      toggleTrayItem(selectedItemModal);
                      setSelectedItemModal(null);
                    }}
                    className="flex-1 bg-[#1C1B19] text-[#FAF8F5] py-3 rounded-none text-xs font-bold uppercase tracking-widest hover:bg-[#C5A059] hover:text-[#1C1B19] transition-colors text-center"
                  >
                    {tray.some((i) => i.id === selectedItemModal.id)
                      ? 'Remove from Tray'
                      : 'Add to My Tray'}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

