"use client";

import React, { useState } from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { CreativeItem, creativeCategories, CreativeCategory } from "@/data/creative";
import { Palette, Plus, Trash2, Edit2, X, CheckCircle2 } from "lucide-react";

const VALID_CATEGORIES = creativeCategories.filter((c) => c !== "All") as Exclude<CreativeCategory, "All">[];

export const CreativeTab: React.FC = () => {
  const { creative, updateCreative } = usePortfolioData();
  const [items, setItems] = useState<CreativeItem[]>(creative);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  // New Item State
  const [isAdding, setIsAdding] = useState(false);
  const [newItem, setNewItem] = useState<CreativeItem>({
    id: "",
    title: "",
    category: "Digital Interfaces",
    description: "",
    accentColor: "from-emerald-950 to-teal-900",
    aspectRatio: "landscape",
    tags: [""],
    year: "2026",
  });

  const handleSaveAll = (updated: CreativeItem[]) => {
    setItems(updated);
    updateCreative(updated);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleUpdateItem = (index: number, updatedItem: CreativeItem) => {
    const updated = [...items];
    updated[index] = updatedItem;
    handleSaveAll(updated);
    setEditingIndex(null);
  };

  const handleDeleteItem = (index: number) => {
    if (window.confirm("Are you sure you want to delete this creative work item?")) {
      const updated = items.filter((_, i) => i !== index);
      handleSaveAll(updated);
    }
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.title) return;
    const genId = newItem.id.trim() || newItem.title.toLowerCase().replace(/[^a-z0-9]/g, "-");
    const cleanTags = newItem.tags.filter((t) => t.trim().length > 0);

    const readyItem: CreativeItem = {
      ...newItem,
      id: genId,
      tags: cleanTags,
    };

    const updated = [readyItem, ...items];
    handleSaveAll(updated);
    setIsAdding(false);
    setNewItem({
      id: "",
      title: "",
      category: "Digital Interfaces",
      description: "",
      accentColor: "from-emerald-950 to-teal-900",
      aspectRatio: "landscape",
      tags: [""],
      year: "2026",
    });
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Palette className="w-5 h-5 text-emerald-500" />
            <span>Creative Work &amp; Visuals ({items.length})</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Manage your UI mockups, Islamic calligraphy, social assets, and branding showcases.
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
            <span>{isAdding ? "Cancel" : "Add Creative Work"}</span>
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
            <span>Add Creative Work</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Title *</label>
              <input
                type="text"
                required
                placeholder="e.g. MosqueBoard TV Display Interface"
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
                {VALID_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Aspect Ratio</label>
              <select
                value={newItem.aspectRatio}
                onChange={(e) => setNewItem({ ...newItem, aspectRatio: e.target.value as any })}
                className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="landscape">Landscape (16:9)</option>
                <option value="portrait">Portrait (9:16)</option>
                <option value="square">Square (1:1)</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Year</label>
              <input
                type="text"
                value={newItem.year}
                onChange={(e) => setNewItem({ ...newItem, year: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Description</label>
            <textarea
              rows={2}
              placeholder="Visual design context and rationale"
              value={newItem.description}
              onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Gradient Accent</label>
              <input
                type="text"
                placeholder="e.g. from-emerald-950 to-teal-900"
                value={newItem.accentColor}
                onChange={(e) => setNewItem({ ...newItem, accentColor: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Tags (Comma separated)</label>
              <input
                type="text"
                placeholder="UI Design, Digital Signage, Figma"
                value={newItem.tags.join(", ")}
                onChange={(e) =>
                  setNewItem({
                    ...newItem,
                    tags: e.target.value.split(",").map((t) => t.trim()),
                  })
                }
                className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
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
              Save Creative Item
            </button>
          </div>
        </form>
      )}

      {/* Items List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map((item, idx) => {
          const isEditing = editingIndex === idx;

          if (isEditing) {
            return (
              <div key={item.id || idx} className="sm:col-span-2">
                <InlineCreativeEditor
                  item={item}
                  onSave={(updated) => handleUpdateItem(idx, updated)}
                  onCancel={() => setEditingIndex(null)}
                />
              </div>
            );
          }

          return (
            <div
              key={item.id || idx}
              className="p-4 rounded-2xl bg-white dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-750 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    {item.category}
                  </span>
                  <span className="text-[10px] text-slate-400">{item.year}</span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{item.description}</p>

                <div className="flex flex-wrap gap-1 pt-1">
                  {item.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-1.5 py-0.5 rounded text-[10px] bg-slate-100 dark:bg-obsidian-800 text-slate-500 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-1 pt-3 mt-3 border-t border-slate-100 dark:border-obsidian-750">
                <button
                  onClick={() => setEditingIndex(idx)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
                  title="Edit"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDeleteItem(idx)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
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
};

interface InlineCreativeEditorProps {
  item: CreativeItem;
  onSave: (updated: CreativeItem) => void;
  onCancel: () => void;
}

const InlineCreativeEditor: React.FC<InlineCreativeEditorProps> = ({ item, onSave, onCancel }) => {
  const [formData, setFormData] = useState<CreativeItem>({ ...item });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTags = formData.tags.filter((t) => t.trim().length > 0);
    onSave({ ...formData, tags: cleanTags });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-5 rounded-2xl bg-white dark:bg-obsidian-850 border border-emerald-500/40 shadow-lg space-y-4"
    >
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Editing: {item.title}
        </h4>
        <button type="button" onClick={onCancel} className="text-slate-400 hover:text-slate-600">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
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
            {VALID_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Description</label>
        <textarea
          rows={2}
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      <div>
        <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Tags</label>
        <input
          type="text"
          value={formData.tags.join(", ")}
          onChange={(e) =>
            setFormData({
              ...formData,
              tags: e.target.value.split(",").map((t) => t.trim()),
            })
          }
          className="mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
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
