import React from 'react';
import { Heart, Sparkles, ChevronRight, Star, Cake } from 'lucide-react';
import { WashiTape, VintagePostageStamp, HeartSticker, StarburstBadge } from './ComicDecorations';

/**
 * BirthdayMonthReveal:
 * Stone 01 - Canva-style Handcrafted Birthday Scrapbook Page for Ali.
 */
export default function BirthdayMonthReveal({ onContinue }) {
  return (
    <div className="relative w-full max-w-2xl mx-auto my-4 select-none animate-scale-up">
      {/* Background Subtle Warm Burgundy Glow */}
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-[#751D2A]/20 via-[#C69A45]/15 to-[#751D2A]/20 filter blur-xl pointer-events-none" />

      {/* Floating Scrapbook Badges */}
      <div className="absolute -top-4 -left-3 z-30 animate-float pointer-events-none">
        <HeartSticker className="shadow-md" />
      </div>
      <div className="absolute -top-3 -right-3 z-30 pointer-events-none">
        <StarburstBadge text="DECEMBER" className="scale-110" />
      </div>

      {/* Main Layered Scrapbook Card */}
      <div className="relative paper-cream text-[#241714] rounded-3xl p-6 sm:p-10 shadow-scrapbook-lg border-2 border-[#C69A45]/40 overflow-hidden">
        {/* Washi Tapes */}
        <WashiTape className="-top-3 left-10" color="gold" rotation="-2deg" label="STARK BIRTHDAY BULLETIN" />
        <WashiTape className="-bottom-3 right-10" color="burgundy" rotation="1.5deg" label="SURPRISE 01 UNLOCKED" />

        {/* Vintage Top Row */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#C69A45]/30">
          <VintagePostageStamp title="SPECIAL" value="NO. 01" variant="gold" />
          <span className="font-handwriting text-xl text-[#751D2A]">A Little Note For You</span>
        </div>

        {/* Central Canva Composition */}
        <div className="text-center space-y-4 my-2">
          {/* Greeting */}
          <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-[#751D2A] text-[#F6EBDD] border border-[#C69A45] shadow-sm transform -rotate-1">
            <span className="font-serif-display text-2xl sm:text-3xl tracking-wide flex items-center gap-2">
              HEY, ALI! <Heart className="w-5 h-5 text-[#F6EBDD] fill-[#F6EBDD] animate-pulse" />
            </span>
          </div>

          {/* Subheading */}
          <div>
            <p className="font-body text-xs sm:text-sm font-bold tracking-widest text-[#C69A45] uppercase">
              A LITTLE STARK ALERT...
            </p>
            <h2 className="font-serif-display text-3xl sm:text-5xl text-[#241714] tracking-tight mt-1 leading-tight">
              YOUR BIRTHDAY MONTH
            </h2>
            <p className="font-display text-2xl sm:text-3xl text-[#751D2A] tracking-wider mt-0.5">
              HAS OFFICIALLY ARRIVED!
            </p>
          </div>

          {/* Emotional Scrapbook Body Card */}
          <div className="my-5 p-5 sm:p-6 rounded-2xl bg-[#E9D7C0]/70 border border-[#C69A45]/50 shadow-inner text-left space-y-2.5 font-classic text-lg sm:text-2xl text-[#241714]">
            <p className="italic text-[#751D2A] font-semibold">
              "December isn't just another month on the calendar anymore.
            </p>
            <p className="italic">
              It's the month someone incredibly special was born.
            </p>
            <p className="italic text-[#751D2A] font-semibold">
              And honestly, this month deserves a little extra magic."
            </p>
          </div>

          {/* Climax Banner */}
          <div className="p-3.5 rounded-2xl bg-[#751D2A] text-[#F6EBDD] border border-[#C69A45] shadow-md text-center">
            <p className="font-serif-display text-xl sm:text-3xl tracking-wide flex items-center justify-center gap-2">
              SO... HAPPY BIRTHDAY MONTH, ALI. ❤️
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-6 pt-4 border-t border-[#C69A45]/30 flex flex-wrap items-center justify-between gap-3">
          <span className="font-classic italic text-xs text-[#241714]/60">
            Energy Matrix 01 of 04 Synchronized
          </span>
          <button
            onClick={onContinue}
            className="px-6 py-2.5 bg-[#751D2A] hover:bg-[#A61924] text-[#F6EBDD] font-body text-sm font-semibold tracking-wider rounded-xl border border-[#C69A45] shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <span>PROCEED TO STONE 02</span>
            <ChevronRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </div>
  );
}
