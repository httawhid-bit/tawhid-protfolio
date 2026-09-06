"use client";

import React from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { BookOpen, Code, Palette, Sparkles, ArrowRight } from "lucide-react";

export const Interests: React.FC = () => {
  const { interests } = usePortfolioData();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "book-open":
        return <BookOpen className="w-5 h-5 text-emerald-400" />;
      case "code":
        return <Code className="w-5 h-5 text-teal-400" />;
      case "palette":
        return <Palette className="w-5 h-5 text-amber-400" />;
      case "sparkles":
      default:
        return <Sparkles className="w-5 h-5 text-emerald-300" />;
    }
  };

  return (
    <section id="interests" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Focal Domains</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Areas of Interest
          </h2>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
            Four interconnected spheres of study, exploration, and creative expression.
          </p>
        </div>

        {/* 4 Quadrants Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {interests.map((category) => (
            <div
              key={category.id}
              className="group p-8 rounded-3xl border border-slate-200 dark:border-obsidian-750/80 bg-white dark:bg-[#0f151d] shadow-sm hover:border-emerald-500/40 hover:bg-slate-50/60 dark:hover:bg-[#111922] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Icon & Subtitle */}
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-100 dark:bg-obsidian-850 flex items-center justify-center group-hover:border-emerald-500/40 transition-colors">
                    {getIcon(category.iconName)}
                  </div>
                  <span className="text-[11px] uppercase tracking-wider font-mono text-slate-500">
                    Domain
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {category.title}
                </h3>
                <p className="text-xs text-amber-600 dark:text-amber-400 font-medium mt-0.5">
                  {category.subtitle}
                </p>

                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {category.description}
                </p>

                {/* Topics Tag List */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {category.topics.map((topic) => (
                    <span
                      key={topic}
                      className="px-2.5 py-1 text-xs rounded-lg border border-slate-200 dark:border-obsidian-700/60 bg-slate-50 dark:bg-obsidian-850/80 text-slate-700 dark:text-slate-300 group-hover:border-emerald-500/30 transition-colors"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100 dark:border-obsidian-800 flex items-center justify-between text-xs text-slate-500">
                <span>{category.topics.length} focus topics</span>
                <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 group-hover:translate-x-1 transition-transform">
                  Explore <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
