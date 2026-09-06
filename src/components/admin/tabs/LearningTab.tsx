"use client";

import React, { useState } from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { LearningItem, LearningStatus } from "@/data/learning";
import { Sparkles, Plus, Trash2, Edit2, X, CheckCircle2 } from "lucide-react";

const CATEGORIES: LearningItem["category"][] = ["Academic & Sacred", "Technology & Design"];
const STATUSES: LearningStatus[] = ["Learning", "Practicing", "Building", "Exploring"];

export const LearningTab: React.FC = () => {
  const { learning, updateLearning } = usePortfolioData();
  const [items, setItems] = useState<LearningItem[]>(learning);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  // New Item State
  const [isAdding, setIsAdding] = useState(false);
  const [newItem, setNewItem] = useState<LearningItem>({
    id: "",
    topic: "",
    category: "Academic & Sacred",
    status: "Learning",
    focusArea: "",
  });

  const handleSaveAll = (updated: LearningItem[]) => {
    setItems(updated);
    updateLearning(updated);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleUpdateItem = (index: number, updatedItem: LearningItem) => {
    const updated = [...items];
    updated[index] = updatedItem;
    handleSaveAll(updated);
    setEditingIndex(null);
  };

  const handleDeleteItem = (index: number) => {
    if (window.confirm("Are you sure you want to remove this learning pursuit?")) {
      const updated = items.filter((_, i) => i !== index);
      handleSaveAll(updated);
    }
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.topic) return;
    const genId = newItem.id.trim() || newItem.topic.toLowerCase().replace(/[^a-z0-9]/g, "-");
    const readyItem: LearningItem = {
      ...newItem,
      id: genId,
    };
    const updated = [readyItem, ...items];
    handleSaveAll(updated);
    setIsAdding(false);
    setNewItem({
      id: "",
      topic: "",
      category: "Academic & Sacred",
      status: "Learning",
      focusArea: "",
    });
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-500" />
            <span>Currently Learning &amp; Active Pursuits ({items.length})</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Display your ongoing academic subjects and technical experiments.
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
            <span>{isAdding ? "Cancel" : "Add Pursuit"}</span>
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
            <span>Add Learning Focus</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Topic Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Classical Arabic (Nahw &amp; Sarf)"
                value={newItem.topic}
                onChange={(e) => setNewItem({ ...newItem, topic: e.target.value })}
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
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Focus Area Details</label>
            <input
              type="text"
              placeholder="e.g. Tafsir principles, Asbab an-Nuzul, and textual preservation history"
              value={newItem.focusArea}
              onChange={(e) => setNewItem({ ...newItem, focusArea: e.target.value })}
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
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
              Save Pursuit
            </button>
          </div>
        </form>
      )}

      {/* Grouped by Category */}
      {CATEGORIES.map((cat) => {
        const catItems = items.filter((i) => i.category === cat);
        return (
          <div key={cat} className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-obsidian-750 pb-1.5">
              {cat} ({catItems.length})
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {items.map((item, originalIdx) => {
                if (item.category !== cat) return null;
                const isEditing = editingIndex === originalIdx;

                if (isEditing) {
                  return (
                    <div key={item.id || originalIdx} className="sm:col-span-2">
                      <InlineLearningEditor
                        item={item}
                        onSave={(updated) => handleUpdateItem(originalIdx, updated)}
                        onCancel={() => setEditingIndex(null)}
                      />
                    </div>
                  );
                }

                return (
                  <div
                    key={item.id || originalIdx}
                    className="p-4 rounded-xl bg-white dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-750 shadow-sm flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">{item.topic}</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          {item.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                        {item.focusArea}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => setEditingIndex(originalIdx)}
                        className="p-1 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
                        title="Edit"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteItem(originalIdx)}
                        className="p-1 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                        title="Delete"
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
      })}
    </div>
  );
};

interface InlineLearningEditorProps {
  item: LearningItem;
  onSave: (updated: LearningItem) => void;
  onCancel: () => void;
}

const InlineLearningEditor: React.FC<InlineLearningEditorProps> = ({ item, onSave, onCancel }) => {
  const [formData, setFormData] = useState<LearningItem>({ ...item });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 rounded-xl bg-white dark:bg-obsidian-850 border border-emerald-500/40 shadow-lg space-y-3"
    >
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Editing: {item.topic}
        </h4>
        <button type="button" onClick={onCancel} className="text-slate-400 hover:text-slate-600">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Topic</label>
          <input
            type="text"
            required
            value={formData.topic}
            onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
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
        <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Focus Area</label>
        <input
          type="text"
          value={formData.focusArea}
          onChange={(e) => setFormData({ ...formData, focusArea: e.target.value })}
          className="mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-obsidian-750">
        <button
          type="button"
          onClick={onCancel}
          className="px-3 py-1 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-3 py-1 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-500"
        >
          Save Changes
        </button>
      </div>
    </form>
  );
};
