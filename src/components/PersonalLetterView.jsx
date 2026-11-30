import React, { useState } from 'react';
import { Heart, ChevronDown } from 'lucide-react';
import { WashiTape, VintagePostageStamp, WaxSealBadge, HeartSticker } from './ComicDecorations';
import sound from '../utils/audio';

/**
 * PersonalLetterView:
 * Stone 02 - Handmade Vintage Love Letter on warm cream stationery
 * with wax seal, burgundy accents, elegant serif typography, and all original paragraphs intact.
 */
export default function PersonalLetterView({ onClose = null, onContinue = null }) {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);

  const handleOpenEnvelope = () => {
    sound.resume();
    sound.playStoneLock('red');
    setEnvelopeOpen(true);
  };

  return (
    <div className="relative w-full max-w-3xl mx-auto my-2 select-none">
      {/* If envelope is not yet opened: Handmade Vintage Envelope */}
      {!envelopeOpen ? (
        <div className="flex flex-col items-center justify-center p-6 text-center animate-fade-in">
          <div className="relative group cursor-pointer" onClick={handleOpenEnvelope}>
            {/* Soft Ambient Burgundy Glow */}
            <div className="absolute inset-0 bg-[#751D2A]/30 rounded-3xl filter blur-xl group-hover:scale-105 transition-transform duration-300 pointer-events-none" />

            {/* Vintage Courier Envelope */}
            <div className="relative w-72 sm:w-96 aspect-[16/11] paper-burgundy text-[#F6EBDD] rounded-3xl p-6 flex flex-col justify-between overflow-hidden shadow-scrapbook-lg border-2 border-[#C69A45]/60 transform group-hover:scale-102 transition-transform duration-300">
              <WashiTape className="-top-3 left-10" color="gold" rotation="-2deg" label="PRIVATE CORRESPONDENCE" />

              <div className="flex items-center justify-between">
                <VintagePostageStamp title="SPECIAL" value="ALI" variant="gold" />
                <span className="font-classic italic text-xs text-[#C69A45] tracking-widest">
                  CONFIDENTIAL DISPATCH
                </span>
              </div>

              {/* Envelope Flap Lines */}
              <div className="absolute inset-0 pointer-events-none">
                <svg viewBox="0 0 380 260" className="w-full h-full">
                  <path d="M 0,0 L 190,125 L 380,0" fill="none" stroke="#C69A45" strokeWidth="1.5" opacity="0.4" />
                  <path d="M 0,260 L 140,115" fill="none" stroke="#C69A45" strokeWidth="1" opacity="0.3" />
                  <path d="M 380,260 L 240,115" fill="none" stroke="#C69A45" strokeWidth="1" opacity="0.3" />
                </svg>
              </div>

              {/* Central Wax Seal Button */}
              <div className="mx-auto my-auto z-10 flex flex-col items-center">
                <div className="transform group-hover:scale-110 group-hover:rotate-6 transition-transform">
                  <WaxSealBadge text="A" className="w-14 h-14" />
                </div>
                <span className="font-handwriting text-xl text-[#F6EBDD] mt-2 tracking-wide">
                  Click to Unseal Letter ❤️
                </span>
              </div>

              <div className="flex items-center justify-between text-[11px] font-classic italic text-[#F6EBDD]/70">
                <span>Handcrafted with Love</span>
                <span>Open for Ali</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* The Unfolded Vintage Scrapbook Love Letter */
        <div className="relative paper-cream text-[#241714] rounded-3xl p-6 sm:p-10 shadow-scrapbook-lg border-2 border-[#C69A45]/50 animate-scale-up">
          {/* Scrapbook Decor: Washi Tapes */}
          <WashiTape className="-top-3 left-8 sm:left-14" color="gold" rotation="-2deg" label="FOR ALI" />
          <WashiTape className="-top-3 right-8 sm:right-14" color="burgundy" rotation="3deg" label="BIRTHDAY EDITION" />

          {/* Letter Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-5 border-b border-[#C69A45]/40">
            <div className="flex items-center gap-2.5">
              <HeartSticker className="scale-90" />
              <div>
                <span className="font-serif-display text-sm text-[#751D2A] block tracking-wide">
                  A Personal Letter for Ali
                </span>
                <span className="font-classic italic text-xs text-[#241714]/60">
                  December • Birthday Month
                </span>
              </div>
            </div>
            <VintagePostageStamp title="POSTAGE" value="28.12" variant="burgundy" />
          </div>

          {/* Scrollable Letter Content */}
          <div className="max-h-[60vh] sm:max-h-[66vh] overflow-y-auto pr-2 sm:pr-4 font-classic text-lg sm:text-2xl leading-relaxed text-[#241714] space-y-4 select-text">
            {/* Title */}
            <div className="text-center my-2">
              <h2 className="font-serif-display text-2xl sm:text-4xl text-[#751D2A] tracking-tight inline-block border-b-2 border-[#C69A45] pb-1">
                "IT'S YOUR BIRTHDAY MONTH, ALI ❤️"
              </h2>
            </div>

            <p className="font-medium text-[#751D2A] italic">
              A gentle reminder ke ap is month mein aye the, aur ye month mere liye bohat special hai.
            </p>

            <p>
              Is month ne mujhe aik aise insan se milaya jo waqai mard kehlane ke laiq hai. Jo apni zimmedariyon ko samajhta hai, jo janta hai ke aik aurat ko kaise izzat aur mohabbat deni hai, aur jo apni family ko sambhalna janta hai.
            </p>

            <p>
              Baqi apko jo marzi kahe, ap kaam nahi karte, apko bura bhala kehte hain, apko kisi ki parwah karne ki zaroorat nahi. Main hoon na apke liye.
            </p>

            <div className="p-4 rounded-2xl bg-[#E9D7C0]/70 border-l-4 border-[#751D2A] my-3 shadow-inner">
              <p className="font-medium text-[#751D2A] italic">
                Meri support hamesha apke sath hai. No matter pehle life mein kya ho chuka hai, lekin ab nahi hoga. Because ab main apke sath hoon.
              </p>
            </div>

            <p>
              Aur ap mujhe apni family kehte hain, toh bas apko meri fikar honi chahiye. Main kya kehti hoon?
            </p>

            <p className="text-xl sm:text-2xl font-serif-display text-[#751D2A] pt-1">
              Ap bohat ache hain.
            </p>

            {/* Commendation Cards */}
            <div className="my-5 p-5 bg-[#751D2A] text-[#F6EBDD] rounded-2xl border border-[#C69A45] shadow-md font-serif-display text-base sm:text-lg space-y-2 text-center">
              <div className="text-[#C69A45] font-normal tracking-wide border-b border-[#C69A45]/30 pb-1">
                A TRUE GENTLEMAN.
              </div>
              <div className="tracking-wide">A MAN WHO KNOWS ME.</div>
              <div className="tracking-wide">A MAN WHO PROTECTS ME.</div>
              <div className="text-[#C69A45] font-normal tracking-wide border-t border-[#C69A45]/30 pt-1">
                A MAN WHO LOVES ME ENDLESSLY.
              </div>
            </div>

            <p className="font-medium text-[#751D2A] italic">
              Sunein,
            </p>

            <p>
              Ap aik behtareen mard hain aur mujhe yaqeen hai ke aik din ap society mein aik behtareen misaal banenge, har lihaz se.
            </p>

            <p>
              Ap bohat kamyab honge. Kamyabi apka muqaddar hogi, In Sha Allah.
            </p>

            <p>
              Abhi main zyada kuch nahi kahungi.
            </p>

            <p>
              Kehne ko bohat kuch hai. Aik lambi tafseer, lekin woh apko apke birthday wale din milegi.{' '}
              <span className="font-handwriting text-2xl sm:text-3xl text-[#751D2A]">
                Kuchu puchu! ❤️
              </span>
            </p>

            <p className="font-medium text-[#751D2A] text-xl sm:text-2xl pt-2 italic">
              Once again, it's your birthday month.
            </p>

            {/* Signoff */}
            <div className="pt-4 pb-2 border-t border-dashed border-[#C69A45]/40 flex flex-col items-center justify-center text-center">
              <p className="font-serif-display text-2xl sm:text-3xl text-[#751D2A]">
                HAPPY BIRTHDAY IN ADVANCE!
              </p>
              <p className="font-handwriting text-2xl sm:text-3xl text-[#241714] mt-1 flex items-center gap-2">
                I AM ALWAYS WITH YOU. ❤️
              </p>
            </div>
          </div>

          {/* Action button */}
          {onContinue && (
            <div className="mt-6 pt-4 border-t border-[#C69A45]/30 flex flex-wrap items-center justify-between gap-3">
              <span className="font-classic italic text-xs text-[#241714]/60">
                Surprise 02 of 04 Unlocked
              </span>
              <button
                onClick={() => {
                  sound.playTone(600, 'sine', 0.2);
                  onContinue();
                }}
                className="px-6 py-2.5 rounded-xl bg-[#751D2A] hover:bg-[#A61924] text-[#F6EBDD] font-body text-sm font-semibold tracking-wider border border-[#C69A45] shadow-md hover:scale-105 transition-transform cursor-pointer"
              >
                PROCEED TO STONE 03 →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
