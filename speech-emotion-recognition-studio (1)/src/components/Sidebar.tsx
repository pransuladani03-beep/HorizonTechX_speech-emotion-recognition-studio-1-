import React from "react";
import { Brain, Plus, Sparkles } from "lucide-react";

interface SidebarProps {
  activeNav: string;
  setActiveNav: (nav: string) => void;
  onRunNewAnalysis: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeNav,
  setActiveNav,
  onRunNewAnalysis,
}) => {
  const navItems = [
    { id: "predictor", label: "Predictor", icon: Sparkles },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200/90 flex flex-col justify-between shrink-0 min-h-screen p-5 select-none">
      <div>
        {/* Brand Header */}
        <div className="flex items-center space-x-3 pb-6 mb-2 border-b border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-purple-100/90 text-purple-700 flex items-center justify-center shrink-0 border border-purple-200/50">
            <Brain className="w-5 h-5 text-purple-700" />
          </div>
          <div>
            <h1 className="text-base font-extrabold text-slate-900 tracking-tight leading-tight">
              Neural Analyzer
            </h1>
            <p className="text-xs font-medium text-slate-500">
              Vocal Processing Unit
            </p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1.5 my-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-purple-100/80 text-purple-700 font-semibold shadow-2xs"
                    : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    isActive ? "text-purple-700" : "text-slate-500"
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="mt-8">
          <button
            onClick={onRunNewAnalysis}
            className="w-full py-3 px-4 bg-purple-600 hover:bg-purple-700 active:scale-[0.98] text-white font-semibold rounded-xl text-xs transition-all shadow-sm flex items-center justify-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Run New Analysis</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
