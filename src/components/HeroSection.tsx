import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, MapPin, Sparkles, Play, Pause, Video, Image as ImageIcon } from 'lucide-react';
import { FIKA_STORE_INFO, heroCoffeeImg, cafeVibeImg, matchaLatteImg, bakeryPastryImg } from '../data/fikaData';

interface Slide {
  id: string;
  type: 'video' | 'image';
  title: string;
  subtitle: string;
  mediaUrl: string;
  poster: string;
}

const HERO_SLIDES: Slide[] = [
  {
    id: 'latte-art',
    type: 'video',
    title: 'CONSIDERED CUPS',
    subtitle: 'Artisan Espresso & Microfoam Mastery',
    mediaUrl: 'https://cdn.coverr.co/videos/coverr-pouring-coffee-into-a-cup-5743/1080p.mp4',
    poster: heroCoffeeImg,
  },
  {
    id: 'pistachio-latte',
    type: 'image',
    title: 'PISTACHIO & OAT',
    subtitle: 'Mediterranean Pistachio Praline & Single-Origin Espresso',
    mediaUrl: heroCoffeeImg,
    poster: heroCoffeeImg,
  },
  {
    id: 'espresso-extraction',
    type: 'video',
    title: 'THE PERFECT EXTRACT',
    subtitle: 'Ethically Sourced Washing Station Beans',
    mediaUrl: 'https://assets.mixkit.co/videos/preview/mixkit-coffee-machine-making-a-coffee-41269-large.mp4',
    poster: cafeVibeImg,
  },
  {
    id: 'uji-matcha',
    type: 'image',
    title: 'CEREMONIAL MATCHA',
    subtitle: 'Shade-Grown First Harvest Uji Green Tea',
    mediaUrl: matchaLatteImg,
    poster: matchaLatteImg,
  },
  {
    id: 'cardamom-bakes',
    type: 'image',
    title: 'DAILY CARDAMOM BAKES',
    subtitle: 'Swedish Kardemummabulle Fresh Daily from 08:00',
    mediaUrl: bakeryPastryImg,
    poster: bakeryPastryImg,
  },
];

export const HeroSection: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  // Auto-advance slideshow every 6 seconds
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const slide = HERO_SLIDES[currentSlideIndex];

  return (
    <section id="hero" className="relative min-h-[92vh] lg:min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#1C1B19]">
      
      {/* Background Main Video for Home Page */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={slide.poster}
          className="w-full h-full object-cover filter brightness-[0.65] contrast-[1.08] scale-105"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-barista-pouring-coffee-into-a-cup-42880-large.mp4" type="video/mp4" />
          <source src={slide.mediaUrl} type="video/mp4" />
          <img src={slide.poster} alt={slide.title} className="w-full h-full object-cover" />
        </video>

        {/* Luxury Vignette & Subtle Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B19] via-[#1C1B19]/40 to-[#1C1B19]/50" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(28,27,25,0.7)_100%)]" />
      </div>

      {/* Top Navbar Offset */}
      <div className="pt-24 sm:pt-28 relative z-10" />

      {/* Main Concise Editorial Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center my-auto py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4 sm:space-y-6 max-w-3xl mx-auto"
        >
          {/* Top Brand Tag Header */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-none bg-black/60 backdrop-blur-md text-[#FAF8F5] text-[10px] sm:text-xs uppercase tracking-[0.25em] font-medium border border-white/20 shadow-sm">
            <span className="text-[#C5A059] font-serif italic text-xs font-bold">FIKA • فيكا</span>
            <span className="text-white/40">|</span>
            <Sparkles className="w-3 h-3 text-[#C5A059]" />
            <span>Specialty Coffeehouse & Bakery • Bradford</span>
          </div>

          {/* Giant Dynamic Title */}
          <div className="space-y-1">
            <h1 className="text-4xl sm:text-7xl lg:text-8xl font-serif font-bold text-white tracking-wider uppercase leading-tight text-shadow-sm">
              {slide.title.split(' ')[0]} <br className="hidden sm:block" />
              <span className="italic font-normal text-[#FAF8F5] font-serif">
                {slide.title.split(' ').slice(1).join(' ') || 'EXPERIENCE'}
              </span>
            </h1>
            <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.3em] text-[#C5A059] pt-1">
              {slide.subtitle}
            </p>
          </div>

          {/* Concise Ethos */}
          <p className="text-xs sm:text-base text-[#E0DDD5] max-w-xl mx-auto font-sans font-light tracking-wide leading-relaxed drop-shadow-xs hidden sm:block">
            A quiet counterpoint to a world that rarely stops. Single-origin coffee and fresh Swedish cardamom bakes crafted for those who notice more.
          </p>

          {/* Location Quick Info Bar */}
          <div className="flex items-center justify-center gap-2 sm:gap-4 text-[10px] sm:text-xs text-[#FAF8F5]/80 uppercase tracking-[0.18em] font-medium pt-1">
            <span className="flex items-center gap-1 text-white">
              <MapPin className="w-3 h-3 text-[#C5A059]" />
              448 Thornton Rd, BD8 9BS
            </span>
            <span className="text-white/30">•</span>
            <span>100% Halal</span>
            <span className="text-white/30">•</span>
            <span>5★ Hygiene</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar: Sharp WANDER IN Button & Slide Show Controls */}
      <div className="pb-8 relative z-20 flex flex-col items-center justify-center gap-4 px-4">
        
        {/* Sleek Sharp-Edged "WANDER IN" Button */}
        <motion.a
          href="#philosophy"
          id="hero-wander-in-btn"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-none bg-[#FAF8F5] hover:bg-[#C5A059] text-[#1C1B19] backdrop-blur-md border border-[#1C1B19] shadow-lg transition-all duration-300"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1C1B19]">
            WANDER IN
          </span>
          <motion.div
            animate={{ y: [0, 3, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-4 h-4 rounded-none bg-[#1C1B19] text-[#FAF8F5] flex items-center justify-center"
          >
            <ChevronDown className="w-2.5 h-2.5 text-[#C5A059]" />
          </motion.div>
        </motion.a>

        {/* Slideshow Thumbnails & Pause/Play Bar */}
        <div className="flex items-center gap-2 p-1.5 rounded-none bg-black/70 backdrop-blur-md border border-white/20 text-[10px] text-[#A6A39E]">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded-none bg-white/10 hover:bg-white/20 text-white transition-colors"
            title={isPlaying ? "Pause Slideshow" : "Play Slideshow"}
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current ml-0.5" />}
          </button>

          <div className="flex items-center gap-1.5 px-1">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => {
                  setCurrentSlideIndex(idx);
                  setIsPlaying(false);
                }}
                id={`hero-slide-dot-${idx}`}
                className={`h-1.5 rounded-none transition-all duration-300 ${
                  currentSlideIndex === idx
                    ? 'w-6 bg-[#C5A059]'
                    : 'w-1.5 bg-white/30 hover:bg-white/60'
                }`}
                title={s.title}
              />
            ))}
          </div>

          <span className="text-[9px] uppercase tracking-[0.15em] text-[#FAF8F5]/70 font-mono px-2 hidden sm:inline">
            0{currentSlideIndex + 1} / 0{HERO_SLIDES.length}
          </span>
        </div>

      </div>

      {/* Monochromatic Bottom Ribbon */}
      <div className="w-full bg-[#1C1B19]/90 text-[#FAF8F5] py-2 overflow-hidden border-t border-white/10 relative z-20 backdrop-blur-xs">
        <div className="whitespace-nowrap flex animate-marquee text-[10px] uppercase tracking-[0.25em] font-medium text-[#FAF8F5]/80">
          <span className="mx-4 flex items-center gap-4">
            FIKA BRADFORD <span className="text-[#C5A059]">★</span> SPECIALTY COFFEE <span className="text-[#C5A059]">★</span> CEREMONIAL UJI MATCHA <span className="text-[#C5A059]">★</span> FRESH CARDAMOM BUNS DAILY <span className="text-[#C5A059]">★</span> 448 THORNTON ROAD BD8 9BS <span className="text-[#C5A059]">★</span> THE SWEDISH RITUAL OF PAUSE
          </span>
          <span className="mx-4 flex items-center gap-4">
            FIKA BRADFORD <span className="text-[#C5A059]">★</span> SPECIALTY COFFEE <span className="text-[#C5A059]">★</span> CEREMONIAL UJI MATCHA <span className="text-[#C5A059]">★</span> FRESH CARDAMOM BUNS DAILY <span className="text-[#C5A059]">★</span> 448 THORNTON ROAD BD8 9BS <span className="text-[#C5A059]">★</span> THE SWEDISH RITUAL OF PAUSE
          </span>
        </div>
      </div>

    </section>
  );
};


