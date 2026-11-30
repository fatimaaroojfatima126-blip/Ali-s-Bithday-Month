import React from 'react';

/**
 * EnergyStone:
 * Jewel-faceted energy stone with golden metallic bezels,
 * floating motion, draggable and tap-to-insert support.
 */
export default function EnergyStone({
  color = 'purple',
  label = 'ENERGY CORE',
  number = 1,
  onSelect = () => {},
  isDraggable = true,
  className = '',
}) {
  const colorConfigs = {
    purple: {
      primary: '#9333EA',
      secondary: '#7E22CE',
      highlight: '#F3E8FF',
      shadow: '#581C87',
      glow: 'rgba(147, 51, 234, 0.6)',
      border: '#C084FC',
      badge: 'POWER • MONTH',
    },
    red: {
      primary: '#A61924',
      secondary: '#751D2A',
      highlight: '#FEE2E2',
      shadow: '#480D16',
      glow: 'rgba(166, 25, 36, 0.6)',
      border: '#F87171',
      badge: 'REALITY • LETTER',
    },
    gold: {
      primary: '#C69A45',
      secondary: '#926315',
      highlight: '#FEF9C3',
      shadow: '#4F3408',
      glow: 'rgba(198, 154, 69, 0.65)',
      border: '#FDE047',
      badge: 'SOUL • ARMOR',
    },
    blue: {
      primary: '#00CFFF',
      secondary: '#0284C7',
      highlight: '#E0F2FE',
      shadow: '#0C4A6E',
      glow: 'rgba(0, 207, 255, 0.7)',
      border: '#67E8F9',
      badge: 'SPACE • OVERLOAD',
    },
  };

  const config = colorConfigs[color] || colorConfigs.purple;

  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', color);
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      onClick={onSelect}
      draggable={isDraggable}
      onDragStart={handleDragStart}
      className={`relative flex flex-col items-center cursor-grab active:cursor-grabbing select-none group ${className}`}
      title={`Stone 0${number}: ${config.badge} — Drag or Tap to Place in Palm`}
    >
      {/* Floating Aura */}
      <div
        className="absolute -inset-3 rounded-full filter blur-xl opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 pointer-events-none"
        style={{ backgroundColor: config.glow }}
      />

      {/* Illustrated Faceted Gemstone SVG */}
      <div className="relative w-18 h-22 sm:w-22 sm:h-26 animate-float">
        <svg
          viewBox="0 0 120 140"
          className="w-full h-full drop-shadow-[0_6px_12px_rgba(36,23,20,0.5)] transform group-hover:scale-105 transition-transform"
        >
          <defs>
            <linearGradient id={`gradTop_${color}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={config.highlight} />
              <stop offset="60%" stopColor={config.primary} />
            </linearGradient>

            <linearGradient id={`gradLeft_${color}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={config.primary} />
              <stop offset="100%" stopColor={config.secondary} />
            </linearGradient>

            <linearGradient id={`gradRight_${color}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={config.secondary} />
              <stop offset="100%" stopColor={config.shadow} />
            </linearGradient>
          </defs>

          {/* Facets */}
          <polygon
            points="60,12 95,36 60,56 25,36"
            fill={`url(#gradTop_${color})`}
            stroke="#241714"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          <polygon
            points="25,36 60,56 60,105 10,65"
            fill={`url(#gradLeft_${color})`}
            stroke="#241714"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          <polygon
            points="95,36 60,56 60,105 110,65"
            fill={`url(#gradRight_${color})`}
            stroke="#241714"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          <polygon
            points="10,65 60,105 60,128"
            fill={config.secondary}
            stroke="#241714"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          <polygon
            points="110,65 60,105 60,128"
            fill={config.shadow}
            stroke="#241714"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Light gleam */}
          <polygon points="52,24 68,24 60,44" fill="#FFFFFF" opacity="0.6" />
        </svg>
      </div>

      {/* Stone Label */}
      <div className="mt-1.5 text-center pointer-events-none">
        <span
          className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-body font-bold tracking-widest text-[#241714] uppercase shadow-sm"
          style={{ backgroundColor: config.border }}
        >
          STONE 0{number}
        </span>
        <span className="block font-classic italic text-xs text-[#F6EBDD]/80 mt-0.5">
          {label}
        </span>
      </div>

      {/* Tap hint */}
      <div className="mt-0.5">
        <span className="text-[10px] font-body text-[#C69A45] tracking-wider uppercase opacity-80 group-hover:opacity-100">
          TAP OR DRAG TO PALM
        </span>
      </div>
    </div>
  );
}
