"use client";

import React from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { ProficiencyLabel } from "@/data/stack";
import { Wrench, CheckCircle, Compass, Terminal } from "lucide-react";

export const TechStack: React.FC = () => {
  const { stack } = usePortfolioData();

  const getBadgeStyle = (status: ProficiencyLabel) => {
    switch (status) {
      case "Working With":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
      case "Learning":
        return "bg-amber-500/10 text-amber-400 border-amber-500/30";
      case "Exploring":
        return "bg-teal-500/10 text-teal-400 border-teal-500/30";
    }
  };

  const categories = ["Frontend & Code", "Tools & Platforms", "Design & Creative"] as const;

  return (
    <section id="tools" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Wrench className="w-3.5 h-3.5" />
            <span>Technical Toolkit</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Tools I Build With
          </h2>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
            Transparently categorized by practical engagement—no artificial percentage meters or exaggerated mastery claims.
          </p>
        </div>

        {/* Categories Stack */}
        <div className="mt-12 space-y-10">
          {categories.map((cat) => {
            const items = stack.filter((t) => t.category === cat);
            return (
              <div key={cat}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                    {cat}
                  </h3>
                  <div className="h-px flex-1 bg-obsidian-800" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {items.map((tool) => (
                    <div
                      key={tool.name}
                      className="p-4 rounded-2xl border border-slate-200 dark:border-obsidian-750/80 bg-white dark:bg-[#0f151d] shadow-sm hover:border-emerald-500/40 hover:bg-slate-50/60 dark:hover:bg-[#121922] transition-all"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-sm text-slate-900 dark:text-white">
                          {tool.name}
                        </span>
                        <span
                          className={`text-[10px] font-semibold font-mono px-2 py-0.5 rounded-full border ${getBadgeStyle(
                            tool.status
                          )}`}
                        >
                          {tool.status}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                        {tool.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Authenticity Pledge Footnote */}
        <div className="mt-10 p-4 rounded-2xl border border-slate-200 dark:border-obsidian-750/60 bg-slate-50 dark:bg-[#0b1016] text-xs text-slate-600 dark:text-slate-400 flex items-center gap-3">
          <Terminal className="w-4 h-4 text-emerald-600 dark:text-emerald-500 shrink-0" />
          <span>
            <strong>Authenticity Note:</strong> "Working With" indicates active daily hands-on implementation; "Learning" represents ongoing systematic study; "Exploring" denotes prototyping and inquiry.
          </span>
        </div>
      </div>
    </section>
  );
};
