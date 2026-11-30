import React, { useState, useEffect, useRef } from 'react';
import { Music, Pause, Play, Volume2, VolumeX, Volume1 } from 'lucide-react';

/**
 * BackgroundMusic:
 * Controls the romantic background music:
 * - "Jogi" (Shaadi Mein Zaroor Aana) - YouTube ID: HexFqifusOk
 * - Local audio file fallback: './jogi.mp3' or './music.mp3'
 * 
 * Features:
 * - Direct user-gesture trigger bypassing browser autoplay limits.
 * - Continuous playback across all scenes without restarting.
 * - Pauses automatically during Stone 04 blackout.
 * - Resumes on restart.
 * - Minimal aesthetic Canva scrapbook control with volume slider.
 */

const YOUTUBE_ID = 'HexFqifusOk';
const LOCAL_AUDIO_FILE = `${import.meta.env.BASE_URL}jogi.mp3`;

export default function BackgroundMusic({
  shouldPlay = false,
  isBlackout = false,
  className = '',
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(80); // 0 to 100
  const [isMuted, setIsMuted] = useState(false);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const [hasLocalFile, setHasLocalFile] = useState(false);

  const iframeRef = useRef(null);
  const audioRef = useRef(null);

  // Check if local jogi.mp3 audio file exists
  useEffect(() => {
    fetch(LOCAL_AUDIO_FILE, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.includes('audio')) {
          setHasLocalFile(true);
        } else {
          setHasLocalFile(false);
        }
      })
      .catch(() => {
        setHasLocalFile(false);
      });
  }, []);

  // Send command to YouTube IFrame via postMessage
  const sendYtCommand = (func, args = []) => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      try {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({
            event: 'command',
            func: func,
            args: args,
          }),
          '*'
        );
      } catch {}
    }
  };

  const playMusic = () => {
    if (hasLocalFile && audioRef.current) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      sendYtCommand('unMute');
      sendYtCommand('setVolume', [isMuted ? 0 : volume]);
      sendYtCommand('playVideo');
      setIsPlaying(true);
    }
  };

  const pauseMusic = () => {
    if (hasLocalFile && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      sendYtCommand('pauseVideo');
      setIsPlaying(false);
    }
  };

  // Synchronize playback state
  useEffect(() => {
    if (isBlackout) {
      pauseMusic();
      return;
    }

    if (shouldPlay) {
      playMusic();
    } else {
      pauseMusic();
    }
  }, [shouldPlay, isBlackout, hasLocalFile]);

  // Synchronize volume
  useEffect(() => {
    if (hasLocalFile && audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume / 100;
    } else {
      if (isMuted) {
        sendYtCommand('mute');
      } else {
        sendYtCommand('unMute');
        sendYtCommand('setVolume', [volume]);
      }
    }
  }, [volume, isMuted, hasLocalFile]);

  const togglePlay = () => {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e) => {
    const newVol = parseInt(e.target.value, 10);
    setVolume(newVol);
    if (isMuted) setIsMuted(false);
  };

  return (
    <>
      {/* YouTube Embedded Audio Player for "Jogi" */}
      <iframe
        ref={iframeRef}
        id="youtube-audio-player"
        title="Jogi Background Music"
        src={`https://www.youtube.com/embed/${YOUTUBE_ID}?enablejsapi=1&autoplay=0&loop=1&playlist=${YOUTUBE_ID}&controls=0&playsinline=1`}
        allow="autoplay"
        className="w-[1px] h-[1px] opacity-0 pointer-events-none fixed -left-[9999px] -top-[9999px]"
      />

      {/* Local MP3 Audio Element */}
      {hasLocalFile && (
        <audio
          ref={audioRef}
          src={LOCAL_AUDIO_FILE}
          loop
          preload="auto"
          className="hidden"
        />
      )}

      {/* Aesthetic Canva Scrapbook Music Control Widget */}
      <div className={`fixed top-4 left-4 z-50 flex items-center gap-2 select-none ${className}`}>
        <div className="relative flex items-center bg-[#241714]/90 backdrop-blur-md border border-[#C69A45] rounded-full p-1.5 shadow-scrapbook text-[#F6EBDD]">
          {/* Play / Pause Toggle Button */}
          <button
            onClick={togglePlay}
            className="w-8 h-8 rounded-full bg-[#751D2A] hover:bg-[#A61924] text-[#F6EBDD] border border-[#C69A45]/60 flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
            title={isPlaying ? 'Pause Jogi' : 'Play Jogi'}
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-[#F6EBDD]" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-[#F6EBDD] translate-x-0.5" />
            )}
          </button>

          {/* Track Info with Equalizer Wave Animation */}
          <div
            className="px-2.5 flex items-center gap-2 cursor-pointer"
            onClick={() => setShowVolumeSlider(!showVolumeSlider)}
          >
            <div className="flex items-center gap-1.5">
              <Music className={`w-3.5 h-3.5 text-[#C69A45] ${isPlaying ? 'animate-bounce' : 'opacity-60'}`} />
              <span className="font-serif-display text-xs tracking-wider text-[#F6EBDD] whitespace-nowrap">
                Jogi
              </span>
            </div>

            {/* Equalizer Waves */}
            {isPlaying && (
              <div className="flex items-end gap-0.5 h-3 w-3.5">
                <span className="w-0.5 bg-[#C69A45] h-full animate-pulse" />
                <span className="w-0.5 bg-[#C69A45] h-2/3 animate-ping" />
                <span className="w-0.5 bg-[#C69A45] h-4/5 animate-pulse" />
              </div>
            )}
          </div>

          {/* Volume Button */}
          <button
            onClick={toggleMute}
            onMouseEnter={() => setShowVolumeSlider(true)}
            className="p-1.5 rounded-full hover:bg-white/10 text-[#C69A45] transition-colors cursor-pointer"
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4 text-neutral-400" />
            ) : volume < 50 ? (
              <Volume1 className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>

          {/* Expandable Volume Slider on Hover/Click */}
          {showVolumeSlider && (
            <div
              onMouseLeave={() => setShowVolumeSlider(false)}
              className="absolute left-full ml-2 flex items-center gap-2 px-3 py-2 bg-[#241714]/95 border border-[#C69A45] rounded-full shadow-scrapbook animate-fade-in"
            >
              <input
                type="range"
                min="0"
                max="100"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-20 accent-[#C69A45] cursor-pointer h-1.5 bg-[#1C1416] rounded-lg"
              />
              <span className="text-[10px] font-body font-semibold text-[#C69A45] min-w-6">
                {isMuted ? '0%' : `${volume}%`}
              </span>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
