export type EmotionType = "Happy" | "Sad" | "Angry" | "Neutral" | "Fearful";

export interface RavdessSample {
  id: string;
  filename: string;
  emotion: EmotionType;
  intensity: "Normal" | "Strong";
  statement: "Kids are talking by the door" | "Dogs are sitting by the door";
  actor: number;
  gender: "Male" | "Female";
  durationSec: number;
  pitchHz: number;
  energyRms: number;
  spectralCentroidHz: number;
  mfccProfile: number[];
  audioDescription: string;
}

export interface AcousticFeatures {
  f0Mean: number;
  f0Std: number;
  rmsEnergy: number;
  zeroCrossingRate: number;
  spectralCentroid: number;
  mfccSummary: string;
}

export interface AnalysisResult {
  predicted: EmotionType;
  confidence: number;
  emotions: Record<EmotionType, number>;
  acousticFeatures: AcousticFeatures;
  explanation: string;
  method?: string;
}

