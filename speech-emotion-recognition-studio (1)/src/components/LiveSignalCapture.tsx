import React, { useRef, useState, useEffect } from "react";
import { Mic, Square, Upload, AudioWaveform, Sparkles, RefreshCw } from "lucide-react";

interface LiveSignalCaptureProps {
  onAudioReady: (base64: string, filename: string) => void;
  isRecording: boolean;
  setIsRecording: (rec: boolean) => void;
  analyzing: boolean;
  onRunAnalysis: () => void;
  hasAudio: boolean;
  loadedFilename?: string;
}

export const LiveSignalCapture: React.FC<LiveSignalCaptureProps> = ({
  onAudioReady,
  isRecording,
  setIsRecording,
  analyzing,
  onRunAnalysis,
  hasAudio,
  loadedFilename = "recording.wav",
}) => {
  const [statusText, setStatusText] = useState<"IDLE" | "RECORDING" | "ANALYZING" | "READY">("IDLE");
  const [recordSecs, setRecordSecs] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (analyzing) setStatusText("ANALYZING");
    else if (isRecording) setStatusText("RECORDING");
    else if (hasAudio) setStatusText("READY");
    else setStatusText("IDLE");
  }, [analyzing, isRecording, hasAudio]);

  useEffect(() => {
    if (isRecording) {
      setRecordSecs(0);
      timerRef.current = setInterval(() => setRecordSecs((s) => s + 1), 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording]);

  const startMic = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: "audio/wav" });
        const reader = new FileReader();
        reader.onloadend = () => {
          onAudioReady(reader.result as string, "hardware_mic_stream.wav");
        };
        reader.readAsDataURL(blob);
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (err) {
      console.warn("Hardware mic access notice:", err);
      alert("Microphone permission unavailable or restricted in browser. You can also drag & drop any .WAV file into the payload area!");
    }
  };

  const stopMic = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      mediaRecorderRef.current.stream.getTracks().forEach((t) => t.stop());
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      onAudioReady(reader.result as string, file.name);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center space-x-2">
          <Mic className="w-5 h-5 text-purple-600" />
          <h3 className="text-xl font-bold text-slate-900 tracking-tight">
            Live Signal Capture
          </h3>
        </div>

        <div className="bg-slate-100 border border-slate-200/80 px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold text-slate-600 tracking-wide">
          STATUS: {statusText}
        </div>
      </div>

      {/* Dashed Payload Dropzone */}
      <div className="relative border-2 border-dashed border-slate-300 hover:border-purple-400 bg-slate-50/50 hover:bg-slate-50 rounded-2xl p-8 text-center transition-all group">
        <input
          ref={fileInputRef}
          type="file"
          accept="audio/*"
          onChange={handleFileUpload}
          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
          title="Drop Audio Payload"
        />

        <div className="space-y-3 pointer-events-none">
          {/* Waveform Icon Square */}
          <div className="w-12 h-12 rounded-xl bg-purple-100/90 text-purple-600 flex items-center justify-center mx-auto shadow-xs">
            <AudioWaveform className="w-6 h-6 text-purple-600" />
          </div>

          <div>
            <h4 className="text-base font-bold text-slate-900 tracking-tight">
              Drop Audio Payload Here
            </h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 leading-relaxed">
              Supported formats: <span className="font-mono text-slate-700 bg-slate-200/60 px-1 py-0.5 rounded text-[11px]">.WAV</span>, <span className="font-mono text-slate-700 bg-slate-200/60 px-1 py-0.5 rounded text-[11px]">.FLAC</span> (16kHz, Mono preferred for optimal ML processing)
            </p>
          </div>

          <div className="text-xs font-mono text-slate-400 tracking-widest uppercase my-2">
            —— OR ——
          </div>
        </div>

        {/* Action Buttons (z-20 to allow clicks) */}
        <div className="relative z-20 mt-3 flex flex-wrap items-center justify-center gap-3">
          {isRecording ? (
            <button
              onClick={stopMic}
              className="bg-rose-600 hover:bg-rose-700 text-white font-medium px-5 py-2.5 rounded-xl text-xs shadow-sm transition-all flex items-center space-x-2 animate-pulse"
            >
              <Square className="w-4 h-4 fill-current" />
              <span>Stop Hardware Recording ({recordSecs}s)</span>
            </button>
          ) : (
            <>
              <button
                onClick={startMic}
                className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-medium px-5 py-2.5 rounded-xl text-xs shadow-xs transition-all flex items-center space-x-2"
              >
                <Mic className="w-4 h-4 text-purple-600" />
                <span>Initialize Hardware Mic</span>
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-medium px-5 py-2.5 rounded-xl text-xs shadow-xs transition-all flex items-center space-x-2"
              >
                <Upload className="w-4 h-4 text-purple-600" />
                <span>Upload Audio File</span>
              </button>

              <button
                onClick={onRunAnalysis}
                disabled={analyzing}
                className="bg-purple-600 hover:bg-purple-700 active:scale-95 text-white font-semibold px-5 py-2.5 rounded-xl text-xs shadow-sm transition-all flex items-center space-x-2"
              >
                {analyzing ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4 text-amber-300" />
                )}
                <span>{analyzing ? "Analyzing Audio..." : "Analyze Emotion"}</span>
              </button>
            </>
          )}
        </div>

        {/* Loaded File Notification */}
        {hasAudio && !isRecording && (
          <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs font-mono text-slate-700 max-w-sm mx-auto">
            <span className="truncate text-slate-900 font-semibold">Loaded: {loadedFilename}</span>
            <button
              onClick={onRunAnalysis}
              disabled={analyzing}
              className="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-sans font-semibold text-[11px] shadow-xs flex items-center space-x-1 shrink-0 ml-2"
            >
              {analyzing ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3 text-amber-300" />}
              <span>Analyze Emotion</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
