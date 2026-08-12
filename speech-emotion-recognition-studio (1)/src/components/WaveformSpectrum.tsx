import React, { useState, useEffect } from "react";

interface WaveformSpectrumProps {
  isPlaying?: boolean;
  isRecording?: boolean;
  emotion?: string;
}

export const WaveformSpectrum: React.FC<WaveformSpectrumProps> = ({
  isPlaying = false,
  isRecording = false,
  emotion = "Angry",
}) => {
  const [domainMode, setDomainMode] = useState<"time" | "frequency">("time");
  const [barHeights, setBarHeights] = useState<number[]>([]);

  // Seed initial bars
  useEffect(() => {
    const totalBars = 64;
    const heights: number[] = [];
    
    for (let i = 0; i < totalBars; i++) {
      let baseHeight = 20;
      
      if (domainMode === "time") {
        // Speech waveform pattern: envelope peaks in middle
        const progress = i / totalBars;
        const envelope = Math.sin(progress * Math.PI);
        const noise = Math.sin(i * 12.5) * 0.4 + Math.cos(i * 7.3) * 0.3;
        baseHeight = Math.max(10, Math.min(92, (envelope * 70 + Math.abs(noise) * 25)));
      } else {
        // Frequency domain pattern: higher energy at low-mid formant frequencies
        const freqNorm = i / totalBars;
        const formant1 = Math.exp(-Math.pow(freqNorm - 0.2, 2) / 0.02) * 85;
        const formant2 = Math.exp(-Math.pow(freqNorm - 0.5, 2) / 0.04) * 60;
        const noise = Math.sin(i * 8.7) * 15;
        baseHeight = Math.max(8, Math.min(95, formant1 + formant2 + Math.abs(noise)));
      }
      
      heights.push(baseHeight);
    }
    
    setBarHeights(heights);
  }, [domainMode, emotion]);

  // Animate bars when audio playing or mic recording
  useEffect(() => {
    if (!isPlaying && !isRecording) return;

    const interval = setInterval(() => {
      setBarHeights((prev) =>
        prev.map((h) => {
          const jitter = (Math.random() - 0.5) * 35;
          return Math.max(12, Math.min(96, h + jitter));
        })
      );
    }, 120);

    return () => clearInterval(interval);
  }, [isPlaying, isRecording]);

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm">
      {/* Card Header */}
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-xl font-bold text-slate-900 tracking-tight">
          Waveform Spectrum
        </h3>

        {/* Domain Mode Switcher */}
        <div className="inline-flex items-center bg-slate-100 p-1 rounded-xl text-xs font-medium border border-slate-200/60">
          <button
            onClick={() => setDomainMode("time")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              domainMode === "time"
                ? "bg-purple-600 text-white font-semibold shadow-sm"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Time Domain
          </button>
          <button
            onClick={() => setDomainMode("frequency")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              domainMode === "frequency"
                ? "bg-purple-600 text-white font-semibold shadow-sm"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Frequency
          </button>
        </div>
      </div>

      {/* Spectrum Graph Box */}
      <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-6 relative">
        <div className="h-48 flex items-end justify-between gap-1 sm:gap-1.5 px-2">
          {barHeights.map((h, i) => (
            <div
              key={i}
              className="flex-1 bg-purple-600 hover:bg-purple-500 rounded-sm transition-all duration-150"
              style={{
                height: `${h}%`,
                opacity: isPlaying || isRecording ? 0.9 + (i % 3) * 0.03 : 0.85,
              }}
            />
          ))}
        </div>

        {/* X-Axis Timestamps */}
        <div className="flex justify-between items-center mt-4 pt-3 border-t border-slate-200 text-xs font-mono text-slate-400">
          <span>0.00s</span>
          <span>1.25s</span>
          <span>2.50s</span>
          <span>3.75s</span>
          <span>5.00s</span>
        </div>
      </div>
    </div>
  );
};
