import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Gift, Sparkles, Check, Copy, CreditCard, Heart } from 'lucide-react';

export const GiftCardSection: React.FC = () => {
  const [amount, setAmount] = useState<number>(25);
  const [recipient, setRecipient] = useState<string>('Sophia');
  const [sender, setSender] = useState<string>('Alex');
  const [message, setMessage] = useState<string>('Enjoy a warm Fika moment on me!');
  const [copied, setCopied] = useState<boolean>(false);

  const voucherCode = `FIKA-${amount}-${recipient.substring(0, 3).toUpperCase()}-2026`;

  const copyCode = () => {
    navigator.clipboard.writeText(voucherCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="giftcards" className="py-24 bg-[#FDFCFB] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#1A1A1A]/10 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none bg-[#F7F5F0] text-[#1A1A1A] text-xs uppercase tracking-[0.2em] font-medium border border-[#D9D7D2]">
              <Gift className="w-3.5 h-3.5 text-[#1A1A1A]" />
              <span>Digital Fika Voucher</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-serif font-bold text-[#1A1A1A] tracking-tight">
              Gift A <span className="italic font-normal">Fika Moment</span>
            </h2>
            <p className="text-sm sm:text-base text-[#4A4A4A] font-light max-w-xl">
              Surprise a coffee lover with a digital voucher valid for any specialty coffee, ceremonial Uji matcha, or freshly baked cardamom pastries at 448 Thornton Road.
            </p>
          </div>
        </div>

        {/* Builder & Voucher Card Preview Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Controls Form (Left 6 cols) */}
          <div className="lg:col-span-6 bg-[#F8F6F1] p-8 rounded-none border border-[#D9D7D2] shadow-xs space-y-6">
            
            {/* Amount Selection */}
            <div>
              <label className="text-xs font-bold uppercase tracking-[0.2em] text-[#1A1A1A] block mb-3">
                1. Choose Voucher Value
              </label>
              <div className="grid grid-cols-4 gap-3">
                {[10, 25, 50, 100].map((val) => (
                  <button
                    key={val}
                    onClick={() => setAmount(val)}
                    id={`gift-val-${val}`}
                    className={`py-3.5 rounded-none border text-xs font-bold font-mono transition-all ${
                      amount === val
                        ? 'bg-[#1A1A1A] text-[#FDFCFB] border-[#1A1A1A]'
                        : 'bg-[#FDFCFB] text-[#1A1A1A] border-[#D9D7D2] hover:border-[#1A1A1A]'
                    }`}
                  >
                    £{val}
                  </button>
                ))}
              </div>
            </div>

            {/* Recipient & Sender */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold uppercase tracking-[0.2em] text-[#1A1A1A] block mb-2">
                  To (Recipient)
                </label>
                <input
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="Recipient Name"
                  className="w-full px-4 py-3 rounded-none bg-[#FDFCFB] border border-[#D9D7D2] text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-[0.2em] text-[#1A1A1A] block mb-2">
                  From (Your Name)
                </label>
                <input
                  type="text"
                  value={sender}
                  onChange={(e) => setSender(e.target.value)}
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-none bg-[#FDFCFB] border border-[#D9D7D2] text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>
            </div>

            {/* Personal Message */}
            <div>
              <label className="text-xs font-bold uppercase tracking-[0.2em] text-[#1A1A1A] block mb-2">
                Personal Greeting Message
              </label>
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a warm note..."
                className="w-full px-4 py-3 rounded-none bg-[#FDFCFB] border border-[#D9D7D2] text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>

          </div>

          {/* Live Voucher Card Preview (Right 6 cols) */}
          <div className="lg:col-span-6 bg-[#1A1A1A] text-[#FDFCFB] p-8 sm:p-10 rounded-none border border-[#333333] shadow-2xl space-y-8 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-2xl font-serif font-bold italic tracking-wider text-white block">
                  FIKA
                </span>
                <span className="text-[9px] uppercase tracking-[0.35em] text-[#A6A39E]">
                  BRADFORD • SPECIALTY COFFEE
                </span>
              </div>
              <Gift className="w-6 h-6 text-[#D9D7D2]" />
            </div>

            <div className="space-y-4 py-4">
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-[#A6A39E] uppercase tracking-[0.2em]">Gift Voucher</span>
                <span className="font-serif text-4xl font-bold text-white">£{amount}.00</span>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-[#D9D7D2]">For: <strong className="text-white italic">{recipient || 'Friend'}</strong></p>
                <p className="text-xs text-[#D9D7D2]">From: <strong className="text-white italic">{sender || 'Friend'}</strong></p>
              </div>

              <p className="text-xs text-[#A6A39E] italic border-l-2 border-white/20 pl-3 py-1">
                "{message || 'Enjoy your coffee!'}"
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#A6A39E]">Voucher Code</p>
                <p className="font-mono text-xs font-bold text-[#FDFCFB]">{voucherCode}</p>
              </div>

              <button
                onClick={copyCode}
                id="copy-voucher-code-btn"
                className="bg-[#FDFCFB] text-[#1A1A1A] px-4 py-2.5 rounded-none text-xs font-bold uppercase tracking-[0.15em] hover:bg-[#C5A059] transition-colors flex items-center gap-1.5"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Voucher'}</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
