import React, { useState, useEffect } from 'react';
import { ShieldCheck, Sparkles, ChevronRight, Cpu } from 'lucide-react';
import ArcReactor from './ArcReactor';
import { WashiTape, VintagePostageStamp, EditorialTag } from './ComicDecorations';
import sound from '../utils/audio';

export default function Screen02_Scanner({ onScanComplete }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [showWelcome, setShowWelcome] = useState(false);
  const [progress, setProgress] = useState(0);

  const messages = [
    { title: "INITIALIZING STARK SYSTEM...", subtitle: "Calibrating biometric telemetry" },
    { title: "SCANNING IDENTITY...", subtitle: "Arc resonance and facial structure matching" },
    { title: "IDENTITY VERIFIED.", subtitle: "Match confidence: 100.0%" },
    { title: "OPERATOR: ALI", subtitle: "Clearance: LEVEL 7 // VIP PROTOCOL" },
    { title: "SYSTEM ACTIVATED.", subtitle: "Four Stark energy matrices unlocked" }
  ];

  useEffect(() => {
    sound.resume();
    sound.playLaserScan();

    const t1 = setTimeout(() => {
      setStepIndex(1);
      sound.playLaserScan();
    }, 1400);

    const t2 = setTimeout(() => {
      setStepIndex(2);
      sound.playTone(600, 'triangle', 0.2);
    }, 2800);

    const t3 = setTimeout(() => {
      setStepIndex(3);
      sound.playIdentityVerified();
    }, 4000);

    const t4 = setTimeout(() => {
      setStepIndex(4);
      sound.playTone(740, 'sine', 0.25);
    }, 5200);

    const t5 = setTimeout(() => {
      setShowWelcome(true);
      sound.playAccessGranted();
    }, 6400);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 110);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-8 bg-[#1E1416] bg-riso-dots select-none overflow-hidden">
      {/* Background Ambient Warm Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#241714]/80 via-[#751D2A]/20 to-[#1E1416] pointer-events-none" />

      {/* Subtle Laser Sweep Line */}
      <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-[#C69A45] to-transparent shadow-[0_0_12px_#C69A45] animate-laser pointer-events-none z-30 opacity-70" />

      {/* Vintage Comic Panel Frame (Canva Scrapbook Editorial Style) */}
      <div className="relative z-20 w-full max-w-2xl mx-auto paper-cream text-[#241714] rounded-3xl p-6 sm:p-10 shadow-scrapbook-lg border-2 border-[#C69A45]/50 backdrop-blur-md">
        {/* Washi Tape Corner */}
        <WashiTape className="-top-3 left-10" color="burgundy" rotation="-1.5deg" label="FRIDAY BIOMETRIC INTERFACE" />
        <WashiTape className="-bottom-3 right-10" color="gold" rotation="2deg" label="MARK 85 ARCHIVE" />

        {/* Top Header Row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#751D2A] animate-spin-slow" />
            <span className="font-body text-xs font-semibold text-[#751D2A] tracking-widest uppercase">
              BIOMETRIC PROTOCOL // MARK 85
            </span>
          </div>
          <VintagePostageStamp title="STATUS" value="SCANNING" variant="gold" />
        </div>

        {/* Central Illustrated Scanner Panel */}
        <div className="relative w-56 h-56 sm:w-72 sm:h-72 mx-auto my-3 flex items-center justify-center">
          {/* Subtle concentric rings */}
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#C69A45]/40 animate-spin-slow" />
          <div className="absolute inset-4 rounded-full border border-[#751D2A]/30" />
          <div className="absolute inset-10 rounded-full border-2 border-dashed border-[#C69A45]/30 animate-spin-reverse" />

          {/* Arc Reactor in Center */}
          <ArcReactor size="lg" active={true} pulse={true} />

          {/* Verified Check Badge */}
          {stepIndex >= 2 && (
            <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
              <div className="bg-[#751D2A]/90 p-4 rounded-full border-2 border-[#C69A45] shadow-lg animate-bounce">
                <ShieldCheck className="w-12 h-12 text-[#F6EBDD]" />
              </div>
            </div>
          )}
        </div>

        {/* Telemetry Progress & Sequential Messages */}
        <div className="my-4 p-4 rounded-2xl bg-[#E9D7C0]/60 border border-[#C69A45]/50">
          <div className="flex items-center justify-between text-xs font-body font-medium text-[#241714]/70 mb-2">
            <span className="tracking-wider uppercase">BIOMETRIC TELEMETRY</span>
            <span className="font-semibold text-[#751D2A]">{progress}%</span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 bg-[#F6EBDD] rounded-full overflow-hidden mb-3 border border-[#C69A45]/40">
            <div
              className="h-full bg-gradient-to-r from-[#751D2A] via-[#A61924] to-[#C69A45] transition-all duration-300 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Message Output */}
          <div className="min-h-16 flex flex-col justify-center items-center text-center">
            <h2 className="font-serif-display text-xl sm:text-2xl text-[#751D2A] tracking-tight">
              {messages[stepIndex].title}
            </h2>
            <p className="font-classic italic text-xs sm:text-sm text-[#241714]/75 mt-0.5">
              {messages[stepIndex].subtitle}
            </p>
          </div>
        </div>

        {/* Grand Celebratory Reveal Banner */}
        {showWelcome && (
          <div className="mt-5 pt-4 border-t border-[#C69A45]/30 text-center animate-fade-in space-y-3">
            <div className="inline-block px-5 py-2 rounded-2xl bg-[#751D2A] text-[#F6EBDD] border border-[#C69A45] shadow-md transform -rotate-1">
              <span className="font-serif-display text-xl sm:text-2xl tracking-wide flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5 text-[#C69A45]" />
                WELCOME TO YOUR SPECIAL MONTH, ALI!
                <Sparkles className="w-5 h-5 text-[#C69A45]" />
              </span>
            </div>

            <p className="font-classic italic text-sm text-[#751D2A] font-semibold">
              "Four mysterious energy stones await your placement in the Stark gauntlet."
            </p>

            <div>
              <button
                onClick={() => {
                  sound.playTone(660, 'sine', 0.2);
                  onScanComplete();
                }}
                className="px-8 py-3 bg-[#751D2A] hover:bg-[#A61924] text-[#F6EBDD] font-body text-sm sm:text-base font-semibold tracking-wider rounded-xl border border-[#C69A45] shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2.5"
              >
                <span>ACCESS ENERGY STONES</span>
                <ChevronRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
