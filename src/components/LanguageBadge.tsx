"use client";

import React, { useState } from "react";

export const LanguageBadge: React.FC<{ className?: string }> = ({ className = "" }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <button
        onClick={() => setShowTooltip((prev) => !prev)}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        aria-label="Language selector: English active, Bangla coming soon"
        className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-obsidian-850/60 text-slate-700 dark:text-slate-300 hover:border-emerald-500/40 transition-colors"
      >
        <span className="text-emerald-600 dark:text-emerald-400 font-semibold">EN</span>
        <span className="text-slate-400 dark:text-slate-500">|</span>
        <span className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200">বাংলা</span>
      </button>

      {showTooltip && (
        <div className="absolute right-0 top-full mt-1.5 z-50 w-48 p-2 text-xs rounded-lg shadow-xl bg-obsidian-900 dark:bg-obsidian-900 border border-obsidian-700 dark:border-obsidian-700 text-slate-300 animate-fade-in">
          <p className="font-medium text-emerald-400">English (Active)</p>
          <p className="text-slate-400 mt-0.5 text-[11px]">বাংলা সংস্করণ শীঘ্রই আসছে (Bangla version coming soon)</p>
        </div>
      )}
    </div>
  );
};
