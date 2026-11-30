import React from 'react';

export default function ArcReactor({ size = 'md', className = '', active = true, onClick = null, pulse = true }) {
  const sizeMap = {
    sm: 'w-16 h-16',
    md: 'w-28 h-28',
    lg: 'w-44 h-44',
    xl: 'w-60 h-60',
  };

  const dim = sizeMap[size] || sizeMap.md;

  return (
    <div 
      onClick={onClick}
      className={`relative ${dim} select-none ${onClick ? 'cursor-pointer hover:scale-105 transition-transform' : ''} ${className}`}
      title="Stark Mark 85 Arc Reactor"
    >
      {/* Outer ambient blue glow */}
      {active && (
        <div className={`absolute inset-0 rounded-full bg-[#00CFFF]/25 filter blur-xl ${pulse ? 'animate-arc-pulse' : ''}`} />
      )}

      {/* Main SVG Graphic */}
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full relative z-10 drop-shadow-[0_0_15px_rgba(0,207,255,0.7)]"
      >
        <defs>
          {/* Radial glow gradient */}
          <radialGradient id="arcCoreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="40%" stopColor="#80E8FF" stopOpacity="0.9" />
            <stop offset="80%" stopColor="#00CFFF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#044366" stopOpacity="0" />
          </radialGradient>

          {/* Gold metallic ring gradient */}
          <linearGradient id="goldRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF2A7" />
            <stop offset="35%" stopColor="#D6A84B" />
            <stop offset="70%" stopColor="#8C6619" />
            <stop offset="100%" stopColor="#E5C16C" />
          </linearGradient>

          {/* Copper coil gradient */}
          <linearGradient id="copperCoil" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E27236" />
            <stop offset="50%" stopColor="#FF9D66" />
            <stop offset="100%" stopColor="#87350F" />
          </linearGradient>

          {/* Outer chassis dark titanium */}
          <linearGradient id="chassisDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2A2E35" />
            <stop offset="50%" stopColor="#121417" />
            <stop offset="100%" stopColor="#3A3F48" />
          </linearGradient>
        </defs>

        {/* Outer Inked Border / Comic Ring */}
        <circle cx="100" cy="100" r="94" fill="none" stroke="#111111" strokeWidth="6" />
        <circle cx="100" cy="100" r="91" fill="url(#chassisDark)" stroke="url(#goldRing)" strokeWidth="3" />

        {/* 10 Stark Heat Dissipation Copper Coils */}
        {[...Array(10)].map((_, i) => {
          const angle = (i * 36) * (Math.PI / 180);
          const x = 100 + 74 * Math.cos(angle);
          const y = 100 + 74 * Math.sin(angle);
          return (
            <g key={i} transform={`rotate(${i * 36} 100 100)`}>
              <rect
                x="93"
                y="16"
                width="14"
                height="18"
                rx="3"
                fill="url(#copperCoil)"
                stroke="#111111"
                strokeWidth="1.5"
              />
              <line x1="96" y1="20" x2="96" y2="30" stroke="#FFF" strokeWidth="1" opacity="0.6" />
              <line x1="104" y1="20" x2="104" y2="30" stroke="#87350F" strokeWidth="1" />
            </g>
          );
        })}

        {/* Middle Metallic Ring */}
        <circle cx="100" cy="100" r="64" fill="#0D1117" stroke="#111111" strokeWidth="3" />
        <circle cx="100" cy="100" r="60" fill="none" stroke="url(#goldRing)" strokeWidth="2.5" />

        {/* Rotating Tech HUD Segments */}
        <g className="animate-spin-slow origin-center">
          <circle cx="100" cy="100" r="54" fill="none" stroke="#00CFFF" strokeWidth="1.5" strokeDasharray="18 10 32 8" opacity="0.8" />
          <circle cx="100" cy="100" r="48" fill="none" stroke="#D6A84B" strokeWidth="1" strokeDasharray="10 20 40 15" opacity="0.7" />
        </g>

        {/* Core Electric Ring with Reverse Rotation */}
        <g className="animate-spin-reverse origin-center">
          <polygon
            points="100,60 134,120 66,120"
            fill="none"
            stroke="#00CFFF"
            strokeWidth="3.5"
            strokeLinejoin="round"
            opacity="0.95"
          />
          <polygon
            points="100,140 134,80 66,80"
            fill="none"
            stroke="#00CFFF"
            strokeWidth="2"
            strokeLinejoin="round"
            opacity="0.5"
          />
        </g>

        {/* Translucent Energy Emitter Core */}
        <circle cx="100" cy="100" r="38" fill="url(#arcCoreGlow)" />
        <circle cx="100" cy="100" r="26" fill="#00CFFF" opacity="0.4" />

        {/* Inner Star / Reactor Nodes */}
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <line
            key={deg}
            x1="100"
            y1="100"
            x2={100 + 34 * Math.cos((deg * Math.PI) / 180)}
            y2={100 + 34 * Math.sin((deg * Math.PI) / 180)}
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.85"
          />
        ))}

        {/* Hyper-white core center */}
        <circle cx="100" cy="100" r="16" fill="#FFFFFF" stroke="#00CFFF" strokeWidth="2" />
        <circle cx="100" cy="100" r="8" fill="#FFFFFF" />

        {/* Inked comic line highlights */}
        <circle cx="100" cy="100" r="94" fill="none" stroke="#111111" strokeWidth="3" strokeDasharray="120 20 30 10" />
      </svg>
    </div>
  );
}
