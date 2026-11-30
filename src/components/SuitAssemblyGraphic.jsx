import React, { useState, useEffect } from 'react';
import HelmetGraphic from './HelmetGraphic';
import ArcReactor from './ArcReactor';
import { StarburstBadge, ComicStamp } from './ComicDecorations';
import sound from '../utils/audio';

/**
 * SuitAssemblyGraphic:
 * Sequential graphic assembly of the Mark 85 Stark Armor:
 * 1. Chest core & Torso plates lock in
 * 2. Shoulders & Gauntlets lock in
 * 3. Mark 85 Helmet descends and locks with glowing optics
 * 4. Central Arc Reactor pulses with electric-blue glow
 * Display:
 * STARK ARMOR SYSTEM
 * SUIT ACTIVATED!
 * WELCOME TO THE ARMOR, ALI.
 */
export default function SuitAssemblyGraphic({ onComplete = () => {} }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    sound.resume();
    sound.playSuitLock();

    const t1 = setTimeout(() => {
      setPhase(1);
      sound.playSuitLock();
    }, 900);

    const t2 = setTimeout(() => {
      setPhase(2);
      sound.playSuitLock();
    }, 1800);

    const t3 = setTimeout(() => {
      setPhase(3);
      sound.playArcPulse ? sound.playArcPulse() : sound.playStoneLock('gold');
    }, 2700);

    const t4 = setTimeout(() => {
      setPhase(4);
      sound.playIdentityVerified();
      onComplete();
    }, 3600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  return (
    <div className="relative w-full max-w-xl mx-auto flex flex-col items-center select-none">
      {/* Background Golden Armor Aura */}
      <div className="absolute inset-0 bg-[#D6A84B]/20 filter blur-3xl animate-pulse pointer-events-none" />

      {/* Comic Scrapbook Badges */}
      <div className="absolute -top-3 right-4 z-30">
        <StarburstBadge text="ARMOR ON!" className="scale-110" />
      </div>

      {/* Assembly Stage Illustration */}
      <div className="relative w-72 sm:w-96 h-96 sm:h-110 flex flex-col items-center justify-center my-2">
        {/* Phase 3 & 4: Helmet */}
        <div
          className={`absolute top-0 z-30 transition-all duration-700 ease-out transform ${
            phase >= 3
              ? 'translate-y-0 opacity-100 scale-100'
              : '-translate-y-16 opacity-0 scale-90'
          }`}
        >
          <HelmetGraphic size="lg" glowEyes={phase >= 4} />
        </div>

        {/* Phase 1 & 2: Torso & Shoulders Graphic SVG */}
        <div
          className={`absolute bottom-6 w-full h-64 z-20 transition-all duration-700 ease-out transform ${
            phase >= 1
              ? 'translate-y-0 opacity-100 scale-100'
              : 'translate-y-12 opacity-0 scale-95'
          }`}
        >
          <svg viewBox="0 0 400 280" className="w-full h-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.7)]">
            <defs>
              <linearGradient id="armorCrimson" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C92A38" />
                <stop offset="45%" stopColor="#A61924" />
                <stop offset="85%" stopColor="#5E0F1A" />
                <stop offset="100%" stopColor="#250408" />
              </linearGradient>

              <linearGradient id="armorGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF2A7" />
                <stop offset="35%" stopColor="#D6A84B" />
                <stop offset="75%" stopColor="#A0731D" />
                <stop offset="100%" stopColor="#69480C" />
              </linearGradient>
            </defs>

            {/* Left & Right Shoulder Pauldrons (Phase >= 2) */}
            <g
              className={`transition-all duration-500 transform ${
                phase >= 2 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              {/* Left Pauldron */}
              <path
                d="M 20,40 L 95,20 L 125,75 L 45,115 Z"
                fill="url(#armorCrimson)"
                stroke="#111111"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <path d="M 35,45 L 85,32 L 105,75 L 55,100 Z" fill="url(#armorGold)" stroke="#111111" strokeWidth="3" />
            </g>

            <g
              className={`transition-all duration-500 transform ${
                phase >= 2 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}
            >
              {/* Right Pauldron */}
              <path
                d="M 380,40 L 305,20 L 275,75 L 355,115 Z"
                fill="url(#armorCrimson)"
                stroke="#111111"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <path d="M 365,45 L 315,32 L 295,75 L 345,100 Z" fill="url(#armorGold)" stroke="#111111" strokeWidth="3" />
            </g>

            {/* Center Torso / Chest Carapace */}
            <path
              d="M 115,40 L 200,20 L 285,40 L 275,170 L 200,230 L 125,170 Z"
              fill="url(#armorCrimson)"
              stroke="#111111"
              strokeWidth="6"
              strokeLinejoin="round"
            />

            {/* Upper Chest Golden Armor Ribs */}
            <path
              d="M 130,55 L 200,38 L 270,55 L 255,115 L 200,100 L 145,115 Z"
              fill="url(#armorGold)"
              stroke="#111111"
              strokeWidth="4"
              strokeLinejoin="round"
            />

            {/* Abdominal Segment Plates */}
            <path d="M 150,140 L 250,140 L 240,175 L 160,175 Z" fill="url(#armorGold)" stroke="#111111" strokeWidth="3" />
            <path d="M 160,185 L 240,185 L 230,215 L 170,215 Z" fill="url(#armorCrimson)" stroke="#111111" strokeWidth="3" />

            {/* Center Arc Reactor Mount */}
            <circle cx="200" cy="95" r="38" fill="#111111" stroke="url(#armorGold)" strokeWidth="4" />
          </svg>

          {/* Interactive Arc Reactor embedded in the chest plate */}
          <div className="absolute top-[32px] left-1/2 -translate-x-1/2 z-30">
            <ArcReactor size="sm" active={phase >= 4} pulse={phase >= 4} />
          </div>
        </div>
      </div>

      {/* Comic Typography Banner */}
      <div className="text-center mt-4 space-y-1">
        <ComicStamp text="MARK 85 ARMOR ENGAGED" variant="gold" className="text-xs mb-2" />
        <h2 className="font-comic text-3xl sm:text-4xl text-[#F5E9D5] tracking-wider comic-text-stroke-gold">
          STARK ARMOR SYSTEM
        </h2>
        <div className="inline-block px-4 py-1 rounded bg-[#A61924] border-2 border-[#D6A84B] shadow-md my-1">
          <p className="font-hud text-base sm:text-xl font-black text-[#D6A84B] tracking-widest uppercase">
            SUIT ACTIVATED!
          </p>
        </div>
        <p className="font-tech text-base sm:text-lg text-[#00CFFF] tracking-wider uppercase font-semibold">
          WELCOME TO THE ARMOR, ALI.
        </p>
      </div>
    </div>
  );
}
