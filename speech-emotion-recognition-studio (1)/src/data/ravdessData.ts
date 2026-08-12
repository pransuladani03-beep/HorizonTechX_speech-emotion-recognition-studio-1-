import { RavdessSample, EmotionType } from "../types";

export interface RavdessMetadata {
  datasetName: string;
  fullName: string;
  publisher: string;
  actorsCount: number;
  speechFilesCount: number;
  selectedEmotions: EmotionType[];
  sampleRateHz: number;
  filenameFormat: string;
  formatParts: {
    index: number;
    name: string;
    description: string;
    values: Record<string, string>;
  }[];
}

export const RAVDESS_INFO: RavdessMetadata = {
  datasetName: "RAVDESS",
  fullName: "Ryerson Audio-Visual Database of Emotional Speech and Song",
  publisher: "Livingstone & Russo, PLOS ONE (2018)",
  actorsCount: 24,
  speechFilesCount: 1440,
  selectedEmotions: ["Neutral", "Happy", "Sad", "Angry", "Fearful"],
  sampleRateHz: 48000,
  filenameFormat: "03-01-05-01-01-01-01.wav",
  formatParts: [
    {
      index: 1,
      name: "Modality",
      description: "Type of recording",
      values: { "01": "Full AV", "02": "Video-only", "03": "Audio-only" },
    },
    {
      index: 2,
      name: "Vocal Channel",
      description: "Voice mode",
      values: { "01": "Speech", "02": "Song" },
    },
    {
      index: 3,
      name: "Emotion",
      description: "Target emotion state",
      values: {
        "01": "Neutral",
        "02": "Calm",
        "03": "Happy",
        "04": "Sad",
        "05": "Angry",
        "06": "Fearful",
        "07": "Disgust",
        "08": "Surprised",
      },
    },
    {
      index: 4,
      name: "Emotional Intensity",
      description: "Level of emotion expressed",
      values: { "01": "Normal intensity", "02": "Strong intensity" },
    },
    {
      index: 5,
      name: "Statement",
      description: "Spoken sentence script",
      values: {
        "01": '"Kids are talking by the door"',
        "02": '"Dogs are sitting by the door"',
      },
    },
    {
      index: 6,
      name: "Repetition",
      description: "Recording trial number",
      values: { "01": "1st take", "02": "2nd take" },
    },
    {
      index: 7,
      name: "Actor ID",
      description: "Actor number & gender",
      values: {
        "01 - 24": "Odd = Male (1-23), Even = Female (2-24)",
      },
    },
  ],
};

export const SAMPLE_RAVDESS_AUDIO: RavdessSample[] = [
  {
    id: "ravdess-neutral-01",
    filename: "03-01-01-01-01-01-01.wav",
    emotion: "Neutral",
    intensity: "Normal",
    statement: "Kids are talking by the door",
    actor: 1,
    gender: "Male",
    durationSec: 3.2,
    pitchHz: 135.2,
    energyRms: 0.028,
    spectralCentroidHz: 1650,
    mfccProfile: [-280, 110, -15, 25, 10, -5, 8, -2, 4, -1, 3, 0, 2],
    audioDescription: "Flat, steady speech pitch with low energy dynamics and minimal contour variation.",
  },
  {
    id: "ravdess-happy-02",
    filename: "03-01-03-02-02-01-04.wav",
    emotion: "Happy",
    intensity: "Strong",
    statement: "Dogs are sitting by the door",
    actor: 4,
    gender: "Female",
    durationSec: 2.8,
    pitchHz: 265.4,
    energyRms: 0.089,
    spectralCentroidHz: 2850,
    mfccProfile: [-190, 145, -35, 42, 18, -12, 14, -6, 9, 2, 7, -3, 5],
    audioDescription: "Elevated pitch (265Hz), high speech tempo, bright spectral color, and energetic pitch inflections.",
  },
  {
    id: "ravdess-sad-03",
    filename: "03-01-04-01-01-01-03.wav",
    emotion: "Sad",
    intensity: "Normal",
    statement: "Kids are talking by the door",
    actor: 3,
    gender: "Male",
    durationSec: 4.1,
    pitchHz: 108.3,
    energyRms: 0.015,
    spectralCentroidHz: 1220,
    mfccProfile: [-340, 85, -5, 12, 4, -8, 2, -4, 1, -2, 1, -1, 0],
    audioDescription: "Slower speaking rate (4.1s), low pitch baseline (108Hz), low acoustic energy, soft articulation.",
  },
  {
    id: "ravdess-angry-04",
    filename: "03-01-05-02-01-01-02.wav",
    emotion: "Angry",
    intensity: "Strong",
    statement: "Kids are talking by the door",
    actor: 2,
    gender: "Female",
    durationSec: 2.4,
    pitchHz: 298.1,
    energyRms: 0.125,
    spectralCentroidHz: 3410,
    mfccProfile: [-140, 160, -45, 55, 24, -18, 19, -9, 12, 4, 9, -2, 7],
    audioDescription: "Fast speech pace, high intensity burst, harsh spectral energy distribution, sharp vocal attacks.",
  },
  {
    id: "ravdess-fearful-05",
    filename: "03-01-06-02-02-01-05.wav",
    emotion: "Fearful",
    intensity: "Strong",
    statement: "Dogs are sitting by the door",
    actor: 5,
    gender: "Male",
    durationSec: 3.5,
    pitchHz: 215.0,
    energyRms: 0.052,
    spectralCentroidHz: 2200,
    mfccProfile: [-230, 120, -28, 30, 12, -15, 10, -8, 6, 1, 4, -4, 2],
    audioDescription: "High pitch jitter, rapid micro-tremors in fundamental frequency, irregular energy pauses.",
  },
];

export const EMOTION_COLORS: Record<EmotionType, { bg: string; text: string; border: string; hex: string }> = {
  Neutral: { bg: "bg-slate-100 dark:bg-slate-800", text: "text-slate-700 dark:text-slate-300", border: "border-slate-300 dark:border-slate-700", hex: "#64748b" },
  Happy: { bg: "bg-amber-100 dark:bg-amber-950/50", text: "text-amber-800 dark:text-amber-300", border: "border-amber-300 dark:border-amber-700", hex: "#f59e0b" },
  Sad: { bg: "bg-sky-100 dark:bg-sky-950/50", text: "text-sky-800 dark:text-sky-300", border: "border-sky-300 dark:border-sky-700", hex: "#0284c7" },
  Angry: { bg: "bg-rose-100 dark:bg-rose-950/50", text: "text-rose-800 dark:text-rose-300", border: "border-rose-300 dark:border-rose-700", hex: "#e11d48" },
  Fearful: { bg: "bg-purple-100 dark:bg-purple-950/50", text: "text-purple-800 dark:text-purple-300", border: "border-purple-300 dark:border-purple-700", hex: "#9333ea" },
};
