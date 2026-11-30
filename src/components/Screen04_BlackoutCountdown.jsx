import React, { useState, useEffect } from 'react';
import ArcReactor from './ArcReactor';
import PersonalLetterView from './PersonalLetterView';
import sound from '../utils/audio';
import { RotateCcw, BookOpen, Clock, Heart } from 'lucide-react';

export default function Screen04_BlackoutCountdown({ onRestart }) {
  const [lineVisible, setLineVisible] = useState(0);
  const [showLetterModal, setShowLetterModal] = useState(false);

  // Exact target: 2026-12-28 00:00:00 Pakistan Standard Time (Asia/Karachi, UTC+5)
  const TARGET_TIMESTAMP = new Date('2026-12-28T00:00:00+05:00').getTime();

  const calculateTimeLeft = () => {
    const now = Date.now();
    const difference = TARGET_TIMESTAMP - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      arrived: false,
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    sound.resume();
    sound.playArcReactorHeartbeat();

    const t1 = setTimeout(() => {
      setLineVisible(1);
      sound.playTone(380, 'sine', 0.2);
    }, 1800);

    const t2 = setTimeout(() => {
      setLineVisible(2);
      sound.playTone(460, 'triangle', 0.25);
    }, 3400);

    const t3 = setTimeout(() => {
      setLineVisible(3);
      sound.playTone(580, 'sine', 0.3);
    }, 4900);

    const t4 = setTimeout(() => {
      setLineVisible(4);
      sound.playIdentityVerified();
    }, 6400);

    const t5 = setTimeout(() => {
      setLineVisible(5);
    }, 7800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, []);

  const handleArcClick = () => {
    sound.playArcReactorHeartbeat();
    sound.playTone(880, 'sine', 0.15);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-between p-4 sm:p-8 bg-[#181012] bg-riso-dots-dark text-[#F6EBDD] select-none overflow-x-hidden">
      {/* Soft Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#241714]/80 via-transparent to-[#181012] pointer-events-none" />

      {/* Central Jewel Arc Reactor */}
      <div className="my-auto flex flex-col items-center justify-center text-center max-w-2xl mx-auto py-6 z-20">
        <div className="my-4">
          <ArcReactor
            size="lg"
            active={true}
            pulse={true}
            onClick={handleArcClick}
            className="hover:scale-105 transition-transform"
          />
        </div>

        {/* Sequential Editorial Reveals */}
        <div className="space-y-4 min-h-48 flex flex-col items-center justify-center">
          {/* Line 1 */}
          {lineVisible >= 1 && (
            <div className="animate-fade-in">
              <span className="font-serif-display text-2xl sm:text-4xl text-[#E9D7C0] tracking-tight">
                SORRY, YOU'RE OUT OF STONES!
              </span>
            </div>
          )}

          {/* Line 2 */}
          {lineVisible >= 2 && (
            <div className="animate-fade-in px-5 py-2 rounded-2xl bg-[#241714]/90 border border-[#C69A45]/40 shadow-scrapbook">
              <p className="font-body text-sm sm:text-lg text-[#C69A45] tracking-widest uppercase font-semibold">
                YOUR STONES WILL REFILL ON 28 DECEMBER.
              </p>
            </div>
          )}

          {/* Line 3 */}
          {lineVisible >= 3 && (
            <div className="animate-fade-in flex items-center justify-center gap-2 pt-1">
              <span className="font-serif-display text-3xl sm:text-5xl text-[#F6EBDD] tracking-tight">
                SEE YOU ON 28.12
              </span>
              <Heart className="w-7 h-7 sm:w-9 sm:h-9 text-[#A61924] fill-[#A61924] animate-pulse" />
            </div>
          )}

          {/* Line 4 */}
          {lineVisible >= 4 && (
            <div className="animate-fade-in pt-1">
              <div className="inline-block px-4 py-1 rounded-full bg-[#751D2A] border border-[#C69A45]/50 text-[#F6EBDD] font-body text-xs tracking-widest uppercase shadow">
                STARK INDUSTRIES — TO BE CONTINUED...
              </div>
            </div>
          )}
        </div>

        {/* Dynamic Countdown Section */}
        {lineVisible >= 5 && (
          <div className="mt-8 pt-6 w-full max-w-lg border-t border-[#C69A45]/20 animate-fade-in">
            <div className="flex flex-col items-center justify-center gap-1 mb-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C69A45]" />
                <h3 className="font-body text-xs sm:text-sm tracking-widest text-[#C69A45] font-semibold uppercase">
                  COUNTDOWN TO 28 DECEMBER 2026
                </h3>
              </div>
              <span className="text-[10px] font-classic italic text-[#F6EBDD]/60 tracking-wider">
                Pakistan Standard Time (UTC+5)
              </span>
            </div>

            {timeLeft.arrived ? (
              <div className="p-5 rounded-2xl bg-[#751D2A] text-[#F6EBDD] font-serif-display text-2xl sm:text-3xl tracking-wide border border-[#C69A45] animate-bounce text-center shadow-lg">
                THE DAY HAS ARRIVED! HAPPY BIRTHDAY, ALI! ❤️
              </div>
            ) : (
              /* Calendar Cards Grid */
              <div className="grid grid-cols-4 gap-2.5 sm:gap-3.5">
                {[
                  { label: 'DAYS', value: timeLeft.days },
                  { label: 'HOURS', value: timeLeft.hours },
                  { label: 'MINUTES', value: timeLeft.minutes },
                  { label: 'SECONDS', value: timeLeft.seconds },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 sm:p-4 rounded-2xl paper-cream text-[#241714] border border-[#C69A45]/70 shadow-scrapbook flex flex-col items-center justify-center"
                  >
                    <span className="font-serif-display text-3xl sm:text-4xl text-[#751D2A] leading-none">
                      {String(item.value).padStart(2, '0')}
                    </span>
                    <span className="font-body text-[9px] sm:text-[10px] text-[#241714]/70 font-semibold tracking-wider mt-1.5 uppercase">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Action buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <button
                onClick={() => {
                  sound.playTone(550, 'sine', 0.15);
                  setShowLetterModal(true);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#751D2A] hover:bg-[#A61924] text-[#F6EBDD] font-body text-xs sm:text-sm font-semibold tracking-wider border border-[#C69A45] shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4 text-[#C69A45]" />
                <span>RE-READ PERSONAL LETTER</span>
              </button>

              <button
                onClick={() => {
                  sound.playTone(440, 'triangle', 0.15);
                  onRestart();
                }}
                className="px-4 py-2.5 rounded-xl bg-[#241714] hover:bg-[#241714]/80 text-[#F6EBDD]/80 font-body text-xs tracking-wider border border-[#C69A45]/30 hover:border-[#C69A45] transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>RESTART PROTOCOL</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer Branding */}
      <footer className="text-center text-xs font-classic italic text-[#F6EBDD]/50 tracking-wider py-3 z-20">
        Stark Industries • Handcrafted Birthday Scrapbook for Ali ❤️
      </footer>

      {/* Modal for Re-reading the Personal Letter */}
      {showLetterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-3xl my-8">
            <button
              onClick={() => setShowLetterModal(false)}
              className="absolute -top-3 -right-3 z-50 p-2 rounded-full bg-[#751D2A] text-white border border-[#C69A45] shadow-lg hover:scale-110 transition-transform cursor-pointer font-bold text-sm"
              title="Close Letter"
            >
              ✕
            </button>
            <PersonalLetterView onClose={() => setShowLetterModal(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
