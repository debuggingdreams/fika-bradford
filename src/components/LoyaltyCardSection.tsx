import React from 'react';
import { motion } from 'motion/react';
import { Award, ExternalLink, QrCode, Smartphone, Sparkles, CheckCircle2, Gift } from 'lucide-react';
import { FIKA_STORE_INFO } from '../data/fikaData';

export const LoyaltyCardSection: React.FC = () => {
  return (
    <section id="loyalty" className="py-24 bg-[#181716] text-[#FAF8F5] relative overflow-hidden border-t border-b border-white/10">
      
      {/* Subtle Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5A059]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Information & Direct Action */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-[#C5A059] text-xs uppercase tracking-[0.25em] font-bold border border-white/15">
              <Award className="w-4 h-4 text-[#C5A059]" />
              <span>Digital Loyalty Card • Stampet</span>
            </div>

            <div className="space-y-4">
              <h2 className="text-4xl sm:text-6xl font-serif font-bold text-white tracking-tight leading-tight">
                Join FIKA Loyalty <br />
                <span className="italic font-normal text-[#C5A059]">Collect Stamps & Earn Free Drinks</span>
              </h2>
              <p className="text-base sm:text-lg text-[#E0DDD5] font-light leading-relaxed max-w-2xl">
                Never lose a paper stamp card again. Collect digital stamps on your phone with Stampet — save your pass directly to Apple Wallet or Google Pay with zero app installation needed.
              </p>
            </div>

            {/* Feature Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                <Smartphone className="w-5 h-5 text-[#C5A059]" />
                <h4 className="text-sm font-bold text-white">Apple & Google Wallet</h4>
                <p className="text-xs text-[#A6A29A]">Save pass directly to your phone's native wallet app.</p>
              </div>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                <QrCode className="w-5 h-5 text-[#C5A059]" />
                <h4 className="text-sm font-bold text-white">Tap & Scan</h4>
                <p className="text-xs text-[#A6A29A]">Earn 1 stamp with every qualifying coffee purchase.</p>
              </div>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                <Gift className="w-5 h-5 text-[#C5A059]" />
                <h4 className="text-sm font-bold text-white">Free Drink Reward</h4>
                <p className="text-xs text-[#A6A29A]">Complimentary handcrafted beverage upon completion.</p>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href={FIKA_STORE_INFO.stampetUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="join-stampet-loyalty-btn"
                className="inline-flex items-center gap-3 bg-[#C5A059] text-[#121110] px-8 py-4 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-white transition-all shadow-xl border border-[#C5A059]"
              >
                <Sparkles className="w-4 h-4" />
                <span>Join Stampet Loyalty Card</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <span className="text-xs font-mono text-[#A6A29A] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Instant Access • 100% Free
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Digital Pass Card Mockup */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-sm p-7 rounded-3xl bg-gradient-to-b from-[#282623] to-[#181716] border border-white/20 shadow-2xl relative space-y-6"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/15">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#C5A059] text-[#121110] font-serif font-bold flex items-center justify-center text-lg">
                    F
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-white text-base">FIKA Bradford</h3>
                    <p className="text-[10px] uppercase tracking-wider text-[#C5A059] font-mono">Stampet Digital Pass</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase border border-emerald-500/30">
                  Active Card
                </span>
              </div>

              {/* Stamp Progress */}
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-mono text-[#E0DDD5]">
                  <span>Collected Stamps</span>
                  <span className="font-bold text-[#C5A059]">4 / 8 Stamps</span>
                </div>

                <div className="grid grid-cols-4 gap-3">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <div
                      key={num}
                      className={`aspect-square rounded-2xl flex items-center justify-center border font-mono font-bold text-sm transition-all ${
                        num <= 4
                          ? 'bg-[#C5A059] text-[#121110] border-[#C5A059] shadow-md'
                          : num === 8
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/40 border-dashed'
                          : 'bg-white/5 text-white/30 border-white/10'
                      }`}
                    >
                      {num <= 4 ? '☕' : num === 8 ? '🎁' : num}
                    </div>
                  ))}
                </div>
              </div>

              {/* Status Banner */}
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center">
                <p className="text-xs text-[#E0DDD5]">
                  Collect <strong className="text-white">4 more stamps</strong> to claim your free artisan beverage!
                </p>
              </div>

              {/* Direct Card Link */}
              <a
                href={FIKA_STORE_INFO.stampetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#C5A059] text-[#121110] py-3.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors"
              >
                <span>Add Pass to Phone</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
