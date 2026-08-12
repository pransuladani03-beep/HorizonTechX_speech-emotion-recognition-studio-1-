import { EmotionType } from "../types";

let audioCtx: AudioContext | null = null;

export function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

// Play synthetic speech tone matching target emotion acoustic properties
export function playEmotionalAudioTone(emotion: EmotionType, onEnd?: () => void) {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    // Emotion specific pitch & modulation parameters
    let baseFreq = 150;
    let pitchMod = 20;
    let duration = 2.0;
    let gainVal = 0.2;
    let rate = 6;

    switch (emotion) {
      case "Neutral":
        baseFreq = 140;
        pitchMod = 5;
        duration = 2.2;
        gainVal = 0.18;
        rate = 4;
        break;
      case "Happy":
        baseFreq = 260;
        pitchMod = 65;
        duration = 1.8;
        gainVal = 0.25;
        rate = 8;
        break;
      case "Sad":
        baseFreq = 110;
        pitchMod = 8;
        duration = 3.2;
        gainVal = 0.12;
        rate = 2;
        break;
      case "Angry":
        baseFreq = 280;
        pitchMod = 90;
        duration = 1.5;
        gainVal = 0.32;
        rate = 11;
        break;
      case "Fearful":
        baseFreq = 220;
        pitchMod = 45;
        duration = 2.5;
        gainVal = 0.20;
        rate = 14; // High jitter rate
        break;
    }

    // Main carrier oscillator (Vocal tract simulation)
    const osc = ctx.createOscillator();
    const subOsc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    // Formant filter (speech resonance)
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1200, now);
    filter.Q.setValueAtTime(3, now);

    // Pitch envelope
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(baseFreq, now);
    
    // Vocal vibrato/jitter
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(rate, now);
    lfoGain.gain.setValueAtTime(pitchMod, now);
    lfo.connect(osc.frequency);

    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(baseFreq * 0.5, now);

    // Envelope
    gainNode.gain.setValueAtTime(0.001, now);
    gainNode.gain.linearRampToValueAtTime(gainVal, now + 0.15);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(filter);
    subOsc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    lfo.start(now);
    osc.start(now);
    subOsc.start(now);

    lfo.stop(now + duration);
    osc.stop(now + duration);
    subOsc.stop(now + duration);

    if (onEnd) {
      setTimeout(onEnd, duration * 1000);
    }
  } catch (err) {
    console.warn("Audio synthesis error:", err);
    if (onEnd) onEnd();
  }
}

// Generate realistic simulated 2D MFCC matrix for visualizers
export function generateMFCCMatrix(emotion: EmotionType, nMfcc = 13, timeSteps = 50): number[][] {
  const matrix: number[][] = [];
  
  // Baseline coefficients shift by emotion
  let emoOffset = 0;
  if (emotion === "Happy") emoOffset = 15;
  if (emotion === "Angry") emoOffset = 30;
  if (emotion === "Sad") emoOffset = -20;
  if (emotion === "Fearful") emoOffset = 8;

  for (let coef = 0; coef < nMfcc; coef++) {
    const row: number[] = [];
    const baseVal = (coef === 0 ? -200 : Math.sin(coef * 0.5) * 40 - coef * 2) + emoOffset;
    for (let t = 0; t < timeSteps; t++) {
      const timeFactor = Math.sin((t / timeSteps) * Math.PI) * 20;
      const noise = (Math.random() - 0.5) * 8;
      row.push(Number((baseVal + timeFactor + noise).toFixed(2)));
    }
    matrix.push(row);
  }
  return matrix;
}

