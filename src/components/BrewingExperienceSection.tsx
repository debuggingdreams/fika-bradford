import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Play, Pause, RotateCcw, Clock, Thermometer, Scale, Coffee } from 'lucide-react';
import { BREW_METHODS } from '../data/fikaData';
import { BrewMethod } from '../types';

export const BrewingExperienceSection: React.FC = () => {
  const [selectedMethod, setSelectedMethod] = useState<BrewMethod>(BREW_METHODS[0]);
  const [dose, setDose] = useState<number>(15); // grams
  const [activeStep, setActiveStep] = useState<number>(0);
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);

  // Calculated water weight based on ratio (default 1:16)
  const waterWeight = Math.round(dose * 16);

  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimerSeconds(0);
    setActiveStep(0);
  };

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <section id="brewing" className="py-24 bg-[#FDFCFB] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#1A1A1A]/10 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none bg-[#F7F5F0] text-[#1A1A1A] text-xs uppercase tracking-[0.2em] font-medium border border-[#D9D7D2]">
              <Coffee className="w-3.5 h-3.5 text-[#1A1A1A]" />
              <span>Masterclass Preparation Guide</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-serif font-bold text-[#1A1A1A] tracking-tight">
              Brewing <span className="italic font-normal">Craft</span>
            </h2>
            <p className="text-sm sm:text-base text-[#4A4A4A] font-light max-w-xl">
              Precision parameters honed by our baristas for home extraction perfection. Select your brewing apparatus to calculate ideal water ratios and follow along.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-[0.2em] text-[#A6A39E] font-medium">Method:</span>
          </div>
        </div>

        {/* Method Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {BREW_METHODS.map((method) => (
            <button
              key={method.id}
              onClick={() => {
                setSelectedMethod(method);
                resetTimer();
              }}
              id={`brew-method-${method.id}`}
              className={`p-6 rounded-none border text-left transition-all duration-300 ${
                selectedMethod.id === method.id
                  ? 'bg-[#1A1A1A] text-[#FDFCFB] border-[#1A1A1A]'
                  : 'bg-[#F8F6F1] text-[#1A1A1A] border-[#D9D7D2] hover:border-[#1A1A1A]'
              }`}
            >
              <h3 className="font-serif text-lg font-bold italic mb-1">{method.name}</h3>
              <p className={`text-xs ${selectedMethod.id === method.id ? 'text-[#D9D7D2]' : 'text-[#4A4A4A]'}`}>
                {method.description}
              </p>
            </button>
          ))}
        </div>

        {/* Interactive Calculator & Step-by-Step Guide */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Controls & Water Ratio Calculator (Left 5 cols) */}
          <div className="lg:col-span-5 bg-[#F8F6F1] p-8 rounded-none border border-[#D9D7D2] shadow-xs space-y-8">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#1A1A1A] mb-2">
                Ratio & Parameters Calculator
              </h3>
              <p className="text-xs text-[#4A4A4A]">
                Adjust coffee dose in grams. Water volume scales dynamically at 1:16 gold standard.
              </p>
            </div>

            {/* Dose Slider */}
            <div className="space-y-3 bg-[#FDFCFB] p-5 rounded-none border border-[#D9D7D2]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold uppercase tracking-[0.15em] text-[#1A1A1A] flex items-center gap-1.5">
                  <Scale className="w-4 h-4 text-[#1A1A1A]" />
                  Coffee Dose
                </span>
                <span className="font-mono text-base font-bold text-[#1A1A1A]">{dose}g</span>
              </div>
              <input
                type="range"
                min="12"
                max="30"
                step="1"
                value={dose}
                onChange={(e) => setDose(Number(e.target.value))}
                className="w-full accent-[#1A1A1A] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#A6A39E] font-mono">
                <span>12g (Single Cup)</span>
                <span>30g (Chemex Batch)</span>
              </div>
            </div>

            {/* Calculated Results Box */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-4 rounded-none bg-[#FDFCFB] border border-[#D9D7D2]">
                <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#A6A39E]">Target Water</p>
                <p className="font-mono text-lg font-bold text-[#1A1A1A] mt-1">{waterWeight} ml</p>
              </div>

              <div className="p-4 rounded-none bg-[#FDFCFB] border border-[#D9D7D2]">
                <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#A6A39E]">Water Temp</p>
                <p className="font-mono text-lg font-bold text-[#1A1A1A] mt-1">{selectedMethod.waterTemp.split('/')[0]}</p>
              </div>

              <div className="p-4 rounded-none bg-[#FDFCFB] border border-[#D9D7D2]">
                <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#A6A39E]">Grind Spec</p>
                <p className="text-xs font-bold text-[#1A1A1A] mt-1 line-clamp-1">{selectedMethod.grindSize.split(' ')[0]}</p>
              </div>
            </div>

            {/* Timer Controller Card */}
            <div className="bg-[#1A1A1A] text-[#FDFCFB] p-6 rounded-none border border-[#333333] flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A6A39E] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#D9D7D2]" />
                  Barista Extraction Timer
                </p>
                <p className="font-mono text-4xl font-bold text-white mt-1">
                  {formatTimer(timerSeconds)}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                  id="brew-timer-toggle-btn"
                  className="p-3.5 rounded-none bg-[#FDFCFB] text-[#1A1A1A] hover:bg-[#C5A059] transition-colors"
                  title={isTimerRunning ? 'Pause Timer' : 'Start Timer'}
                >
                  {isTimerRunning ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
                </button>
                <button
                  onClick={resetTimer}
                  id="brew-timer-reset-btn"
                  className="p-3.5 rounded-none bg-[#2B2B2B] text-[#FDFCFB] hover:bg-[#333333] transition-colors"
                  title="Reset Timer"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>

          {/* Step By Step Guide (Right 7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#1A1A1A] mb-4">
              Step-By-Step Pour Sequence
            </h3>

            {selectedMethod.steps.map((step, idx) => (
              <div
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`p-6 rounded-none border cursor-pointer transition-all duration-300 ${
                  activeStep === idx
                    ? 'bg-[#FDFCFB] border-[#1A1A1A]'
                    : 'bg-[#F8F6F1] border-[#D9D7D2] opacity-75 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold px-3 py-1 rounded-none bg-[#1A1A1A] text-[#FDFCFB]">
                    {step.time}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#A6A39E]">
                    Step 0{idx + 1}
                  </span>
                </div>
                <h4 className="font-serif text-xl font-bold text-[#1A1A1A] mb-1">{step.action}</h4>
                <p className="text-xs text-[#4A4A4A] leading-relaxed font-light">{step.detail}</p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
