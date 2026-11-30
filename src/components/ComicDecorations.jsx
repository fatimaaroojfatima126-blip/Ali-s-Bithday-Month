import React from 'react';
import { Heart, Sparkles, Star } from 'lucide-react';

/**
 * Handcrafted Scrapbook Decorations: Washi Tapes, Vintage Stamps, Wax Seals & Foil Badges
 */

export function WashiTape({ className = '', color = 'gold', rotation = '-2deg', label = '' }) {
  const colorMap = {
    gold: 'bg-[#C69A45]/80 text-[#241714] border-y border-[#926315]/40',
    burgundy: 'bg-[#751D2A]/85 text-[#F6EBDD] border-y border-[#3F060A]/40',
    cream: 'bg-[#F6EBDD]/90 text-[#241714] border-y border-[#C69A45]/50 shadow-sm',
    dark: 'bg-[#241714]/85 text-[#C69A45] border-y border-[#C69A45]/30',
  };

  return (
    <div
      className={`h-6 px-4 text-[10px] font-body font-medium tracking-widest uppercase flex items-center justify-center pointer-events-none select-none z-20 shadow-sm ${colorMap[color] || colorMap.gold} ${className}`}
      style={{
        transform: `rotate(${rotation})`,
        clipPath: 'polygon(2% 0%, 98% 0%, 100% 100%, 0% 100%)',
      }}
    >
      <span className="opacity-80 text-[9px]">{label || 'STARK ARCHIVE • DEC 2026'}</span>
    </div>
  );
}

export function VintagePostageStamp({ title = 'STARK', value = '28.12', variant = 'gold', className = '' }) {
  const variants = {
    gold: 'bg-[#F6EBDD] text-[#751D2A] border-2 border-dashed border-[#C69A45]',
    burgundy: 'bg-[#751D2A] text-[#F6EBDD] border-2 border-dashed border-[#C69A45]',
    dark: 'bg-[#241714] text-[#C69A45] border-2 border-dashed border-[#C69A45]',
  };

  return (
    <div
      className={`inline-flex flex-col items-center justify-center px-3 py-1.5 rounded-sm select-none shadow-md transform -rotate-3 ${variants[variant] || variants.gold} ${className}`}
    >
      <span className="text-[8px] font-body font-bold tracking-widest uppercase opacity-75">{title}</span>
      <span className="text-xs font-serif-display font-bold leading-tight">{value}</span>
    </div>
  );
}

export function WaxSealBadge({ text = 'A', className = '' }) {
  return (
    <div
      className={`relative inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-[#A61924] via-[#751D2A] to-[#480D16] border-2 border-[#C69A45] shadow-[0_4px_10px_rgba(36,23,20,0.6)] select-none ${className}`}
      title="Stark Industries Wax Seal"
    >
      <div className="w-9 h-9 rounded-full border border-dashed border-[#C69A45]/60 flex items-center justify-center">
        <span className="font-serif-display text-lg text-[#F6EBDD] font-black">{text}</span>
      </div>
    </div>
  );
}

export function EditorialTag({ text = "CLASSIFIED", className = "" }) {
  return (
    <div className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#241714] border border-[#C69A45]/50 text-[#C69A45] text-[10px] font-body tracking-widest uppercase shadow-sm ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-[#C69A45]" />
      <span>{text}</span>
    </div>
  );
}

export function HeartSticker({ className = "" }) {
  return (
    <div className={`inline-flex items-center justify-center p-2 rounded-full bg-[#751D2A] border border-[#C69A45] shadow-md ${className}`}>
      <Heart className="w-4 h-4 text-[#F6EBDD] fill-[#F6EBDD]" />
    </div>
  );
}

export function StarburstBadge({ text = "VIP", className = "" }) {
  return (
    <div className={`relative inline-flex items-center justify-center w-12 h-12 select-none ${className}`}>
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm">
        <polygon
          points="50,0 63,26 90,13 80,40 100,60 72,66 76,96 50,80 24,96 28,66 0,60 20,40 10,13 37,26"
          fill="#C69A45"
          stroke="#751D2A"
          strokeWidth="2"
        />
      </svg>
      <span className="absolute font-display text-[11px] text-[#241714] font-bold tracking-wider transform -rotate-6">
        {text}
      </span>
    </div>
  );
}
