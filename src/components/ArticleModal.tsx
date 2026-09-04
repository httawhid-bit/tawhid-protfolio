"use client";

import React, { useEffect } from "react";
import { ArticleNote } from "@/data/articles";
import { X, BookOpen, Calendar, Clock, Bookmark } from "lucide-react";

interface ArticleModalProps {
  article: ArticleNote | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (article) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-obsidian-700 bg-[#0f151d] p-6 sm:p-10 shadow-2xl z-10 animate-fade-up">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                {article.category}
              </span>
              <span className="text-xs text-amber-500/90 font-mono">
                {article.status}
              </span>
            </div>
            <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {article.title}
            </h3>
            <div className="flex items-center gap-3 text-xs text-slate-400 pt-1">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                {article.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                {article.readTime}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Note"
            className="p-2 rounded-xl border border-obsidian-750 bg-obsidian-850 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-8 space-y-4 text-base text-slate-300 leading-relaxed border-t border-obsidian-800 pt-6">
          {article.content.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-8 p-4 rounded-xl border border-obsidian-800 bg-obsidian-900/80 text-xs text-slate-400 flex items-center gap-2">
          <Bookmark className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            Personal study note by Muhammad Tawhid. Part of an ongoing notebook exploring knowledge and technology.
          </span>
        </div>

        <div className="mt-6 pt-4 border-t border-obsidian-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-obsidian-800 border border-obsidian-700 text-slate-300 hover:text-white"
          >
            Close Note
          </button>
        </div>
      </div>
    </div>
  );
};
