"use client";

import React from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { IslamicPattern } from "./IslamicPattern";
import { Quote } from "lucide-react";

export const Philosophy: React.FC = () => {
  const { profile } = usePortfolioData();
  const { philosophy } = profile.bio;

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl p-8 sm:p-14 border border-obsidian-750/90 bg-gradient-to-b from-[#0e1620] via-[#0c1218] to-[#080d12] shadow-2xl overflow-hidden text-center">
          {/* Subtle Islamic Rosette Backdrop */}
          <IslamicPattern variant="medallion" opacity="opacity-[0.06] dark:opacity-[0.08]" />

          {/* Decorative Top Accent Glow */}
          <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-80 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />

          <div className="relative z-10 flex flex-col items-center max-w-3xl mx-auto space-y-6">
            <div className="w-12 h-12 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-center text-emerald-400 shadow-sm">
              <Quote className="w-6 h-6 rotate-180" />
            </div>

            <p className="text-xs uppercase tracking-widest font-semibold text-emerald-400/90">
              Guiding Ethos &amp; Conviction
            </p>

            <blockquote className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              "{philosophy.quote}"
            </blockquote>

            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed text-balance max-w-2xl">
              {philosophy.reflection}
            </p>

            {/* Arabic calligraphy touch */}
            <div className="pt-4 border-t border-obsidian-700/60 flex items-center justify-center gap-4 text-xs font-serif text-emerald-400/80">
              <span>رَبِّ زِدْنِي عِلْمًا</span>
              <span className="text-slate-600">•</span>
              <span className="font-sans text-slate-400">
                "My Lord, increase me in knowledge." (Surah Ta-Ha, 20:114)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
