import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Heart, MessageCircle, ExternalLink, Sparkles, MapPin, Star, Share2 } from 'lucide-react';
import { INSTAGRAM_POSTS, FIKA_STORE_INFO } from '../data/fikaData';

export const InstagramFeed: React.FC = () => {
  const socialPlatforms = [
    {
      name: 'Instagram',
      handle: '@fika_bradford',
      url: FIKA_STORE_INFO.instagramUrl,
      color: 'bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 text-white',
      badge: 'Photos & Reels',
    },
    {
      name: 'TikTok',
      handle: '@fika_bradford',
      url: 'https://www.tiktok.com/@fika_bradford',
      color: 'bg-black text-white',
      badge: 'Behind The Bar',
    },
    {
      name: 'Google Reviews',
      handle: '4.9★ (250+ Reviews)',
      url: FIKA_STORE_INFO.googleMapsUrl,
      color: 'bg-[#4285F4] text-white',
      badge: 'Rate Our Café',
    },
  ];

  return (
    <section id="instagram" className="py-24 bg-[#F8F6F1] border-t border-[#1A1A1A]/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#1A1A1A]/10 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F5F0] text-[#1A1A1A] text-xs uppercase tracking-[0.2em] font-medium border border-[#D9D7D2]">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Community & Social Hub</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-serif font-bold text-[#1A1A1A] tracking-tight">
              Connect With Us <span className="italic font-normal">On Socials</span>
            </h2>
            <p className="text-sm sm:text-base text-[#4A4A4A] font-light max-w-xl">
              Follow our daily bakes, artisanal pours, customer highlights, and community updates across all official platforms.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {socialPlatforms.map((platform) => (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-xs hover:scale-105 ${platform.color}`}
              >
                <span>{platform.name}</span>
                <ExternalLink className="w-3 h-3 opacity-80" />
              </a>
            ))}
          </div>
        </div>

        {/* Multi-Platform Social Quick Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {socialPlatforms.map((platform) => (
            <a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl bg-white border border-[#D9D7D2] hover:border-[#1A1A1A] transition-all group shadow-xs flex items-center justify-between"
            >
              <div>
                <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#A6A29A] block">
                  {platform.badge}
                </span>
                <p className="font-serif text-lg font-bold text-[#1A1A1A] group-hover:text-[#C5A059] transition-colors">
                  {platform.name}
                </p>
                <p className="text-xs text-[#666] font-mono">{platform.handle}</p>
              </div>
              <ExternalLink className="w-4 h-4 text-[#A6A29A] group-hover:text-[#1A1A1A] transition-colors" />
            </a>
          ))}
        </div>

        {/* Community Highlights Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-3xl overflow-hidden aspect-square border border-[#D9D7D2] bg-[#1A1A1A] shadow-md block"
            >
              <img
                src={post.imageUrl}
                alt="FIKA Bradford Community Highlight"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[#1A1A1A]/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between text-white rounded-3xl">
                <div className="flex items-center justify-between text-xs text-[#D9D7D2]">
                  <span className="font-bold uppercase tracking-[0.2em]">FIKA Bradford</span>
                  <Instagram className="w-4 h-4 text-[#C5A059]" />
                </div>

                <p className="text-xs text-[#FDFCFB] line-clamp-3 font-sans leading-relaxed italic">
                  "{post.caption}"
                </p>

                <div className="flex items-center justify-between text-xs font-medium text-[#D9D7D2] pt-2 border-t border-white/20">
                  <span className="flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 fill-current text-rose-400" />
                    {post.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3.5 h-3.5 fill-current" />
                    {post.comments}
                  </span>
                  <span className="text-[10px] uppercase font-mono text-[#C5A059]">View Post</span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};
