"use client";

import React from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { LearningStatus } from "@/data/learning";
import { BookOpen, Sparkles, Activity } from "lucide-react";

export const CurrentlyLearning: React.FC = () => {
  const { learning } = usePortfolioData();

  const getStatusBadge = (status: LearningStatus) => {
    switch (status) {
      case "Building":
        return {
          label: "Building",
          color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
          barWidth: "w-4/5",
          barColor: "bg-emerald-500",
        };
      case "Practicing":
        return {
          label: "Practicing",
          color: "bg-teal-500/10 text-teal-400 border-teal-500/30",
          barWidth: "w-3/5",
          barColor: "bg-teal-400",
        };
      case "Learning":
        return {
          label: "Learning",
          color: "bg-amber-500/10 text-amber-400 border-amber-500/30",
          barWidth: "w-2/5",
          barColor: "bg-amber-400",
        };
      case "Exploring":
        return {
          label: "Exploring",
          color: "bg-sky-500/10 text-sky-400 border-sky-500/30",
          barWidth: "w-1/4",
          barColor: "bg-sky-400",
        };
    }
  };

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Activity className="w-3.5 h-3.5" />
            <span>Active Pursuits</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Currently Learning
          </h2>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
            A real-time snapshot of topics under active study and cultivation. No artificial metric percentages.
          </p>
        </div>

        {/* Learning Cards Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {learning.map((item) => {
            const badge = getStatusBadge(item.status);
            return (
              <div
                key={item.id}
                className="p-6 rounded-3xl border border-slate-200 dark:border-obsidian-750/80 bg-white dark:bg-[#0f151d] shadow-sm hover:border-emerald-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-slate-500">
                      {item.category}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold font-mono border ${badge.color}`}
                    >
                      {badge.label}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {item.topic}
                  </h3>

                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.focusArea}
                  </p>
                </div>

                {/* Qualitative visual indicator (bar without fake %) */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-obsidian-800">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1.5 font-mono">
                    <span>Phase</span>
                    <span className="text-slate-700 dark:text-slate-400 font-medium">{badge.label}</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-obsidian-800 overflow-hidden">
                    <div className={`h-full rounded-full ${badge.barWidth} ${badge.barColor}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
