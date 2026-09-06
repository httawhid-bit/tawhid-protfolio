"use client";

import React from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { Users, Megaphone, CalendarCheck, Shield, CheckCircle2 } from "lucide-react";

export const Leadership: React.FC = () => {
  const { profile } = usePortfolioData();
  const { leadership } = profile.bio;
  const { education } = profile;

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 sm:p-12 border border-slate-200 dark:border-obsidian-750/80 bg-white dark:bg-gradient-to-br dark:from-[#0e1620] dark:via-[#0f1620] dark:to-[#0a0f15] shadow-md dark:shadow-xl relative overflow-hidden">
          {/* Subtle Top Accent */}
          <div className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-500" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-semibold uppercase tracking-wider">
                <Users className="w-3.5 h-3.5" />
                <span>Student Community Service</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {leadership.title}
              </h2>
              <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                {leadership.subtitle} • {education.institution}
              </p>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {leadership.description}
              </p>
            </div>

            <div className="lg:col-span-5 p-6 rounded-2xl border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900/90 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-400 flex items-center gap-2">
                <Megaphone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                Primary Coordination Duties
              </h4>

              <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
                {leadership.responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-500 shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-slate-200 dark:border-obsidian-800 text-[11px] text-slate-500">
                Serving the cohort with responsiveness, respect &amp; discipline
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
