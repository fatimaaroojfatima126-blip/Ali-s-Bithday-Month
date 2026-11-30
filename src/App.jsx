import React, { useState } from 'react';
import Screen01_Password from './components/Screen01_Password';
import Screen02_Scanner from './components/Screen02_Scanner';
import Screen03_Stones from './components/Screen03_Stones';
import Screen04_BlackoutCountdown from './components/Screen04_BlackoutCountdown';
import SoundToggle from './components/SoundToggle';
import BackgroundMusic from './components/BackgroundMusic';

export default function App() {
  // Screen sequence: 1 (Password) -> 2 (Scanner) -> 3 (Stones) -> 4 (Blackout)
  const [currentScreen, setCurrentScreen] = useState(1);

  // Background music state
  // Starts after password verification (Screen 1 -> Screen 2), persists across Stones 1, 2, 3, 4,
  // pauses dramatically during Screen 4 blackout, and resumes on restart.
  const [musicActive, setMusicActive] = useState(false);

  const handleAccessGranted = () => {
    setMusicActive(true);
    setCurrentScreen(2);
  };

  const handleScanComplete = () => {
    setCurrentScreen(3);
  };

  const handleTriggerBlackout = () => {
    // Dramatic pause during blackout
    setCurrentScreen(4);
  };

  const handleRestart = () => {
    setMusicActive(false);
    setCurrentScreen(1);
  };

  return (
    <div className="min-h-screen w-full bg-[#1C1416] text-[#F6EBDD] relative overflow-x-hidden font-sans">
      {/* Background Music Player & Aesthetic Controller ("Banjara") */}
      <BackgroundMusic
        shouldPlay={musicActive && currentScreen !== 4}
        isBlackout={currentScreen === 4}
      />

      {/* Global Sound Effects Toggle */}
      <SoundToggle />

      {/* Screen Sequence */}
      {currentScreen === 1 && (
        <Screen01_Password
          onAccessGranted={handleAccessGranted}
          onStartMusic={() => setMusicActive(true)}
        />
      )}

      {currentScreen === 2 && (
        <Screen02_Scanner onScanComplete={handleScanComplete} />
      )}

      {currentScreen === 3 && (
        <Screen03_Stones onTriggerBlackout={handleTriggerBlackout} />
      )}

      {currentScreen === 4 && (
        <Screen04_BlackoutCountdown onRestart={handleRestart} />
      )}
    </div>
  );
}
