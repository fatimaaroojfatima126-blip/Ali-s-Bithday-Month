import React, { useState } from 'react';

/**
 * RoboticHand:
 * High-fidelity, anatomically proportioned Iron Man Mark 85 Mechanical Gauntlet.
 * Right hand, open palm facing visitor:
 * - Proper human hand proportions (no chicken foot, no flat basic shapes)
 * - Clear, opposable thumb on the radial (left) side with natural saddle joint
 * - 4 distinct fingers (Index, Middle, Ring, Pinky) with 3 articulated phalanxes and gold knuckle hinges
 * - Deep metallic crimson armor plates with specular bevels & shadows
 * - Polished gold secondary plating, hydraulic actuators, and titanium joint underlays
 * - Central Mark 85 Repulsor Core with multi-tier glow and energy conduits
 * - Natural curling and closing animations when absorbing stones
 * - Full drag-and-drop & tap-to-place support
 */
export default function RoboticHand({
  stoneColor = null, // 'purple' | 'red' | 'gold' | 'blue' | null
  activeStone = null,
  onStonePlaced = () => {},
  isAbsorbing = false,
  className = '',
}) {
  const [isDragOver, setIsDragOver] = useState(false);

  // Dynamic color styles matching the current energy stone
  const colorStyles = {
    purple: {
      glow: 'rgba(168, 85, 247, 0.95)',
      hex: '#A855F7',
      circuit: '#E9D5FF',
      shadow: 'drop-shadow(0 0 35px rgba(168, 85, 247, 0.95))',
    },
    red: {
      glow: 'rgba(239, 68, 68, 0.95)',
      hex: '#EF4444',
      circuit: '#FEE2E2',
      shadow: 'drop-shadow(0 0 35px rgba(239, 68, 68, 0.95))',
    },
    gold: {
      glow: 'rgba(245, 158, 11, 0.95)',
      hex: '#F59E0B',
      circuit: '#FEF3C7',
      shadow: 'drop-shadow(0 0 35px rgba(245, 158, 11, 0.95))',
    },
    blue: {
      glow: 'rgba(0, 207, 255, 1)',
      hex: '#00CFFF',
      circuit: '#E0F2FE',
      shadow: 'drop-shadow(0 0 40px rgba(0, 207, 255, 1))',
    },
    default: {
      glow: 'rgba(0, 207, 255, 0.6)',
      hex: '#00CFFF',
      circuit: '#BAE6FD',
      shadow: 'drop-shadow(0 0 20px rgba(0, 207, 255, 0.7))',
    },
  };

  const currentColor = stoneColor ? colorStyles[stoneColor] || colorStyles.default : colorStyles.default;

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (activeStone) {
      onStonePlaced(activeStone);
    }
  };

  const handlePalmClick = () => {
    if (activeStone) {
      onStonePlaced(activeStone);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handlePalmClick}
      className={`relative w-80 sm:w-96 md:w-[420px] max-w-full aspect-[4/5] select-none mx-auto cursor-pointer group transition-all ${className}`}
      title="Stark Mark 85 Gauntlet — Tap or Drag Stone to Repulsor Core"
    >
      {/* Background Volumetric Repulsor Energy Aura */}
      <div
        className={`absolute inset-x-8 top-20 bottom-12 rounded-full filter blur-3xl transition-all duration-700 pointer-events-none ${
          isDragOver || isAbsorbing
            ? 'opacity-90 scale-110'
            : stoneColor
            ? 'opacity-60 scale-100'
            : 'opacity-30 scale-95'
        }`}
        style={{ backgroundColor: currentColor.hex }}
      />

      {/* Target Reticle Indicator when Stone is Ready */}
      {activeStone && !isAbsorbing && (
        <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none flex flex-col items-center">
          <div className="w-20 h-20 rounded-full border-2 border-dashed border-[#D6A84B] animate-spin-slow flex items-center justify-center shadow-[0_0_20px_rgba(214,168,75,0.6)]">
            <div className="w-10 h-10 rounded-full border-2 border-[#00CFFF] animate-ping opacity-60" />
            <div className="w-3 h-3 rounded-full bg-[#FFFFFF] shadow-[0_0_10px_#FFFFFF]" />
          </div>
          <span className="mt-2 px-3 py-1 rounded-full bg-[#241714] text-[#C69A45] font-body text-[11px] font-bold tracking-widest border border-[#C69A45] shadow-xl whitespace-nowrap">
            PLACE STONE IN PALM
          </span>
        </div>
      )}

      {/* Main SVG Robotic Gauntlet */}
      <svg
        viewBox="0 0 500 620"
        className={`w-full h-full relative z-20 transition-transform duration-300 drop-shadow-[0_20px_35px_rgba(0,0,0,0.85)] ${
          isDragOver ? 'scale-105' : 'group-hover:scale-[1.02]'
        }`}
      >
        <defs>
          {/* 3D Metallic Crimson Shell Gradient */}
          <linearGradient id="mkCrimson" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E63946" />
            <stop offset="25%" stopColor="#C9182B" />
            <stop offset="60%" stopColor="#9B111E" />
            <stop offset="88%" stopColor="#5C0B12" />
            <stop offset="100%" stopColor="#2A0408" />
          </linearGradient>

          {/* Deep Crimson Shadow Gradient */}
          <linearGradient id="mkCrimsonShadow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#780D16" />
            <stop offset="70%" stopColor="#3F060A" />
            <stop offset="100%" stopColor="#1A0204" />
          </linearGradient>

          {/* Specular Highlight Crimson Gradient */}
          <linearGradient id="mkCrimsonHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF6B7A" />
            <stop offset="50%" stopColor="#D92032" />
            <stop offset="100%" stopColor="#800F1B" />
          </linearGradient>

          {/* 3D Metallic Gold Plating Gradient */}
          <linearGradient id="mkGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFBEA" />
            <stop offset="25%" stopColor="#FDE68A" />
            <stop offset="55%" stopColor="#D6A84B" />
            <stop offset="85%" stopColor="#926315" />
            <stop offset="100%" stopColor="#4F3408" />
          </linearGradient>

          {/* Gold Edge Bevel Gradient */}
          <linearGradient id="mkGoldBevel" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF9DB" />
            <stop offset="50%" stopColor="#EAB308" />
            <stop offset="100%" stopColor="#713F12" />
          </linearGradient>

          {/* Titanium Underlay / Mechanics */}
          <linearGradient id="mkTitanium" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4A5260" />
            <stop offset="45%" stopColor="#252A33" />
            <stop offset="85%" stopColor="#14171C" />
            <stop offset="100%" stopColor="#0B0D10" />
          </linearGradient>

          {/* Repulsor Core Multi-Tier Radial Glow */}
          <radialGradient id="mkRepulsorCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="25%" stopColor="#DCF8FF" />
            <stop offset="60%" stopColor={currentColor.hex} />
            <stop offset="90%" stopColor="#00354E" />
            <stop offset="100%" stopColor="#001824" />
          </radialGradient>

          {/* Drop shadow for 3D armor plate separation */}
          <filter id="plateShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#000000" floodOpacity="0.7" />
          </filter>
        </defs>

        {/* ===================== FOREARM & BRACER ARMOR (LOWER) ===================== */}
        <g id="forearm-group" filter="url(#plateShadow)">
          {/* Main Forearm Body */}
          <path
            d="M 140,490 L 165,610 L 335,610 L 360,490 L 345,450 L 155,450 Z"
            fill="url(#mkCrimson)"
            stroke="#111111"
            strokeWidth="5"
            strokeLinejoin="round"
          />

          {/* Lateral Gold Armor Railings (Left & Right) */}
          <path
            d="M 160,500 L 175,600 L 205,600 L 195,500 Z"
            fill="url(#mkGold)"
            stroke="#111111"
            strokeWidth="3.5"
          />
          <path
            d="M 340,500 L 325,600 L 295,600 L 305,500 Z"
            fill="url(#mkGold)"
            stroke="#111111"
            strokeWidth="3.5"
          />

          {/* Central Power Exhaust Channel with Carbon Mesh */}
          <rect
            x="220"
            y="495"
            width="60"
            height="100"
            rx="6"
            fill="url(#mkTitanium)"
            stroke="#111111"
            strokeWidth="3.5"
          />

          {/* Glowing Vertical Power Rails in Forearm */}
          <line
            x1="238"
            y1="505"
            x2="238"
            y2="585"
            stroke={currentColor.circuit}
            strokeWidth="4"
            strokeLinecap="round"
            className={isAbsorbing || stoneColor ? 'animate-pulse' : ''}
          />
          <line
            x1="262"
            y1="505"
            x2="262"
            y2="585"
            stroke={currentColor.circuit}
            strokeWidth="4"
            strokeLinecap="round"
            className={isAbsorbing || stoneColor ? 'animate-pulse' : ''}
          />

          {/* Forearm Specular Light Highlights */}
          <path d="M 175,465 L 325,465" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* ===================== CARPAL WRIST ARTICULATION ===================== */}
        <g id="wrist-group" filter="url(#plateShadow)">
          {/* Segmented Wrist Arch Plating */}
          <path
            d="M 148,448 C 148,425 352,425 352,448 L 344,475 C 344,455 156,455 156,475 Z"
            fill="url(#mkGold)"
            stroke="#111111"
            strokeWidth="4"
          />
          {/* Hydraulic Wrist Rivets */}
          <circle cx="185" cy="452" r="5" fill="url(#mkTitanium)" stroke="#111111" strokeWidth="2" />
          <circle cx="250" cy="445" r="6" fill="url(#mkTitanium)" stroke="#111111" strokeWidth="2" />
          <circle cx="315" cy="452" r="5" fill="url(#mkTitanium)" stroke="#111111" strokeWidth="2" />
        </g>

        {/* ===================== MAIN PALM CHASSIS (HUMAN PROPORTIONS) ===================== */}
        <g id="palm-group" filter="url(#plateShadow)">
          {/* Central Palm Contoured Armor Base */}
          <path
            d="M 152,430 
               C 130,370 125,330 135,270 
               C 145,250 170,240 195,245 
               L 250,242 
               L 305,245 
               C 330,240 355,250 365,270 
               C 375,330 370,370 348,430 
               Z"
            fill="url(#mkCrimson)"
            stroke="#111111"
            strokeWidth="6"
            strokeLinejoin="round"
          />

          {/* Thenar Muscle Armor Plate (Base of Thumb / Left) */}
          <path
            d="M 136,285 
               C 120,335 130,395 170,418 
               C 165,370 152,325 136,285 Z"
            fill="url(#mkCrimsonShadow)"
            stroke="#111111"
            strokeWidth="3.5"
          />
          <path
            d="M 145,305 C 135,340 142,380 165,405"
            stroke="url(#mkGoldBevel)"
            strokeWidth="2.5"
            fill="none"
          />

          {/* Hypothenar Muscle Armor Plate (Outer Pinky Edge / Right) */}
          <path
            d="M 364,285 
               C 380,335 370,395 330,418 
               C 335,370 348,325 364,285 Z"
            fill="url(#mkCrimsonShadow)"
            stroke="#111111"
            strokeWidth="3.5"
          />
          <path
            d="M 355,305 C 365,340 358,380 335,405"
            stroke="url(#mkGoldBevel)"
            strokeWidth="2.5"
            fill="none"
          />

          {/* Upper Palm Metacarpal Arch Plate (Under knuckles) */}
          <path
            d="M 175,248 L 325,248 L 315,280 L 185,280 Z"
            fill="url(#mkGold)"
            stroke="#111111"
            strokeWidth="3.5"
          />
        </g>

        {/* ===================== FIVE ARTICULATED FINGERS ===================== */}

        {/* --- 1. THUMB (Radial side / Left, natural human opposable angle) --- */}
        <g
          id="thumb-group"
          filter="url(#plateShadow)"
          className={`transition-all duration-700 ease-out origin-[140px_320px] ${
            isAbsorbing ? 'rotate-[28deg] translate-x-4 -translate-y-2' : 'rotate-0'
          }`}
        >
          {/* Thumb Saddle Base (Emerges smoothly from the thenar side of palm) */}
          <path
            d="M 135,320 L 85,285 L 62,250 L 90,235 L 122,275 L 140,295 Z"
            fill="url(#mkCrimson)"
            stroke="#111111"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Thumb Saddle Gold Reinforcement */}
          <path d="M 85,285 L 72,255 L 90,245 L 110,278 Z" fill="url(#mkGold)" stroke="#111111" strokeWidth="2.5" />

          {/* Thumb Metacarpal/Phalanx Dual Hinge (Gold Pivot) */}
          <circle cx="80" cy="255" r="14" fill="url(#mkGold)" stroke="#111111" strokeWidth="3.5" />
          <circle cx="80" cy="255" r="7" fill="url(#mkTitanium)" stroke="#111111" strokeWidth="2" />

          {/* Distal Thumb Phalanx (Armored tip angled toward palm) */}
          <path
            d="M 68,245 L 38,205 C 34,190 48,175 64,185 L 94,228 Z"
            fill="url(#mkCrimsonHighlight)"
            stroke="#111111"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {/* Golden Thumb Tip Bevel & Sensor Pad */}
          <path
            d="M 44,198 C 40,188 52,180 62,186 L 75,204 L 56,212 Z"
            fill="url(#mkGold)"
            stroke="#111111"
            strokeWidth="2.5"
          />
        </g>

        {/* --- 2. INDEX FINGER (Second from left, 3 phalanxes + knuckles) --- */}
        <g
          id="index-group"
          filter="url(#plateShadow)"
          className={`transition-all duration-700 ease-out origin-[185px_245px] ${
            isAbsorbing ? 'scale-y-[0.78] translate-y-6 rotate-3' : 'scale-y-100'
          }`}
        >
          {/* Proximal Phalanx */}
          <path
            d="M 166,245 L 160,175 L 195,170 L 199,245 Z"
            fill="url(#mkCrimson)"
            stroke="#111111"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <line x1="180" y1="240" x2="178" y2="180" stroke="url(#mkGoldBevel)" strokeWidth="2.5" />

          {/* Middle Knuckle Hinge */}
          <circle cx="178" cy="172" r="13" fill="url(#mkGold)" stroke="#111111" strokeWidth="3" />
          <circle cx="178" cy="172" r="6" fill="url(#mkTitanium)" />

          {/* Intermediate Phalanx */}
          <path
            d="M 163,168 L 160,115 L 192,112 L 194,168 Z"
            fill="url(#mkCrimsonHighlight)"
            stroke="#111111"
            strokeWidth="4"
          />

          {/* Distal Knuckle Hinge */}
          <circle cx="176" cy="113" r="10" fill="url(#mkGold)" stroke="#111111" strokeWidth="2.5" />

          {/* Distal Fingertip Phalanx */}
          <path
            d="M 162,110 L 165,72 C 166,60 186,60 188,72 L 191,110 Z"
            fill="url(#mkGold)"
            stroke="#111111"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <line x1="176" y1="74" x2="176" y2="104" stroke="#FFF" strokeWidth="2" opacity="0.6" strokeLinecap="round" />
        </g>

        {/* --- 3. MIDDLE FINGER (Tallest, centered directly above repulsor) --- */}
        <g
          id="middle-group"
          filter="url(#plateShadow)"
          className={`transition-all duration-700 ease-out origin-[250px_242px] ${
            isAbsorbing ? 'scale-y-[0.75] translate-y-8' : 'scale-y-100'
          }`}
        >
          {/* Proximal Phalanx */}
          <path
            d="M 230,242 L 226,162 L 274,162 L 270,242 Z"
            fill="url(#mkCrimson)"
            stroke="#111111"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <line x1="250" y1="238" x2="250" y2="168" stroke="url(#mkGoldBevel)" strokeWidth="3" />

          {/* Middle Knuckle Hinge */}
          <circle cx="250" cy="162" r="15" fill="url(#mkGold)" stroke="#111111" strokeWidth="3.5" />
          <circle cx="250" cy="162" r="7" fill="url(#mkTitanium)" />

          {/* Intermediate Phalanx */}
          <path
            d="M 229,158 L 227,98 L 273,98 L 271,158 Z"
            fill="url(#mkCrimsonHighlight)"
            stroke="#111111"
            strokeWidth="4.5"
          />

          {/* Distal Knuckle Hinge */}
          <circle cx="250" cy="98" r="11" fill="url(#mkGold)" stroke="#111111" strokeWidth="3" />

          {/* Distal Fingertip Phalanx (Tallest point of gauntlet) */}
          <path
            d="M 230,95 L 233,48 C 235,32 265,32 267,48 L 270,95 Z"
            fill="url(#mkGold)"
            stroke="#111111"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <line x1="250" y1="50" x2="250" y2="90" stroke="#FFF" strokeWidth="2.5" opacity="0.7" strokeLinecap="round" />
        </g>

        {/* --- 4. RING FINGER (Between middle and pinky, slightly shorter than middle) --- */}
        <g
          id="ring-group"
          filter="url(#plateShadow)"
          className={`transition-all duration-700 ease-out origin-[315px_245px] ${
            isAbsorbing ? 'scale-y-[0.78] translate-y-6 -rotate-3' : 'scale-y-100'
          }`}
        >
          {/* Proximal Phalanx */}
          <path
            d="M 301,245 L 305,175 L 340,170 L 334,245 Z"
            fill="url(#mkCrimson)"
            stroke="#111111"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <line x1="320" y1="240" x2="322" y2="180" stroke="url(#mkGoldBevel)" strokeWidth="2.5" />

          {/* Middle Knuckle Hinge */}
          <circle cx="322" cy="172" r="13" fill="url(#mkGold)" stroke="#111111" strokeWidth="3" />
          <circle cx="322" cy="172" r="6" fill="url(#mkTitanium)" />

          {/* Intermediate Phalanx */}
          <path
            d="M 306,168 L 308,115 L 340,112 L 337,168 Z"
            fill="url(#mkCrimsonHighlight)"
            stroke="#111111"
            strokeWidth="4"
          />

          {/* Distal Knuckle Hinge */}
          <circle cx="324" cy="113" r="10" fill="url(#mkGold)" stroke="#111111" strokeWidth="2.5" />

          {/* Distal Fingertip Phalanx */}
          <path
            d="M 309,110 L 312,74 C 314,62 334,62 335,74 L 338,110 Z"
            fill="url(#mkGold)"
            stroke="#111111"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <line x1="324" y1="76" x2="324" y2="104" stroke="#FFF" strokeWidth="2" opacity="0.6" strokeLinecap="round" />
        </g>

        {/* --- 5. PINKY FINGER (Ulnar side / Right, shortest, graceful inward curve) --- */}
        <g
          id="pinky-group"
          filter="url(#plateShadow)"
          className={`transition-all duration-700 ease-out origin-[358px_255px] ${
            isAbsorbing ? 'scale-y-[0.82] translate-y-4 -rotate-6' : 'scale-y-100'
          }`}
        >
          {/* Proximal Phalanx */}
          <path
            d="M 346,255 L 354,198 L 386,195 L 376,255 Z"
            fill="url(#mkCrimson)"
            stroke="#111111"
            strokeWidth="4"
            strokeLinejoin="round"
          />

          {/* Middle Knuckle Hinge */}
          <circle cx="370" cy="196" r="11" fill="url(#mkGold)" stroke="#111111" strokeWidth="2.5" />
          <circle cx="370" cy="196" r="5" fill="url(#mkTitanium)" />

          {/* Intermediate Phalanx */}
          <path
            d="M 356,192 L 362,145 L 388,142 L 384,192 Z"
            fill="url(#mkCrimsonHighlight)"
            stroke="#111111"
            strokeWidth="3.5"
          />

          {/* Distal Knuckle Hinge */}
          <circle cx="375" cy="143" r="8" fill="url(#mkGold)" stroke="#111111" strokeWidth="2" />

          {/* Distal Fingertip Phalanx */}
          <path
            d="M 364,142 L 368,112 C 370,102 386,102 388,112 L 388,142 Z"
            fill="url(#mkGold)"
            stroke="#111111"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </g>

        {/* ===================== CENTRAL MARK 85 REPULSOR CORE ===================== */}
        <g id="repulsor-group">
          {/* Outer Titanium Housing Bezel with 3D drop shadow */}
          <circle
            cx="250"
            cy="355"
            r="54"
            fill="url(#mkTitanium)"
            stroke="#111111"
            strokeWidth="5"
            filter="url(#plateShadow)"
          />

          {/* Gold Focus Ring with 8 Stark Mounting Bolts */}
          <circle cx="250" cy="355" r="48" fill="none" stroke="url(#mkGold)" strokeWidth="4" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={deg}
                cx={250 + 48 * Math.cos(rad)}
                cy={355 + 48 * Math.sin(rad)}
                r="3"
                fill="#FFF"
                stroke="#111"
                strokeWidth="1"
              />
            );
          })}

          {/* Energy Induction Circuit Channels Radiating to Fingers */}
          <g stroke={currentColor.circuit} strokeWidth="3" strokeLinecap="round" opacity={isAbsorbing || stoneColor ? "1" : "0.55"}>
            {/* Toward Thumb */}
            <path d="M 205,340 C 175,330 155,305 130,265" fill="none" />
            {/* Toward Index */}
            <path d="M 225,310 C 210,280 195,260 180,245" fill="none" />
            {/* Toward Middle */}
            <path d="M 250,300 L 250,245" fill="none" />
            {/* Toward Ring */}
            <path d="M 275,310 C 290,280 305,260 320,245" fill="none" />
            {/* Toward Pinky */}
            <path d="M 295,340 C 325,330 345,305 365,265" fill="none" />
            {/* Toward Forearm */}
            <path d="M 250,410 L 250,445" fill="none" />
          </g>

          {/* Rotating Holographic Aperture Reticle inside Repulsor */}
          <g className="animate-spin-slow origin-[250px_355px]">
            <circle cx="250" cy="355" r="38" fill="none" stroke={currentColor.hex} strokeWidth="1.5" strokeDasharray="16 8 28 6" opacity="0.8" />
          </g>

          {/* Translucent Energy Emitter Core */}
          <circle
            cx="250"
            cy="355"
            r="34"
            fill="url(#mkRepulsorCore)"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            className={isAbsorbing || stoneColor ? 'animate-pulse' : ''}
            filter={currentColor.shadow}
          />

          {/* Hyper-Charged White Core Node */}
          <circle cx="250" cy="355" r="16" fill="#FFFFFF" />
          <polygon
            points="250,336 265,365 235,365"
            fill="none"
            stroke={currentColor.hex}
            strokeWidth="2.5"
          />

          {/* Repulsor Specular Arc Reflection */}
          <path
            d="M 230,340 C 235,330 255,330 268,338"
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
