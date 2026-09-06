"use client";

import React, { useState } from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { ArticleNote } from "@/data/articles";
import { BookOpen, Plus, Trash2, Edit2, X, CheckCircle2, FileText } from "lucide-react";

const CATEGORIES: ArticleNote["category"][] = [
  "Qur'anic Studies",
  "Islamic Thought",
  "Technology",
  "AI & Ethics",
  "Education",
  "Personal Development",
  "Research Notes",
];

const STATUSES: ArticleNote["status"][] = ["Study Note", "Reflection", "Draft"];

export const ArticlesTab: React.FC = () => {
  const { articles, updateArticles } = usePortfolioData();
  const [items, setItems] = useState<ArticleNote[]>(articles);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  // New Item State
  const [isAdding, setIsAdding] = useState(false);
  const [newItem, setNewItem] = useState<ArticleNote>({
    id: "",
    title: "",
    category: "Qur'anic Studies",
    excerpt: "",
    content: [""],
    date: "Sep 2026",
    readTime: "3 min read",
    isNote: true,
    status: "Reflection",
  });

  const handleSaveAll = (updated: ArticleNote[]) => {
    setItems(updated);
    updateArticles(updated);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleUpdateItem = (index: number, updatedItem: ArticleNote) => {
    const updated = [...items];
    updated[index] = updatedItem;
    handleSaveAll(updated);
    setEditingIndex(null);
  };

  const handleDeleteItem = (index: number) => {
    if (window.confirm("Are you sure you want to delete this article / reflection?")) {
      const updated = items.filter((_, i) => i !== index);
      handleSaveAll(updated);
    }
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.title) return;
    const genId = newItem.id.trim() || newItem.title.toLowerCase().replace(/[^a-z0-9]/g, "-");
    const cleanParagraphs = newItem.content.filter((p) => p.trim().length > 0);

    const readyItem: ArticleNote = {
      ...newItem,
      id: genId,
      content: cleanParagraphs.length > 0 ? cleanParagraphs : [newItem.excerpt],
    };

    const updated = [readyItem, ...items];
    handleSaveAll(updated);
    setIsAdding(false);
    setNewItem({
      id: "",
      title: "",
      category: "Qur'anic Studies",
      excerpt: "",
      content: [""],
      date: "Sep 2026",
      readTime: "3 min read",
      isNote: true,
      status: "Reflection",
    });
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-500" />
            <span>Articles, Thoughts &amp; Notes ({items.length})</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Manage your intellectual writings on Tadabbur, Islamic epistemology, and technology ethics.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {savedNotice && (
            <span className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium animate-pulse">
              <CheckCircle2 className="w-4 h-4" />
              <span>Saved!</span>
            </span>
          )}
          <button
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-sm transition-all"
          >
            {isAdding ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            <span>{isAdding ? "Cancel" : "Write New Piece"}</span>
          </button>
        </div>
      </div>

      {/* Add New Form */}
      {isAdding && (
        <form
          onSubmit={handleAddItem}
          className="p-5 rounded-2xl bg-white dark:bg-obsidian-850 border border-emerald-500/40 shadow-lg space-y-4"
        >
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Plus className="w-4 h-4 text-emerald-500" />
            <span>New Writing Entry</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Title *</label>
              <input
                type="text"
                required
                placeholder="e.g. Tadabbur in the Age of Constant Distraction"
                value={newItem.title}
                onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Category</label>
              <select
                value={newItem.category}
                onChange={(e) => setNewItem({ ...newItem, category: e.target.value as any })}
                className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Status</label>
              <select
                value={newItem.status}
                onChange={(e) => setNewItem({ ...newItem, status: e.target.value as any })}
                className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Date</label>
              <input
                type="text"
                value={newItem.date}
                onChange={(e) => setNewItem({ ...newItem, date: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Read Time</label>
              <input
                type="text"
                value={newItem.readTime}
                onChange={(e) => setNewItem({ ...newItem, readTime: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Excerpt / Abstract</label>
            <textarea
              rows={2}
              placeholder="Short introductory hook shown on the writing card"
              value={newItem.excerpt}
              onChange={(e) => setNewItem({ ...newItem, excerpt: e.target.value })}
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Paragraphs */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Paragraphs</label>
            {newItem.content.map((para, pIdx) => (
              <div key={pIdx} className="flex items-start gap-2">
                <textarea
                  rows={2}
                  placeholder={`Paragraph #${pIdx + 1}`}
                  value={para}
                  onChange={(e) => {
                    const next = [...newItem.content];
                    next[pIdx] = e.target.value;
                    setNewItem({ ...newItem, content: next });
                  }}
                  className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (newItem.content.length > 1) {
                      setNewItem({
                        ...newItem,
                        content: newItem.content.filter((_, i) => i !== pIdx),
                      });
                    }
                  }}
                  className="text-slate-400 hover:text-red-500 p-1 mt-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => setNewItem({ ...newItem, content: [...newItem.content, ""] })}
              className="text-[11px] text-emerald-600 hover:text-emerald-500 font-medium flex items-center gap-1"
            >
              <Plus className="w-3 h-3" />
              <span>Add another paragraph</span>
            </button>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-obsidian-750">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-3 py-1.5 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-500"
            >
              Save Article
            </button>
          </div>
        </form>
      )}

      {/* List */}
      <div className="space-y-4">
        {items.map((art, idx) => {
          const isEditing = editingIndex === idx;

          if (isEditing) {
            return (
              <InlineArticleEditor
                key={art.id || idx}
                item={art}
                onSave={(updated) => handleUpdateItem(idx, updated)}
                onCancel={() => setEditingIndex(null)}
              />
            );
          }

          return (
            <div
              key={art.id || idx}
              className="p-5 rounded-2xl bg-white dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-750 shadow-sm flex flex-col sm:flex-row items-start justify-between gap-4"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    {art.category}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300">
                    {art.status}
                  </span>
                  <span className="text-[11px] text-slate-400">• {art.date}</span>
                  <span className="text-[11px] text-slate-400">• {art.readTime}</span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white">{art.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">{art.excerpt}</p>

                <p className="text-[11px] text-slate-400">
                  {art.content.length} {art.content.length === 1 ? "paragraph" : "paragraphs"}
                </p>
              </div>

              <div className="flex items-center gap-1 shrink-0 self-end sm:self-start">
                <button
                  onClick={() => setEditingIndex(idx)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
                  title="Edit Article"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDeleteItem(idx)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                  title="Delete Article"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface InlineArticleEditorProps {
  item: ArticleNote;
  onSave: (updated: ArticleNote) => void;
  onCancel: () => void;
}

const InlineArticleEditor: React.FC<InlineArticleEditorProps> = ({ item, onSave, onCancel }) => {
  const [formData, setFormData] = useState<ArticleNote>({ ...item });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanParagraphs = formData.content.filter((p) => p.trim().length > 0);
    onSave({ ...formData, content: cleanParagraphs });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-5 rounded-2xl bg-white dark:bg-obsidian-850 border border-emerald-500/40 shadow-lg space-y-4"
    >
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Editing Article
        </h4>
        <button type="button" onClick={onCancel} className="text-slate-400 hover:text-slate-600">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Title</label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Category</label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
            className="mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Status</label>
          <select
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
            className="mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Excerpt</label>
        <textarea
          rows={2}
          value={formData.excerpt}
          onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
          className="mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* Paragraphs */}
      <div className="space-y-2">
        <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Paragraphs</label>
        {formData.content.map((para, pIdx) => (
          <div key={pIdx} className="flex items-start gap-2">
            <textarea
              rows={2}
              value={para}
              onChange={(e) => {
                const next = [...formData.content];
                next[pIdx] = e.target.value;
                setFormData({ ...formData, content: next });
              }}
              className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              type="button"
              onClick={() => {
                if (formData.content.length > 1) {
                  setFormData({
                    ...formData,
                    content: formData.content.filter((_, i) => i !== pIdx),
                  });
                }
              }}
              className="text-slate-400 hover:text-red-500 p-1 mt-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => setFormData({ ...formData, content: [...formData.content, ""] })}
          className="text-[11px] text-emerald-600 hover:text-emerald-500 font-medium flex items-center gap-1"
        >
          <Plus className="w-3 h-3" />
          <span>Add paragraph</span>
        </button>
      </div>

      <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-obsidian-750">
        <button
          type="button"
          onClick={onCancel}
          className="px-3 py-1.5 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-500"
        >
          Save Changes
        </button>
      </div>
    </form>
  );
};
