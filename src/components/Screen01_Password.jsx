import React, { useState } from 'react';
import { KeyRound, ShieldAlert, Sparkles, ChevronRight, Lock } from 'lucide-react';
import HelmetGraphic from './HelmetGraphic';
import { WashiTape, VintagePostageStamp, WaxSealBadge, EditorialTag } from './ComicDecorations';
import sound from '../utils/audio';

export default function Screen01_Password({ onAccessGranted, onStartMusic }) {
  const [accessCode, setAccessCode] = useState('');
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  // Exact correct password
  const TARGET_CODE = '2610.2812';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isVerifying) return;

    sound.resume();

    if (accessCode.trim() === TARGET_CODE) {
      setError(false);
      setIsVerifying(true);
      sound.playAccessGranted();

      if (onStartMusic) {
        onStartMusic();
      }

      setTimeout(() => {
        onAccessGranted();
      }, 1000);
    } else {
      sound.playAccessDenied();
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 600);
    }
  };

  const handleInputChange = (e) => {
    setAccessCode(e.target.value);
    if (error) setError(false);
    sound.playKeypress();
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-8 bg-[#1E1416] bg-riso-dots overflow-hidden select-none">
      {/* Background Deep Burgundy & Chocolate Radial Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#241714]/90 via-[#751D2A]/25 to-[#1E1416] pointer-events-none" />

      {/* Floating Subtle Golden Dust Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#C69A45]/30 animate-float"
            style={{
              width: `${(i % 3) * 3 + 4}px`,
              height: `${(i % 3) * 3 + 4}px`,
              top: `${(i * 22) % 90}%`,
              left: `${(i * 27) % 90}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      {/* Main Secret Invitation Folio (Canva Scrapbook Stationery Style) */}
      <div
        className={`relative z-10 w-full max-w-xl mx-auto paper-cream text-[#241714] rounded-3xl p-6 sm:p-10 shadow-scrapbook-lg border-2 border-[#C69A45]/40 transition-transform ${
          shake ? 'animate-shake' : ''
        }`}
      >
        {/* Washi Tape Corner Accents */}
        <WashiTape className="-top-3 left-10" color="gold" rotation="-2deg" label="STARK CONFIDENTIAL" />
        <WashiTape className="-bottom-3 right-10" color="burgundy" rotation="1.5deg" label="FOR ALI'S EYES ONLY" />

        {/* Vintage Postage Stamp & Wax Seal in Top Corners */}
        <div className="flex items-start justify-between mb-4">
          <VintagePostageStamp title="DECEMBER" value="28.12" variant="burgundy" />
          <WaxSealBadge text="A" className="transform rotate-6" />
        </div>

        {/* Illustrated Mark 85 Helmet Vignette */}
        <div className="flex justify-center my-3">
          <div className="relative p-3 rounded-2xl bg-[#E9D7C0]/60 border border-[#C69A45]/40 shadow-inner">
            <HelmetGraphic size="sm" glowEyes={true} />
          </div>
        </div>

        {/* Editorial Heading Typography */}
        <div className="text-center mt-3 mb-6 space-y-1.5">
          <span className="font-handwriting text-xl sm:text-2xl text-[#751D2A] block">
            A Secret Birthday Protocol
          </span>
          <h1 className="font-serif-display text-3xl sm:text-5xl text-[#241714] tracking-tight font-normal leading-tight">
            STARK INDUSTRIES
          </h1>
          <div className="inline-block pt-1">
            <EditorialTag text="CLASSIFIED BIRTHDAY CLEARANCE" />
          </div>
          <p className="font-classic italic text-sm sm:text-base text-[#751D2A] pt-1">
            "Enter the secret passcode to initialize the private birthday archive."
          </p>
        </div>

        {/* Elegant Form Input Styled like a Formal Invitation Line */}
        <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <KeyRound className="h-4 w-4 text-[#C69A45]" />
            </div>
            <input
              type="text"
              value={accessCode}
              onChange={handleInputChange}
              disabled={isVerifying}
              placeholder="ENTER ACCESS CODE"
              className={`w-full pl-10 pr-4 py-3 bg-[#E9D7C0]/70 border-2 rounded-xl font-body text-sm sm:text-base tracking-widest text-center text-[#241714] placeholder-[#241714]/40 transition-all focus:outline-none ${
                error
                  ? 'border-[#A61924] ring-2 ring-[#A61924]/40 bg-[#FEE2E2]/60'
                  : 'border-[#C69A45] focus:border-[#751D2A] focus:bg-[#F6EBDD] shadow-sm'
              }`}
              autoComplete="off"
              spellCheck="false"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-center justify-center gap-2 px-3 py-2 bg-[#A61924]/10 border border-[#A61924] rounded-lg text-[#A61924] font-body text-xs tracking-wide animate-pulse">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>ACCESS DENIED — INVALID CLEARANCE CODE</span>
            </div>
          )}

          {/* Verification in Progress */}
          {isVerifying && (
            <div className="flex items-center justify-center gap-2 px-3 py-2 bg-[#C69A45]/20 border border-[#C69A45] rounded-lg text-[#751D2A] font-body text-xs tracking-wide animate-pulse">
              <Sparkles className="w-3.5 h-3.5 animate-spin text-[#C69A45]" />
              <span>CLEARANCE CONFIRMED — OPENING ARCHIVE...</span>
            </div>
          )}

          {/* Elegant Embossed Submit Button */}
          <button
            type="submit"
            disabled={isVerifying || !accessCode}
            className={`w-full py-3.5 px-6 rounded-xl font-body text-sm sm:text-base font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 select-none shadow-md ${
              isVerifying
                ? 'bg-[#C69A45] text-[#241714] scale-98 shadow-inner'
                : accessCode
                ? 'bg-[#751D2A] hover:bg-[#A61924] text-[#F6EBDD] border border-[#C69A45] hover:shadow-lg active:scale-98'
                : 'bg-[#E9D7C0] text-[#241714]/40 border border-[#C69A45]/40 cursor-not-allowed'
            }`}
          >
            <span>INITIALIZE SYSTEM</span>
            <ChevronRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </form>

        {/* Vintage Stationery Footer Detail */}
        <div className="mt-6 pt-4 border-t border-[#C69A45]/30 flex items-center justify-between text-[11px] font-classic italic text-[#241714]/60">
          <span>Stark Industries Archive</span>
          <span className="flex items-center gap-1 text-[#751D2A] font-normal not-italic font-body text-[10px]">
            <Lock className="w-3 h-3 text-[#C69A45]" /> ENCRYPTED PROTOCOL
          </span>
          <span>Mark 85 Dossier</span>
        </div>
      </div>
    </div>
  );
}
