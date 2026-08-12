import React from "react";

interface TopHeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  activeTab,
  setActiveTab,
}) => {
  const tabs = [
    { id: "systems", label: "Systems" },
  ];

  return (
    <header className="bg-white border-b border-slate-200/90 px-8 py-3.5 flex items-center justify-between select-none">
      {/* Left: Navigation Tabs */}
      <div className="flex items-center space-x-8">
        <nav className="flex items-center space-x-6">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-sm font-medium transition-all relative py-1 ${
                  isActive
                    ? "text-purple-700 font-semibold"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                <span>{tab.label}</span>
                {isActive && (
                  <span className="absolute bottom-[-15px] left-0 right-0 h-[2.5px] bg-purple-600 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
