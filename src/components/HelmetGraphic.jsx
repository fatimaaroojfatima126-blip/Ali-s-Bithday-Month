import React from 'react';

export default function HelmetGraphic({ className = '', glowEyes = true, size = 'md' }) {
  const sizeMap = {
    sm: 'w-24 h-28',
    md: 'w-44 h-52',
    lg: 'w-64 h-76',
    xl: 'w-80 h-96',
  };

  const dim = sizeMap[size] || sizeMap.md;

  return (
    <div className={`relative ${dim} select-none ${className}`}>
      {/* Eye Glow Backlight */}
      {glowEyes && (
        <div className="absolute top-[38%] left-[24%] right-[24%] h-8 bg-[#00CFFF]/40 filter blur-lg animate-pulse pointer-events-none" />
      )}

      <svg viewBox="0 0 300 360" className="w-full h-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]">
        <defs>
          {/* Crimson Shell Gradient */}
          <linearGradient id="crimsonShell" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C92A38" />
            <stop offset="45%" stopColor="#A61924" />
            <stop offset="85%" stopColor="#5E0F1A" />
            <stop offset="100%" stopColor="#32060B" />
          </linearGradient>

          {/* Crimson Shadow Gradient */}
          <linearGradient id="crimsonShadow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7A131C" />
            <stop offset="100%" stopColor="#2A050B" />
          </linearGradient>

          {/* Metallic Gold Faceplate Gradient */}
          <linearGradient id="goldPlate" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF4B8" />
            <stop offset="30%" stopColor="#E5BE62" />
            <stop offset="70%" stopColor="#B38528" />
            <stop offset="100%" stopColor="#7A5510" />
          </linearGradient>

          {/* Dark Gold Shadow */}
          <linearGradient id="goldShadow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#B38528" />
            <stop offset="100%" stopColor="#5C3F08" />
          </linearGradient>

          {/* Cyan Eye Optics */}
          <radialGradient id="eyeOptics" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="40%" stopColor="#A3F2FF" />
            <stop offset="80%" stopColor="#00CFFF" />
            <stop offset="100%" stopColor="#007F9E" />
          </radialGradient>
        </defs>

        {/* ===================== RED CRANIAL DOME ===================== */}
        {/* Main Cranial Shell Background */}
        <path
          d="M 60,110 C 60,40 100,16 150,16 C 200,16 240,40 240,110 C 240,140 246,170 252,200 C 256,220 250,260 236,290 C 220,320 180,344 150,344 C 120,344 80,320 64,290 C 50,260 44,220 48,200 C 54,170 60,140 60,110 Z"
          fill="url(#crimsonShell)"
          stroke="#111111"
          strokeWidth="6"
          strokeLinejoin="round"
        />

        {/* Cranial Ridge Highlights & Comic Inks */}
        <path
          d="M 100,24 C 120,20 150,20 150,20 C 150,20 180,20 200,24 C 215,50 220,80 220,105 L 80,105 C 80,80 85,50 100,24 Z"
          fill="none"
          stroke="#FF6B78"
          strokeWidth="2.5"
          opacity="0.4"
        />

        {/* Central Crown Crest Plate */}
        <path
          d="M 130,20 L 170,20 L 165,95 L 135,95 Z"
          fill="url(#crimsonShadow)"
          stroke="#111111"
          strokeWidth="4"
        />
        <line x1="150" y1="20" x2="150" y2="92" stroke="#FF8A96" strokeWidth="2" opacity="0.6" />

        {/* Lateral Jaw Armor (Red Outer) */}
        <path
          d="M 48,195 L 80,200 L 74,270 L 46,240 Z"
          fill="url(#crimsonShadow)"
          stroke="#111111"
          strokeWidth="4"
        />
        <path
          d="M 252,195 L 220,200 L 226,270 L 254,240 Z"
          fill="url(#crimsonShadow)"
          stroke="#111111"
          strokeWidth="4"
        />

        {/* Ear Pod Circles (Stark Audio Communications) */}
        <circle cx="50" cy="195" r="14" fill="#B38528" stroke="#111111" strokeWidth="4" />
        <circle cx="50" cy="195" r="7" fill="#111111" />
        <circle cx="250" cy="195" r="14" fill="#B38528" stroke="#111111" strokeWidth="4" />
        <circle cx="250" cy="195" r="7" fill="#111111" />

        {/* ===================== GOLDEN FACEPLATE ===================== */}
        {/* Upper Brow Ridge (Golden) */}
        <path
          d="M 78,110 L 150,85 L 222,110 L 228,145 L 206,140 L 150,126 L 94,140 L 72,145 Z"
          fill="url(#goldPlate)"
          stroke="#111111"
          strokeWidth="5"
          strokeLinejoin="round"
        />

        {/* Main Golden Mask Section (Cheeks, Nose, and Jaw) */}
        <path
          d="M 94,140 L 150,126 L 206,140 L 216,188 L 196,250 L 150,270 L 104,250 L 84,188 Z"
          fill="url(#goldPlate)"
          stroke="#111111"
          strokeWidth="5"
          strokeLinejoin="round"
        />

        {/* Golden Cheek Hollow Shadows (Comic Inking) */}
        <path
          d="M 94,148 L 115,190 L 96,220 L 88,185 Z"
          fill="url(#goldShadow)"
          stroke="#111111"
          strokeWidth="2"
        />
        <path
          d="M 206,148 L 185,190 L 204,220 L 212,185 Z"
          fill="url(#goldShadow)"
          stroke="#111111"
          strokeWidth="2"
        />

        {/* Chin / Jaw Plate (Lower Gold) */}
        <path
          d="M 120,260 L 150,252 L 180,260 L 185,305 L 150,324 L 115,305 Z"
          fill="url(#goldPlate)"
          stroke="#111111"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Chin Inked Lines & Vents */}
        <line x1="135" y1="285" x2="165" y2="285" stroke="#111111" strokeWidth="3" />
        <line x1="140" y1="295" x2="160" y2="295" stroke="#111111" strokeWidth="2.5" />
        <line x1="144" y1="305" x2="156" y2="305" stroke="#111111" strokeWidth="2" />

        {/* Nose Bridge Inked Contour */}
        <polygon points="144,148 156,148 153,195 147,195" fill="url(#goldShadow)" stroke="#111111" strokeWidth="2" />

        {/* ===================== GLOWING CYAN EYE SLITS ===================== */}
        {/* Left Eye Socket Shadow */}
        <polygon points="98,162 138,154 136,174 104,178" fill="#111111" />
        {/* Left Glowing Lens */}
        <polygon
          points="102,164 135,157 133,171 106,174"
          fill={glowEyes ? "url(#eyeOptics)" : "#445566"}
          stroke={glowEyes ? "#00CFFF" : "#223344"}
          strokeWidth="1.5"
          filter={glowEyes ? "drop-shadow(0 0 6px #00CFFF)" : ""}
        />

        {/* Right Eye Socket Shadow */}
        <polygon points="202,162 162,154 164,174 196,178" fill="#111111" />
        {/* Right Glowing Lens */}
        <polygon
          points="198,164 165,157 167,171 194,174"
          fill={glowEyes ? "url(#eyeOptics)" : "#445566"}
          stroke={glowEyes ? "#00CFFF" : "#223344"}
          strokeWidth="1.5"
          filter={glowEyes ? "drop-shadow(0 0 6px #00CFFF)" : ""}
        />

        {/* Eye Brow Slant Inked Cuts */}
        <path d="M 92,158 L 138,150" stroke="#111111" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 208,158 L 162,150" stroke="#111111" strokeWidth="3.5" strokeLinecap="round" />

        {/* Mouth Slit / Lower Faceplate Line */}
        <path d="M 125,242 L 150,248 L 175,242" stroke="#111111" strokeWidth="4" strokeLinecap="round" />

        {/* Comic Inking Halftone Cross-hatching Details */}
        <g stroke="#111111" strokeWidth="1.5" opacity="0.45">
          <line x1="68" y1="80" x2="76" y2="95" />
          <line x1="72" y1="76" x2="80" y2="91" />
          <line x1="228" y1="80" x2="220" y2="95" />
          <line x1="224" y1="76" x2="216" y2="91" />
          <line x1="126" y1="45" x2="132" y2="55" />
          <line x1="168" y1="45" x2="162" y2="55" />
        </g>
      </svg>
    </div>
  );
}
