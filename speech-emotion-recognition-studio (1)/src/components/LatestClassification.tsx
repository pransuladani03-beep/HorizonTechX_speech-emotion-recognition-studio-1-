import React from "react";
import { AnalysisResult, EmotionType } from "../types";

interface LatestClassificationProps {
  result: AnalysisResult | null;
}

export const LatestClassification: React.FC<LatestClassificationProps> = ({ result }) => {
  // Default preview values matching exact screenshot reference if result not yet analyzed
  const primaryEmotion = result ? result.predicted : "ANGER";
  const confidencePct = result ? (result.confidence * 100).toFixed(1) : "87.4";

  // Compute secondary and tertiary classes from emotions
  let secondaryName = "DISGUST";
  let secondaryPct = "9.2%";
  let tertiaryName = "NEUTRAL";
  let tertiaryPct = "3.4%";

  if (result && result.emotions) {
    const sorted = (Object.keys(result.emotions) as EmotionType[])
      .map((key) => ({ name: key.toUpperCase(), prob: result.emotions[key] }))
      .sort((a, b) => b.prob - a.prob);

    if (sorted.length > 1) {
      secondaryName = sorted[1].name;
      secondaryPct = (sorted[1].prob * 100).toFixed(1) + "%";
    }
    if (sorted.length > 2) {
      tertiaryName = sorted[2].name;
      tertiaryPct = (sorted[2].prob * 100).toFixed(1) + "%";
    }
  }

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm">
      {/* Header */}
      <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-400 mb-2">
        LATEST CLASSIFICATION
      </div>

      {/* Primary Big Metric */}
      <div className="flex items-baseline space-x-1 my-1">
        <span className="text-4xl font-extrabold text-slate-900 font-mono tracking-tight">
          {confidencePct}
        </span>
        <span className="text-xl font-bold text-slate-800 font-mono">%</span>
      </div>

      {/* Primary Row */}
      <div className="flex items-center justify-between text-xs font-mono font-bold mt-3 mb-1.5 text-slate-900">
        <div className="flex items-center space-x-1.5">
          <span className="w-2 h-2 rounded-full bg-purple-600 inline-block" />
          <span>Primary: {primaryEmotion.toUpperCase()}</span>
        </div>
        <span className="text-slate-400 font-normal">High Confidence</span>
      </div>

      {/* Confidence Bar */}
      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden mb-5">
        <div
          className="h-full bg-purple-600 rounded-full transition-all duration-500"
          style={{ width: `${Math.min(100, Math.max(10, parseFloat(confidencePct)))}%` }}
        />
      </div>

      {/* Secondary & Tertiary Stats */}
      <div className="space-y-2 border-t border-slate-100 pt-3 text-xs font-mono">
        <div className="flex items-center justify-between text-slate-600">
          <span>Secondary: {secondaryName}</span>
          <span className="font-semibold text-slate-800">{secondaryPct}</span>
        </div>
        <div className="flex items-center justify-between text-slate-600">
          <span>Tertiary: {tertiaryName}</span>
          <span className="font-semibold text-slate-800">{tertiaryPct}</span>
        </div>
      </div>
    </div>
  );
};
