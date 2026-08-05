import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, Heart, Smile, Coffee, Feather, CheckCircle2 } from 'lucide-react';
import { bakeryPastryImg } from '../data/fikaData';

const FIKA_PROMPTS = [
  "In Sweden, fika is non-negotiable — it is a daily commitment to slowing down.",
  "Take a deep breath. Feel the gentle warmth of your coffee cup in your hands.",
  "Notice the freshly cracked cardamom aroma and rich toasted coffee notes.",
  "Allow your mind to drop all tasks. Give yourself full permission to just be.",
];

export const FikaPhilosophy: React.FC = () => {
  const [timerSeconds, setTimerSeconds] = useState<number>(180); // 3 minutes
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [promptIndex, setPromptIndex] = useState<number>(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0) {
      setIsTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  // Rotate prompts every 15 seconds during timer
  useEffect(() => {
    if (!isTimerRunning) return;
    const promptInterval = setInterval(() => {
      setPromptIndex((prev) => (prev + 1) % FIKA_PROMPTS.length);
    }, 12000);
    return () => clearInterval(promptInterval);
  }, [isTimerRunning]);

  const toggleTimer = () => {
    if (timerSeconds === 0) setTimerSeconds(180);
    setIsTimerRunning(!isTimerRunning);
  };

  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimerSeconds(180);
  };

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <section id="philosophy" className="py-24 bg-[#F4F1EA] border-b border-[#1C1B19]/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4843]">
            The Swedish Philosophy
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#1C1B19] tracking-tight">
            What is <span className="italic font-normal">Fika</span>?
          </h2>
          <p className="text-base sm:text-lg text-[#4A4843] font-sans font-light leading-relaxed">
            Pronounced <strong className="text-[#1C1B19]">fee-kah</strong>, it is much more than a coffee break. It is a daily ritual of stepping away, connecting with friends or oneself, and savoring freshly baked pastries.
          </p>
        </div>

        {/* 2 Column Layout: Story + Interactive Pause Widget */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Story & Craft */}
          <div className="lg:col-span-6 space-y-8">
            <div className="bg-[#FAF8F5] p-8 sm:p-10 rounded-none border border-[#1C1B19]/20 shadow-xs space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-[#1C1B19]/10">
                <Coffee className="w-5 h-5 text-[#1C1B19]" />
                <h3 className="font-serif text-2xl font-bold text-[#1C1B19] italic">Crafted for Bradford</h3>
              </div>
              
              <p className="text-sm sm:text-base text-[#4A4843] leading-relaxed">
                At FIKA Bradford, we brought this timeless Swedish custom to 448 Thornton Road. Whether you are grabbing a double-shot flat white on your morning commute or settling in for an afternoon pistachio croissant, every detail is crafted to spark joy.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#6B7A5C] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1C1B19]">100% Halal Certified</p>
                    <p className="text-xs text-[#A6A29A]">All ingredients & pastries are strictly halal.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#6B7A5C] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1C1B19]">Artisan Bakery</p>
                    <p className="text-xs text-[#A6A29A]">Swedish cardamom buns baked fresh every morning.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Photo Highlight */}
            <div className="relative rounded-none overflow-hidden shadow-md aspect-[16/9] border border-[#1C1B19]/20">
              <img
                src={bakeryPastryImg}
                alt="Swedish Cardamom Bun at FIKA Bradford"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B19]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-6 text-white">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059]">Fresh Daily Bake</p>
                <p className="font-serif text-lg font-bold italic">Kardemummabulle (Cardamom Bun)</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3-Minute Pause Timer */}
          <div className="lg:col-span-6" id="pause-timer">
            <div className="bg-[#1C1B19] text-[#FAF8F5] p-8 sm:p-12 rounded-none shadow-xl border border-white/20 text-center space-y-8 relative overflow-hidden">
              
              <div className="space-y-2 relative z-10">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-none bg-white/10 text-[#A6A29A] text-[10px] uppercase tracking-[0.2em] font-medium border border-white/10">
                  <Feather className="w-3 h-3 text-[#C5A059]" />
                  <span>Interactive Mindful Break</span>
                </div>
                <h3 className="font-serif text-3xl font-bold text-[#FAF8F5]">
                  Take a 3-Minute <span className="italic font-normal text-[#C5A059]">Fika Pause</span>
                </h3>
                <p className="text-xs text-[#A6A29A] max-w-sm mx-auto font-light">
                  Pause your screen for 180 seconds. Let your shoulders drop, sip your coffee, and rest your eyes.
                </p>
              </div>

              {/* Pulsing Timer Circle */}
              <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
                <motion.div
                  animate={{
                    scale: isTimerRunning ? [1, 1.06, 1] : 1,
                    opacity: isTimerRunning ? [0.6, 1, 0.6] : 0.4,
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 rounded-none border border-white/20 bg-white/5"
                />

                <div className="relative z-10 space-y-1">
                  <span className="text-5xl font-mono font-bold tracking-tight text-[#FAF8F5]">
                    {formatTime(timerSeconds)}
                  </span>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#A6A29A]">
                    {isTimerRunning ? "Mindful Seconds" : "Ready to Pause"}
                  </p>
                </div>
              </div>

              {/* Prompt Carousel */}
              <div className="h-12 flex items-center justify-center text-xs text-[#FAF8F5]/80 italic px-4 font-serif">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={promptIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5 }}
                  >
                    "{FIKA_PROMPTS[promptIndex]}"
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Control Buttons */}
              <div className="flex items-center justify-center gap-4 pt-2 relative z-10">
                <button
                  onClick={toggleTimer}
                  id="fika-pause-toggle-btn"
                  className={`inline-flex items-center gap-2 px-7 py-3 rounded-none text-xs font-bold uppercase tracking-[0.2em] transition-all bg-[#FAF8F5] text-[#1C1B19] hover:bg-[#C5A059]`}
                >
                  {isTimerRunning ? (
                    <>
                      <Pause className="w-4 h-4 fill-current" />
                      <span>Pause Timer</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" />
                      <span>Start Fika Break</span>
                    </>
                  )}
                </button>

                <button
                  onClick={resetTimer}
                  id="fika-pause-reset-btn"
                  className="p-3 rounded-none bg-white/10 text-[#A6A29A] hover:text-white hover:bg-white/20 transition-colors border border-white/10"
                  title="Reset timer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {timerSeconds === 0 && (
                <div className="text-[#C5A059] text-xs font-medium uppercase tracking-wider animate-bounce pt-2">
                  ✨ Fika complete! Enjoy the rest of your day.
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
