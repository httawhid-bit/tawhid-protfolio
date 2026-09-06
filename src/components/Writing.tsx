"use client";

import React, { useState } from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { ArticleNote } from "@/data/articles";
import { ArticleModal } from "./ArticleModal";
import { BookMarked, ArrowRight, Calendar, Clock } from "lucide-react";

export const Writing: React.FC = () => {
  const { articles } = usePortfolioData();
  const [activeNote, setActiveNote] = useState<ArticleNote | null>(null);

  return (
    <section id="writing" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <BookMarked className="w-3.5 h-3.5" />
            <span>Digital Notebook</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Thoughts, Notes &amp; Learning
          </h2>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
            Personal study notes, reflections, and synthesizing ideas at the nexus of sacred learning and digital life.
          </p>
        </div>

        {/* Notes Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((note) => (
            <article
              key={note.id}
              className="group p-7 rounded-3xl border border-slate-200 dark:border-obsidian-750/80 bg-white dark:bg-[#0f151d] shadow-sm hover:border-emerald-500/40 hover:bg-slate-50/60 dark:hover:bg-[#121922] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                    {note.category}
                  </span>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {note.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {note.readTime}
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {note.title}
                </h3>

                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {note.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-obsidian-800 flex items-center justify-between">
                <span className="text-[11px] text-amber-600 dark:text-amber-500/80 font-mono">
                  {note.status}
                </span>
                <button
                  onClick={() => setActiveNote(note)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 group-hover:translate-x-1 transition-transform"
                >
                  <span>Read Note</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Modal */}
        <ArticleModal
          article={activeNote}
          onClose={() => setActiveNote(null)}
        />
      </div>
    </section>
  );
};
