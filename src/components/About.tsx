"use client";

import React from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { timelineData } from "@/data/timeline";
import { Compass, BookOpen, Laptop, Sparkles } from "lucide-react";

export const About: React.FC = () => {
  const { profile } = usePortfolioData();
  const { bio } = profile;

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Personal Journey</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            A little about me
          </h2>
          <p className="mt-2 text-base sm:text-lg text-emerald-600 dark:text-emerald-400/90 font-medium">
            "I am learning, building, experimenting, and growing."
          </p>
        </div>

        {/* Narrative & Philosophy Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Story Narrative */}
          <div className="lg:col-span-7 space-y-5 text-slate-600 dark:text-slate-300 leading-relaxed text-base">
            <p className="font-medium text-slate-800 dark:text-slate-100 text-lg">
              {bio.aboutIntro}
            </p>
            {bio.aboutExtended.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="p-5 rounded-2xl border border-emerald-500/20 dark:border-obsidian-750/70 bg-emerald-500/5 dark:bg-[#0d131a] text-slate-700 dark:text-slate-300 text-sm mt-6">
              <h4 className="text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-amber-500 dark:text-amber-400" />
                Interdisciplinary Perspective
              </h4>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-normal">
                Whether analyzing classical Arabic morphology, formatting an educational routine, or writing a React component for a prayer display, the common thread is clarity, intentionality, and serving human need.
              </p>
            </div>
          </div>

          {/* 4-Stage Progressive Timeline */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              The Learning Progression
            </h3>
            {timelineData.map((item) => (
              <div
                key={item.step}
                className="group relative p-5 rounded-2xl border border-slate-200 dark:border-obsidian-750/80 bg-white dark:bg-[#0f151d] shadow-sm hover:border-emerald-500/40 transition-all duration-200"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-amber-600 dark:text-amber-500 group-hover:text-amber-500">
                      {item.step}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      — {item.stage}
                    </span>
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-obsidian-800 border border-slate-200 dark:border-obsidian-700 text-slate-600 dark:text-slate-400">
                    {item.badge}
                  </span>
                </div>

                <h4 className="mt-2 text-base font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
