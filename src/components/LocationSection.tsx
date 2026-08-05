import React, { useState } from 'react';
import { MapPin, Clock, Phone, Mail, Navigation, ExternalLink, ShieldCheck, ChevronDown, ChevronUp, Car, Bus } from 'lucide-react';
import { FIKA_STORE_INFO, OPENING_HOURS, FIKA_FAQS, cafeVibeImg } from '../data/fikaData';

export const LocationSection: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="location" className="py-24 bg-[#FDFCFB] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#1A1A1A]/10 gap-6">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#A6A39E]">
              Visit Our Bradford Location
            </span>
            <h2 className="text-4xl sm:text-6xl font-serif font-bold text-[#1A1A1A] tracking-tight">
              448 Thornton <span className="italic font-normal">Road</span>
            </h2>
            <p className="text-sm sm:text-base text-[#4A4A4A] font-light max-w-xl">
              Located in Girlington / Manningham area of Bradford (BD8 9BS). Stop by for morning espresso or afternoon artisan bakes.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={FIKA_STORE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="location-maps-direct-btn"
              className="inline-flex items-center gap-2 bg-[#1A1A1A] text-[#FDFCFB] px-7 py-3.5 rounded-none text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#C5A059] hover:text-[#1A1A1A] transition-colors shadow-xs"
            >
              <Navigation className="w-4 h-4" />
              <span>Get Directions</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
          </div>
        </div>

        {/* 2 Column Details: Location Info + Map/Hours */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Opening Hours & Contact */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Store Information Card */}
            <div className="bg-[#F8F6F1] p-8 rounded-none border border-[#D9D7D2] space-y-6">
              <div className="flex items-start justify-between pb-4 border-b border-[#1A1A1A]/10">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#1A1A1A] italic">FIKA Bradford</h3>
                  <p className="text-xs text-[#A6A39E]">Speciality Coffeehouse & Bakery</p>
                </div>
                <span className="px-3 py-1 rounded-none bg-[#1A1A1A] text-[#FDFCFB] text-[9px] font-bold uppercase tracking-[0.15em]">
                  ★ 5 Star Hygiene
                </span>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#1A1A1A] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1A1A1A]">Address</p>
                  <p className="text-sm text-[#1A1A1A]">448 Thornton Road, Bradford</p>
                  <p className="text-xs text-[#A6A39E]">BD8 9BS, West Yorkshire, UK</p>
                </div>
              </div>

              {/* Opening Hours List */}
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#1A1A1A] shrink-0 mt-0.5" />
                <div className="space-y-2 w-full">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1A1A1A]">Opening Hours</p>
                  <div className="space-y-1.5 text-xs text-[#4A4A4A]">
                    {OPENING_HOURS.map((oh, idx) => (
                      <div key={idx} className="flex justify-between border-b border-[#1A1A1A]/10 pb-1">
                        <span className="font-medium">{oh.day}</span>
                        <span className="font-mono text-[#1A1A1A]">{oh.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Parking & Transit */}
              <div className="pt-2 grid grid-cols-2 gap-3 text-xs text-[#4A4A4A]">
                <div className="p-3 bg-[#FDFCFB] rounded-none border border-[#D9D7D2] flex items-center gap-2">
                  <Car className="w-4 h-4 text-[#1A1A1A]" />
                  <span>Free Street Parking</span>
                </div>
                <div className="p-3 bg-[#FDFCFB] rounded-none border border-[#D9D7D2] flex items-center gap-2">
                  <Bus className="w-4 h-4 text-[#1A1A1A]" />
                  <span>Bus Routes 607 / 697</span>
                </div>
              </div>

            </div>

            {/* Photo Preview of Cafe */}
            <div className="rounded-none overflow-hidden border border-[#D9D7D2] aspect-[16/10] shadow-sm relative">
              <img
                src={cafeVibeImg}
                alt="FIKA Bradford Interior"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-white text-xs font-serif italic">
                "A quiet space designed for pause, connection, and great coffee."
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Map & FAQ */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Interactive Simulated Google Map Container */}
            <div className="bg-[#1A1A1A] rounded-none p-2 border border-[#333333] shadow-xl overflow-hidden relative">
              <div className="relative w-full h-[380px] rounded-none overflow-hidden bg-[#242320]">
                {/* Simulated Stylized Map Visual */}
                <iframe
                  title="FIKA Bradford 448 Thornton Road Map"
                  src="https://maps.google.com/maps?q=448%20Thornton%20Road,%20Bradford,%20BD8%209BS&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(0.2) contrast(1.1)' }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                {/* Map Floating Card */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#FDFCFB]/95 backdrop-blur-md p-4 rounded-none border border-[#D9D7D2] shadow-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-none bg-[#1A1A1A] flex items-center justify-center text-[#FDFCFB] shrink-0">
                      <MapPin className="w-5 h-5 text-[#D9D7D2]" />
                    </div>
                    <div>
                      <p className="font-serif font-bold text-sm text-[#1A1A1A] italic">FIKA Bradford</p>
                      <p className="text-xs text-[#A6A39E]">448 Thornton Rd, Bradford BD8 9BS</p>
                    </div>
                  </div>

                  <a
                    href={FIKA_STORE_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#1A1A1A] text-[#FDFCFB] px-4 py-2 rounded-none text-xs font-bold uppercase tracking-[0.15em] hover:bg-[#C5A059] hover:text-[#1A1A1A] transition-colors"
                  >
                    Open Map
                  </a>
                </div>
              </div>
            </div>

            {/* Frequently Asked Questions Expander */}
            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">Frequently Asked Questions</h3>
              <div className="space-y-3">
                {FIKA_FAQS.map((faq, idx) => (
                  <div
                    key={idx}
                    className="bg-[#F8F6F1] rounded-none border border-[#D9D7D2] overflow-hidden transition-all"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      id={`faq-toggle-${idx}`}
                      className="w-full text-left p-5 flex items-center justify-between text-sm font-serif font-bold text-[#1A1A1A] hover:opacity-75"
                    >
                      <span>{faq.q}</span>
                      {openFaq === idx ? (
                        <ChevronUp className="w-4 h-4 text-[#1A1A1A]" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#A6A39E]" />
                      )}
                    </button>
                    {openFaq === idx && (
                      <div className="px-5 pb-5 pt-0 text-xs text-[#4A4A4A] leading-relaxed border-t border-[#1A1A1A]/10">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
