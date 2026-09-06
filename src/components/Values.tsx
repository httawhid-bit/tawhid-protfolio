"use client";

import React from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { ShieldCheck, HeartHandshake, Zap, Sparkles, Compass, Lightbulb } from "lucide-react";

export const Values: React.FC = () => {
  const { values } = usePortfolioData();

  const getIcon = (id: string) => {
    switch (id) {
      case "knowledge":
        return <Lightbulb className="w-5 h-5 text-amber-400" />;
      case "integrity":
        return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
      case "discipline":
        return <Zap className="w-5 h-5 text-teal-400" />;
      case "creativity":
        return <Sparkles className="w-5 h-5 text-amber-300" />;
      case "service":
        return <HeartHandshake className="w-5 h-5 text-emerald-300" />;
      case "continuous-growth":
      default:
        return <Compass className="w-5 h-5 text-teal-300" />;
    }
  };

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Ethical Compass</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Personal Values
          </h2>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
            Principles that guide my academic studies, software design decisions, and personal conduct.
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((val) => (
            <div
              key={val.id}
              className="group p-8 rounded-3xl border border-slate-200 dark:border-obsidian-750/80 bg-white dark:bg-[#0f151d] shadow-sm hover:border-emerald-500/40 hover:bg-slate-50/60 dark:hover:bg-[#111922] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-100 dark:bg-obsidian-850 flex items-center justify-center">
                    {getIcon(val.id)}
                  </div>
                  {val.arabicConcept && (
                    <span className="font-serif text-sm text-emerald-600 dark:text-emerald-400/90 font-medium">
                      {val.arabicConcept}
                    </span>
                  )}
                </div>

                <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {val.title}
                </h3>

                {/* Main one-sentence statement */}
                <p className="mt-2.5 text-sm font-medium text-slate-800 dark:text-slate-200 leading-snug">
                  "{val.statement}"
                </p>

                {/* Elaboration */}
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {val.elaboration}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-obsidian-800 text-[11px] text-slate-500 font-mono">
                Core Principle • 0{values.indexOf(val) + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
