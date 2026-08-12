import React from "react";
import { Play, Pause, SlidersHorizontal } from "lucide-react";
import { SAMPLE_RAVDESS_AUDIO } from "../data/ravdessData";
import { RavdessSample } from "../types";

interface RavdessSuiteProps {
  activeSampleId: string | null;
  isPlaying: boolean;
  onSelectSample: (sample: RavdessSample) => void;
}

export const RavdessSuite: React.FC<RavdessSuiteProps> = ({
  activeSampleId,
  isPlaying,
  onSelectSample,
}) => {
  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900 tracking-tight">
              RAVDESS Suite
            </h3>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Standardized Audio Set
            </p>
          </div>
          <button
            className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
            title="Filter Suite"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>

        {/* Audio List */}
        <div className="space-y-2 my-2">
          {SAMPLE_RAVDESS_AUDIO.map((sample, idx) => {
            const isSelected = activeSampleId === sample.id;
            const actorNum = sample.actor.toString().padStart(2, "0");
            const durationFormatted = `0:0${Math.round(sample.durationSec)}`;

            return (
              <div
                key={sample.id}
                onClick={() => onSelectSample(sample)}
                className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? "bg-purple-50/50 border-purple-200 shadow-xs"
                    : "bg-white hover:bg-slate-50 border-slate-100"
                }`}
              >
                <div className="flex items-center space-x-3 truncate">
                  {/* Play Circle Icon */}
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? "bg-purple-600 text-white shadow-sm"
                        : "bg-slate-100 text-slate-600 hover:bg-purple-600 hover:text-white"
                    }`}
                  >
                    {isSelected && isPlaying ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </div>

                  {/* Title & Metadata */}
                  <div className="truncate font-mono">
                    <div className="text-xs font-bold text-slate-900 truncate">
                      {sample.filename}
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">
                      Actor {actorNum} • {sample.emotion} • {sample.intensity}
                    </div>
                  </div>
                </div>

                {/* Duration */}
                <div className="text-xs font-mono text-slate-400 shrink-0 ml-2">
                  {durationFormatted}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Link */}
      <div className="pt-4 mt-2 border-t border-slate-100 text-center">
        <button className="text-xs font-mono font-medium text-purple-600 hover:text-purple-700 hover:underline transition-all">
          View full directory (7,356 files)
        </button>
      </div>
    </div>
  );
};
