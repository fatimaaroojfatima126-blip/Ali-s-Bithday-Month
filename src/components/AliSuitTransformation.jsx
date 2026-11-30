import React, { useEffect } from 'react';
import { VintagePostageStamp, WashiTape, StarburstBadge, EditorialTag } from './ComicDecorations';
import sound from '../utils/audio';
import { CheckCircle2, ChevronRight, Sparkles, Shield } from 'lucide-react';
import aliIronmanImg from '../assets/ali-ironman.jpg';

/**
 * AliSuitTransformation:
 * Stone 03 - Canva-style Editorial Gallery Scrapbook Mount
 * for Ali's exact attached Iron Man Mark 85 photograph.
 */
export default function AliSuitTransformation({ onContinue = () => {} }) {
  useEffect(() => {
    sound.resume();
    sound.playSuitLock();
    sound.playIdentityVerified();
  }, []);

  return (
    <div className="relative w-full max-w-2xl mx-auto my-3 select-none animate-scale-up">
      {/* Background Subtle Warm Golden Glow */}
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-b from-[#C69A45]/20 via-[#751D2A]/15 to-[#00CFFF]/20 filter blur-xl pointer-events-none" />

      {/* Scrapbook Starburst Badge */}
      <div className="absolute -top-3 -right-2 z-30 pointer-events-none">
        <StarburstBadge text="MARK 85" className="scale-115" />
      </div>

      {/* Main Layered Scrapbook Card */}
      <div className="relative paper-cream text-[#241714] rounded-3xl p-6 sm:p-10 shadow-scrapbook-lg border-2 border-[#C69A45]/50 overflow-hidden">
        {/* Washi Tape Accents */}
        <WashiTape className="-top-3 left-10" color="gold" rotation="-1.5deg" label="OPERATOR SUIT CONFIRMED" />
        <WashiTape className="-bottom-3 right-10" color="burgundy" rotation="2deg" label="MARK 85 INVENTORY" />

        {/* Top Header Row */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#C69A45]/30">
          <VintagePostageStamp title="OPERATOR" value="ALI" variant="gold" />
          <span className="font-handwriting text-xl text-[#751D2A]">The Real Iron Man ❤️</span>
        </div>

        {/* Central Gallery Mat: Ali's Exact Photograph */}
        <div className="relative w-72 sm:w-84 md:w-92 max-w-full aspect-[3/4] mx-auto rounded-2xl overflow-hidden border-2 border-[#C69A45] shadow-scrapbook bg-[#241714] group">
          {/* Exact Attached Image */}
          <img
            src={aliIronmanImg || "./ali-ironman.jpg"}
            alt="Ali - Mark 85 Suit Activated"
            className="w-full h-full object-cover object-center relative z-10 transition-transform duration-500 group-hover:scale-[1.02]"
          />

          {/* Photo Corner Caption */}
          <div className="absolute bottom-3 left-3 z-30 pointer-events-none">
            <span className="px-3 py-1 rounded-full bg-[#241714]/85 text-[#F6EBDD] font-body text-[10px] sm:text-xs font-medium tracking-wider border border-[#C69A45]/60 shadow flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#C69A45]" />
              OPERATOR: ALI // MARK 85
            </span>
          </div>

          {/* Arc Reactor Active Indicator */}
          <div className="absolute top-3 right-3 z-30 pointer-events-none">
            <span className="px-2.5 py-0.5 rounded-full bg-[#241714]/85 text-[#00CFFF] font-body text-[10px] tracking-wider border border-[#00CFFF]/60 shadow flex items-center gap-1 animate-pulse">
              <Sparkles className="w-3 h-3 text-[#00CFFF]" />
              ARC CORE: 100%
            </span>
          </div>
        </div>

        {/* Required Headings:
            STARK ARMOR SYSTEM
            SUIT ACTIVATED!
            MARK 85 — ONLINE. */}
        <div className="text-center mt-5 space-y-1.5">
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <CheckCircle2 className="w-4 h-4 text-[#751D2A]" />
            <span className="font-body text-xs text-[#751D2A] font-bold tracking-widest uppercase">
              ARMOR CALIBRATION COMPLETE
            </span>
          </div>

          <h2 className="font-serif-display text-2xl sm:text-4xl text-[#241714] tracking-tight">
            STARK ARMOR SYSTEM
          </h2>

          <div className="inline-block px-5 py-1 rounded-xl bg-[#751D2A] text-[#F6EBDD] border border-[#C69A45] shadow-sm my-1">
            <p className="font-display text-xl sm:text-2xl tracking-wider">
              SUIT ACTIVATED!
            </p>
          </div>

          <p className="font-serif-display text-lg sm:text-xl text-[#751D2A] tracking-wider pt-0.5">
            MARK 85 — ONLINE.
          </p>
        </div>

        {/* Action Button */}
        <div className="mt-6 pt-4 border-t border-[#C69A45]/30 flex flex-wrap items-center justify-between gap-3">
          <span className="font-classic italic text-xs text-[#241714]/60">
            Energy Matrix 03 of 04 Complete
          </span>
          <button
            onClick={() => {
              sound.playTone(660, 'sine', 0.2);
              onContinue();
            }}
            className="px-6 py-2.5 bg-[#751D2A] hover:bg-[#A61924] text-[#F6EBDD] font-body text-sm font-semibold tracking-wider rounded-xl border border-[#C69A45] shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <span>PROCEED TO FINAL STONE 04</span>
            <ChevronRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </div>
  );
}
