"use client";

import React, { useState } from "react";
import {
  creativeCategories,
  CreativeItem,
  CreativeCategory,
} from "@/data/creative";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { IslamicPattern } from "./IslamicPattern";
import { Palette, Eye, X, Tag, Calendar, Layers } from "lucide-react";

export const CreativeWork: React.FC = () => {
  const { creative } = usePortfolioData();
  const [activeCategory, setActiveCategory] = useState<CreativeCategory>("All");
  const [previewItem, setPreviewItem] = useState<CreativeItem | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? creative
      : creative.filter((item) => item.category === activeCategory);

  return (
    <section id="creative" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <Palette className="w-3.5 h-3.5" />
              <span>Visual &amp; Design Portfolio</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Creative Explorations
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
              Exploring visual balance, geometric harmony, and intentional typography across mediums.
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {creativeCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  activeCategory === category
                    ? "bg-amber-500 text-obsidian-950 font-semibold shadow-md shadow-amber-900/30"
                    : "bg-white dark:bg-obsidian-850/80 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-obsidian-750 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-obsidian-600"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setPreviewItem(item)}
              className="group cursor-pointer relative rounded-3xl overflow-hidden border border-slate-200 dark:border-obsidian-750/80 bg-white dark:bg-[#0f151d] shadow-sm hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Visual Composition Card Area */}
              <div
                className={`relative w-full aspect-[4/3] bg-gradient-to-br ${item.accentColor} p-6 flex flex-col justify-between overflow-hidden`}
              >
                {/* Subtle Islamic Motif on background */}
                <IslamicPattern variant="medallion" opacity="opacity-10" />

                <div className="flex items-center justify-between z-10">
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider bg-black/40 backdrop-blur-md text-emerald-300 border border-white/10">
                    {item.category}
                  </span>
                  <span className="text-[11px] font-mono text-white/60">
                    {item.year}
                  </span>
                </div>

                {/* Abstract graphic representation */}
                <div className="my-auto text-center z-10">
                  <div className="inline-block p-4 rounded-2xl bg-black/25 backdrop-blur-md border border-white/10 text-white group-hover:scale-110 group-hover:border-emerald-500/40 transition-all">
                    <Layers className="w-8 h-8 text-amber-300/80 mx-auto" />
                  </div>
                </div>

                <div className="z-10 flex items-center justify-between text-xs text-white/80">
                  <span className="font-semibold truncate max-w-[200px]">
                    {item.title}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] text-emerald-300 bg-black/40 px-2 py-0.5 rounded backdrop-blur-sm">
                    <Eye className="w-3 h-3" />
                    <span>Inspect</span>
                  </div>
                </div>
              </div>

              {/* Bottom Card Copy */}
              <div className="p-5">
                <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-[10px] rounded bg-slate-100 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-750 text-slate-600 dark:text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Preview */}
        {previewItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            <div
              className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
              onClick={() => setPreviewItem(null)}
            />
            <div className="relative w-full max-w-xl rounded-3xl border border-obsidian-700 bg-[#0f151d] p-6 sm:p-8 shadow-2xl z-10 animate-fade-up">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="px-2.5 py-0.5 text-xs font-mono rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    {previewItem.category}
                  </span>
                  <h3 className="mt-2 text-2xl font-bold text-white">
                    {previewItem.title}
                  </h3>
                  <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                    Created in {previewItem.year}
                  </p>
                </div>
                <button
                  onClick={() => setPreviewItem(null)}
                  className="p-2 rounded-xl border border-obsidian-750 bg-obsidian-850 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Big Visual Canvas in Modal */}
              <div
                className={`mt-6 w-full aspect-[16/10] rounded-2xl bg-gradient-to-br ${previewItem.accentColor} p-6 flex flex-col justify-center items-center relative overflow-hidden border border-white/10`}
              >
                <IslamicPattern variant="medallion" opacity="opacity-15" />
                <div className="relative z-10 text-center">
                  <Layers className="w-12 h-12 text-amber-300 mx-auto mb-3" />
                  <p className="text-sm font-bold text-white tracking-wide">
                    {previewItem.title}
                  </p>
                  <p className="text-xs text-emerald-300 mt-1">
                    Vector / Layout Canvas
                  </p>
                </div>
              </div>

              <p className="mt-6 text-sm text-slate-300 leading-relaxed">
                {previewItem.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {previewItem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs rounded-md border border-obsidian-700 bg-obsidian-800 text-slate-300 font-mono"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-obsidian-750 flex items-center justify-between text-xs text-slate-500">
                <span>Design Portfolio Series</span>
                <button
                  onClick={() => setPreviewItem(null)}
                  className="px-4 py-2 rounded-lg bg-obsidian-800 border border-obsidian-700 text-slate-300 hover:text-white"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
