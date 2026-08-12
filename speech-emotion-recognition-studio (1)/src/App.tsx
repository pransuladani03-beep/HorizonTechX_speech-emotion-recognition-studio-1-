import React, { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { TopHeader } from "./components/TopHeader";
import { PredictorDashboard } from "./components/PredictorDashboard";

export default function App() {
  const [activeNav, setActiveNav] = useState<string>("predictor");
  const [activeTab, setActiveTab] = useState<string>("systems");

  // Reset/run new analysis handler
  const handleRunNewAnalysis = () => {
    setActiveNav("predictor");
    setActiveTab("systems");
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex font-sans antialiased selection:bg-purple-500 selection:text-white">
      {/* Left Navigation Sidebar */}
      <Sidebar
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        onRunNewAnalysis={handleRunNewAnalysis}
      />

      {/* Main App Body */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen overflow-y-auto">
        {/* Top Navigation Header */}
        <TopHeader activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Dynamic Content Views */}
        <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto">
          <PredictorDashboard />
        </main>

        {/* Global Footer */}
        <footer className="border-t border-slate-200/80 bg-white py-4 px-8 text-xs font-mono text-slate-400">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <div>
              Neural Analyzer • Vocal Processing Unit • Dataset: <strong className="text-slate-700">RAVDESS</strong>
            </div>
            <div className="flex items-center space-x-3 text-[11px] text-slate-500">
              <span>● ANGER</span>
              <span>•</span>
              <span>● DISGUST</span>
              <span>•</span>
              <span>● HAPPY</span>
              <span>•</span>
              <span>● NEUTRAL</span>
              <span>•</span>
              <span>● FEARFUL</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
