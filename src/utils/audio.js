// Web Audio API Sound Synthesizer for Stark Industries Experience
// 100% self-contained: no external MP3 dependencies, works completely offline and on GitHub Pages

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.initialized = false;
  }

  init() {
    if (this.initialized && this.ctx) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
        this.initialized = true;
      }
    } catch {
      // Audio not allowed or unsupported
    }
  }

  resume() {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMuted(val) {
    this.muted = val;
  }

  isMuted() {
    return this.muted;
  }

  // Generic tone generator
  playTone(freq = 440, type = 'sine', duration = 0.2, gainValue = 0.15) {
    if (this.muted) return;
    this.resume();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(gainValue, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch {
      // Silently catch audio errors
    }
  }

  // Screen 1: Password typing blip
  playKeypress() {
    this.playTone(850 + Math.random() * 200, 'sine', 0.04, 0.04);
  }

  // Screen 1: Access Denied alarm
  playAccessDenied() {
    if (this.muted) return;
    this.resume();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      [180, 160].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, now + idx * 0.14);
        gain.gain.setValueAtTime(0.18, now + idx * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.18);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.14);
        osc.stop(now + idx * 0.14 + 0.18);
      });
    } catch {}
  }

  // Screen 1: Access Granted futuristic chime
  playAccessGranted() {
    if (this.muted) return;
    this.resume();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const notes = [440, 554.37, 659.25, 880];
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.18, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.35);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.4);
      });
    } catch {}
  }

  // Screen 2: Biometric Laser radar sweep
  playLaserScan() {
    if (this.muted) return;
    this.resume();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(1400, now + 0.25);
      osc.frequency.exponentialRampToValueAtTime(450, now + 0.5);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.55);
    } catch {}
  }

  // Screen 2: Operator Verified fanfare
  playIdentityVerified() {
    if (this.muted) return;
    this.resume();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const chords = [523.25, 659.25, 783.99, 1046.5];
      chords.forEach((freq) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.85);
      });
    } catch {}
  }

  // Screen 3: Robotic Servo Movement
  playRoboticServo() {
    if (this.muted) return;
    this.resume();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.linearRampToValueAtTime(290, now + 0.15);
      osc.frequency.linearRampToValueAtTime(120, now + 0.3);

      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.32);
    } catch {}
  }

  // Screen 3: Stone Socket Click / Energy Surge
  playStoneLock(stoneColor = 'purple') {
    if (this.muted) return;
    this.resume();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      // Mechanical snap
      const snapOsc = this.ctx.createOscillator();
      const snapGain = this.ctx.createGain();
      snapOsc.type = 'triangle';
      snapOsc.frequency.setValueAtTime(800, now);
      snapOsc.frequency.exponentialRampToValueAtTime(120, now + 0.08);
      snapGain.gain.setValueAtTime(0.25, now);
      snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      snapOsc.connect(snapGain);
      snapGain.connect(this.ctx.destination);
      snapOsc.start(now);
      snapOsc.stop(now + 0.12);

      // Energy Harmonic surge
      const baseFreq = stoneColor === 'purple' ? 380 : stoneColor === 'red' ? 440 : stoneColor === 'gold' ? 520 : 660;
      const surgeOsc = this.ctx.createOscillator();
      const surgeGain = this.ctx.createGain();
      surgeOsc.type = 'sine';
      surgeOsc.frequency.setValueAtTime(baseFreq, now + 0.08);
      surgeOsc.frequency.exponentialRampToValueAtTime(baseFreq * 2.5, now + 0.5);
      surgeGain.gain.setValueAtTime(0.2, now + 0.08);
      surgeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
      surgeOsc.connect(surgeGain);
      surgeGain.connect(this.ctx.destination);
      surgeOsc.start(now + 0.08);
      surgeOsc.stop(now + 0.75);
    } catch {}
  }

  // Stone 3: Suit Activation Mechanical Clanking
  playSuitLock() {
    if (this.muted) return;
    this.resume();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      [0, 0.12, 0.28, 0.45, 0.65].forEach((timeOffset, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(120 + idx * 80, now + timeOffset);
        osc.frequency.exponentialRampToValueAtTime(60, now + timeOffset + 0.09);
        gain.gain.setValueAtTime(0.12, now + timeOffset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + timeOffset + 0.1);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + timeOffset);
        osc.stop(now + timeOffset + 0.12);
      });
    } catch {}
  }

  // Stone 4: Cinematic Arc Reactor Overload & Sudden Blackout
  playBlackout() {
    if (this.muted) return;
    this.resume();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      // High pitched overload buildup
      const riseOsc = this.ctx.createOscillator();
      const riseGain = this.ctx.createGain();
      riseOsc.type = 'sine';
      riseOsc.frequency.setValueAtTime(300, now);
      riseOsc.frequency.exponentialRampToValueAtTime(2800, now + 1.2);
      riseGain.gain.setValueAtTime(0.05, now);
      riseGain.gain.linearRampToValueAtTime(0.3, now + 1.15);
      riseGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.25);
      riseOsc.connect(riseGain);
      riseGain.connect(this.ctx.destination);
      riseOsc.start(now);
      riseOsc.stop(now + 1.26);

      // Heavy breaker cutoff click & descending power drop
      const dropTime = now + 1.26;
      const dropOsc = this.ctx.createOscillator();
      const dropGain = this.ctx.createGain();
      dropOsc.type = 'sawtooth';
      dropOsc.frequency.setValueAtTime(350, dropTime);
      dropOsc.frequency.exponentialRampToValueAtTime(30, dropTime + 0.8);
      dropGain.gain.setValueAtTime(0.2, dropTime);
      dropGain.gain.exponentialRampToValueAtTime(0.001, dropTime + 0.85);
      dropOsc.connect(dropGain);
      dropGain.connect(this.ctx.destination);
      dropOsc.start(dropTime);
      dropOsc.stop(dropTime + 0.9);
    } catch {}
  }

  // Soft rhythmic Arc Reactor heartbeat hum
  playArcReactorHeartbeat() {
    if (this.muted) return;
    this.resume();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(90, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.18);
      osc.frequency.exponentialRampToValueAtTime(70, now + 0.35);

      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.45);
    } catch {}
  }
}

export const sound = new SoundEngine();
export default sound;
