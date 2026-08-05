import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, ExternalLink, Share2, Check, Video, MapPin, Sparkles } from 'lucide-react';

export const REEL_URL = "https://www.instagram.com/reel/DW4RwHUjdli/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==";

export const InstagramReelSection: React.FC = () => {
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const handleShare = () => {
    navigator.clipboard.writeText(REEL_URL);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  return (
    <section id="reel-showcase" className="py-24 bg-[#121110] text-[#FAF8F5] relative overflow-hidden border-t border-b border-white/10">
      
      {/* Background Video Backdrop */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-30 scale-105 filter contrast-110 brightness-90"
          poster="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=1600"
        >
          {/* High Quality Coffee Pouring & Cafe Ambiance Loop */}
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-barista-pouring-coffee-into-a-cup-42880-large.mp4"
            type="video/mp4"
          />
        </video>

        {/* Dark Vignette Overlay for Crisp Typography Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/85" />
        <div className="absolute inset-0 bg-radial from-transparent via-black/40 to-black" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Content Column */}
          <div className="lg:col-span-8 space-y-8">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-[#C5A059] text-xs uppercase tracking-[0.25em] font-bold border border-white/20">
              <Video className="w-4 h-4 text-[#C5A059]" />
              <span>Behind the Scenes • FIKA Bradford</span>
            </div>

            <div className="space-y-4">
              <h2 className="text-4xl sm:text-6xl font-serif font-bold text-white tracking-tight leading-tight">
                Behind the Counter <br />
                <span className="italic font-normal text-[#C5A059]">at @fika_bradford</span>
              </h2>
              <p className="text-base sm:text-lg text-[#E0DDD5] font-light leading-relaxed max-w-2xl">
                Step inside 448 Thornton Road. Watch the slow pour of our signature lattes, fresh morning cardamom bakes, and the quiet ritual of specialty coffee in Bradford.
              </p>
            </div>

            {/* Reel Attributes Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-t border-b border-white/15 font-mono text-xs text-[#FAF8F5]/90">
              <div className="space-y-1">
                <span className="text-[10px] text-[#A6A29A] uppercase tracking-wider block">Location</span>
                <span className="font-bold text-white">Bradford BD8 9BS</span>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-[#A6A29A] uppercase tracking-wider block">Category</span>
                <span className="font-bold text-white">Espresso & Bakes</span>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-[#A6A29A] uppercase tracking-wider block">Atmosphere</span>
                <span className="font-bold text-white">Halal Specialty</span>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-[#A6A29A] uppercase tracking-wider block">Fresh Bakes</span>
                <span className="font-bold text-white">Daily 8:00 AM</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={REEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                id="watch-instagram-reel-btn"
                className="inline-flex items-center gap-2.5 bg-[#C5A059] text-[#121110] px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-white transition-all shadow-lg border border-[#C5A059]"
              >
                <Sparkles className="w-4 h-4" />
                <span>Watch Reel on Instagram</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={handleShare}
                id="share-reel-link-btn"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.18em] hover:bg-white/20 transition-all border border-white/20"
              >
                {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
                <span>{copiedLink ? 'Link Copied' : 'Share Video'}</span>
              </button>
            </div>
          </div>

          {/* Video Status Badge Floating Card */}
          <div className="lg:col-span-4 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-3xl bg-black/60 backdrop-blur-xl border border-white/20 space-y-6 text-center max-w-sm w-full shadow-2xl relative"
            >
              <div className="w-16 h-16 rounded-full bg-[#C5A059]/20 border border-[#C5A059] flex items-center justify-center mx-auto text-[#C5A059]">
                <Play className="w-8 h-8 fill-current ml-1" />
              </div>

              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-[#C5A059] font-bold">
                  Atmospheric Video
                </span>
                <h3 className="font-serif text-2xl font-bold text-white">
                  Experience FIKA
                </h3>
                <p className="text-xs text-[#E0DDD5] font-light leading-relaxed">
                  "Considered cups & fresh cardamom bakes served in our warm, relaxed space at 448 Thornton Road."
                </p>
              </div>

              <div className="pt-4 border-t border-white/15 flex items-center justify-center gap-2 text-xs text-[#C5A059] font-bold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" />
                <span>448 Thornton Rd, Bradford</span>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};
