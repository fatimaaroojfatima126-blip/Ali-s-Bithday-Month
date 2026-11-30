import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import RoboticHand from './RoboticHand';
import EnergyStone from './EnergyStone';
import BirthdayMonthReveal from './BirthdayMonthReveal';
import PersonalLetterView from './PersonalLetterView';
import AliSuitTransformation from './AliSuitTransformation';
import { WashiTape, EditorialTag } from './ComicDecorations';
import sound from '../utils/audio';

export default function Screen03_Stones({ onTriggerBlackout }) {
  const [currentStoneIndex, setCurrentStoneIndex] = useState(1);
  const [isAbsorbing, setIsAbsorbing] = useState(false);
  const [revealedSurprise, setRevealedSurprise] = useState(null); // null | 1 | 2 | 3 | 4
  const [whiteoutFlash, setWhiteoutFlash] = useState(false);

  const stoneConfigs = {
    1: {
      id: 1,
      color: 'purple',
      name: 'POWER CORE',
      label: 'BIRTHDAY MONTH STONE',
      bgGlow: 'rgba(117, 29, 42, 0.25)',
    },
    2: {
      id: 2,
      color: 'red',
      name: 'REALITY CORE',
      label: 'PERSONAL LETTER STONE',
      bgGlow: 'rgba(166, 25, 36, 0.25)',
    },
    3: {
      id: 3,
      color: 'gold',
      name: 'SOUL CORE',
      label: 'STARK ARMOR STONE',
      bgGlow: 'rgba(198, 154, 69, 0.25)',
    },
    4: {
      id: 4,
      color: 'blue',
      name: 'SPACE CORE',
      label: 'FINAL OVERLOAD STONE',
      bgGlow: 'rgba(0, 207, 255, 0.25)',
    },
  };

  const currentStone = stoneConfigs[currentStoneIndex];

  const handlePlaceStone = () => {
    if (isAbsorbing || revealedSurprise) return;

    sound.resume();
    setIsAbsorbing(true);
    sound.playRoboticServo();
    sound.playStoneLock(currentStone.color);

    setTimeout(() => {
      setIsAbsorbing(false);

      if (currentStoneIndex === 1) {
        setRevealedSurprise(1);
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#751D2A', '#A61924', '#C69A45', '#F6EBDD', '#E9D7C0'],
          });
        } catch {}
      } else if (currentStoneIndex === 2) {
        setRevealedSurprise(2);
      } else if (currentStoneIndex === 3) {
        setRevealedSurprise(3);
      } else if (currentStoneIndex === 4) {
        setWhiteoutFlash(true);
        sound.playBlackout();

        setTimeout(() => {
          onTriggerBlackout();
        }, 1300);
      }
    }, 1200);
  };

  const handleNextStone = () => {
    setRevealedSurprise(null);
    setCurrentStoneIndex((prev) => prev + 1);
    sound.playTone(520, 'sine', 0.15);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-between p-4 sm:p-6 bg-[#1C1416] bg-riso-dots overflow-x-hidden select-none">
      {/* Subtle Whiteout Flash on Stone 4 Overload */}
      {whiteoutFlash && (
        <div className="fixed inset-0 bg-[#F6EBDD] z-50 animate-ping opacity-90 pointer-events-none" />
      )}

      {/* Dynamic Background Warm Glow */}
      <div
        className="fixed inset-0 pointer-events-none transition-all duration-1000"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${currentStone.bgGlow} 0%, transparent 70%)`,
        }}
      />

      {/* Scrapbook Header */}
      <header className="relative z-20 w-full max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3 pt-2 pb-3 border-b border-[#C69A45]/30">
        <div className="flex items-center gap-3">
          <EditorialTag text="CLASSIFIED ARCHIVE" />
          <span className="font-handwriting text-lg text-[#F6EBDD] hidden sm:inline">
            Operator: Ali ❤️
          </span>
        </div>

        {/* 4 Stone Progress Indicator Badges */}
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4].map((num) => {
            const isCompleted = num < currentStoneIndex || (num === currentStoneIndex && revealedSurprise !== null);
            const isCurrent = num === currentStoneIndex;

            return (
              <div
                key={num}
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-body text-xs select-none transition-all ${
                  isCompleted
                    ? 'paper-cream text-[#751D2A] border border-[#C69A45] font-bold shadow-sm'
                    : isCurrent
                    ? 'bg-[#751D2A] text-[#F6EBDD] border-2 border-[#C69A45] ring-2 ring-[#C69A45]/40 animate-pulse font-bold'
                    : 'bg-[#241714] text-[#F6EBDD]/40 border border-[#C69A45]/20'
                }`}
                title={`Stone 0${num}`}
              >
                {isCompleted ? '✓' : `0${num}`}
              </div>
            );
          })}
        </div>
      </header>

      {/* Main Interactive Stage */}
      <main className="relative z-20 w-full max-w-4xl mx-auto flex-1 flex flex-col items-center justify-center py-4">
        {revealedSurprise === 1 && (
          <BirthdayMonthReveal onContinue={handleNextStone} />
        )}

        {revealedSurprise === 2 && (
          <PersonalLetterView onContinue={handleNextStone} />
        )}

        {revealedSurprise === 3 && (
          <AliSuitTransformation onContinue={handleNextStone} />
        )}

        {/* When NO surprise is currently active: show the Gauntlet and floating stone */}
        {revealedSurprise === null && (
          <div className="relative w-full flex flex-col items-center">
            {/* Step Label in Handwritten Style */}
            <div className="mb-3 text-center">
              <span className="inline-block px-4 py-1 rounded-full bg-[#241714]/80 text-[#C69A45] font-body text-xs sm:text-sm font-medium tracking-wider border border-[#C69A45]/40 shadow-sm">
                STEP {currentStoneIndex} OF 4 • PLACE {currentStone.name} INTO GAUNTLET
              </span>
            </div>

            {/* Layout: Floating Stone at Top, Hand below */}
            <div className="relative flex flex-col items-center gap-4">
              {/* Floating Stone */}
              <div className="relative z-30 transform hover:scale-105 transition-transform">
                <EnergyStone
                  color={currentStone.color}
                  label={currentStone.label}
                  number={currentStone.id}
                  onSelect={handlePlaceStone}
                  isDraggable={true}
                />
              </div>

              {/* Hand */}
              <div className="relative z-20">
                <RoboticHand
                  stoneColor={isAbsorbing ? currentStone.color : null}
                  activeStone={currentStone}
                  onStonePlaced={handlePlaceStone}
                  isAbsorbing={isAbsorbing}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer Info */}
      <footer className="relative z-20 w-full max-w-4xl mx-auto py-2 flex items-center justify-between text-xs font-classic italic text-[#F6EBDD]/60 border-t border-[#C69A45]/20">
        <span>Stark Mark 85 Gauntlet</span>
        <span className="text-[#C69A45]">Drag or Tap Stone</span>
        <span>Stark Industries • 2026</span>
      </footer>
    </div>
  );
}
