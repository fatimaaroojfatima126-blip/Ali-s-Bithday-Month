import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import sound from '../utils/audio';

export default function SoundToggle({ className = '' }) {
  const [muted, setMuted] = useState(sound.isMuted());

  const toggleSound = () => {
    const nextState = !muted;
    sound.setMuted(nextState);
    setMuted(nextState);
    if (!nextState) {
      sound.playTone(587.33, 'triangle', 0.15, 0.08);
    }
  };

  return (
    <button
      onClick={toggleSound}
      className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#241714]/90 border border-[#C69A45] shadow-scrapbook backdrop-blur-md transition-all hover:scale-105 active:scale-95 select-none font-body text-[11px] tracking-wider cursor-pointer text-[#F6EBDD] ${className}`}
      title={muted ? 'Enable Cinematic Audio' : 'Mute Audio'}
    >
      {muted ? (
        <>
          <VolumeX className="w-3.5 h-3.5 text-[#C69A45]/60" />
          <span className="hidden sm:inline font-medium opacity-75">AUDIO: MUTED</span>
        </>
      ) : (
        <>
          <Volume2 className="w-3.5 h-3.5 text-[#C69A45]" />
          <span className="hidden sm:inline font-medium text-[#C69A45]">SOUND FX: ON</span>
        </>
      )}
    </button>
  );
}
