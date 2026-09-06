"use client";

import React from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { HelpCircle, Compass, Sparkles } from "lucide-react";

export const Research: React.FC = () => {
  const { research } = usePortfolioData();

  return (
    <section id="research" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Intellectual Inquiries</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Questions I&apos;m Exploring
          </h2>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
            Framing inquiries with deliberate curiosity rather than premature conclusions. These questions drive my reading, prototyping, and study.
          </p>
        </div>

        {/* Questions List */}
        <div className="mt-12 space-y-4">
          {research.map((item) => (
            <div
              key={item.id}
              className="group p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-obsidian-750/80 bg-white dark:bg-[#0f151d] shadow-sm hover:border-emerald-500/40 hover:bg-slate-50/60 dark:hover:bg-[#111922] transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="font-mono text-lg font-bold text-amber-600 dark:text-amber-500/90 group-hover:text-amber-500 shrink-0">
                    {item.number}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                        {item.field}
                      </span>
                      <span className="text-[11px] text-slate-500 font-mono">
                        Status: {item.status}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors leading-snug">
                      "{item.question}"
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-4xl">
                      {item.context}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
