"use client";

import React, { useState } from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { ResearchQuestion } from "@/data/research";
import { Compass, Plus, Trash2, Edit2, X, CheckCircle2 } from "lucide-react";

const FIELDS: ResearchQuestion["field"][] = [
  "Islamic EdTech",
  "AI & Epistemology",
  "Knowledge Systems",
  "Islamic Economics",
  "Pedagogy",
];

const STATUSES: ResearchQuestion["status"][] = ["Inquiring", "Reading", "Synthesizing"];

export const ResearchTab: React.FC = () => {
  const { research, updateResearch } = usePortfolioData();
  const [items, setItems] = useState<ResearchQuestion[]>(research);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  // New Item State
  const [isAdding, setIsAdding] = useState(false);
  const [newItem, setNewItem] = useState<ResearchQuestion>({
    id: "",
    number: `0${items.length + 1}`,
    question: "",
    field: "Islamic EdTech",
    context: "",
    status: "Inquiring",
  });

  const handleSaveAll = (updated: ResearchQuestion[]) => {
    setItems(updated);
    updateResearch(updated);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleUpdateItem = (index: number, updatedItem: ResearchQuestion) => {
    const updated = [...items];
    updated[index] = updatedItem;
    handleSaveAll(updated);
    setEditingIndex(null);
  };

  const handleDeleteItem = (index: number) => {
    if (window.confirm("Are you sure you want to delete this research inquiry?")) {
      const updated = items.filter((_, i) => i !== index);
      handleSaveAll(updated);
    }
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.question) return;
    const genId = newItem.id.trim() || `q${Date.now().toString().slice(-4)}`;
    const readyItem: ResearchQuestion = {
      ...newItem,
      id: genId,
    };
    const updated = [readyItem, ...items];
    handleSaveAll(updated);
    setIsAdding(false);
    setNewItem({
      id: "",
      number: `0${updated.length + 1}`,
      question: "",
      field: "Islamic EdTech",
      context: "",
      status: "Inquiring",
    });
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Compass className="w-5 h-5 text-emerald-500" />
            <span>Research Questions &amp; Inquiries ({items.length})</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Core scholarly problems you are actively examining across Sacred Sciences, AI, and EdTech.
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
            <span>{isAdding ? "Cancel" : "Add Inquiry"}</span>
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
            <span>New Research Inquiry</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Inquiry #</label>
              <input
                type="text"
                value={newItem.number}
                onChange={(e) => setNewItem({ ...newItem, number: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Field</label>
              <select
                value={newItem.field}
                onChange={(e) => setNewItem({ ...newItem, field: e.target.value as any })}
                className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {FIELDS.map((f) => (
                  <option key={f} value={f}>{f}</option>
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
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Research Question *</label>
            <input
              type="text"
              required
              placeholder="e.g. How can modern technology elevate Islamic education without eroding traditional pedagogical depth?"
              value={newItem.question}
              onChange={(e) => setNewItem({ ...newItem, question: e.target.value })}
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Context &amp; Analytical Framework</label>
            <textarea
              rows={3}
              placeholder="Elaborate on the tensions, nuances, and theoretical questions being investigated"
              value={newItem.context}
              onChange={(e) => setNewItem({ ...newItem, context: e.target.value })}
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
              Save Inquiry
            </button>
          </div>
        </form>
      )}

      {/* List */}
      <div className="space-y-4">
        {items.map((res, idx) => {
          const isEditing = editingIndex === idx;

          if (isEditing) {
            return (
              <InlineResearchEditor
                key={res.id || idx}
                item={res}
                onSave={(updated) => handleUpdateItem(idx, updated)}
                onCancel={() => setEditingIndex(null)}
              />
            );
          }

          return (
            <div
              key={res.id || idx}
              className="p-5 rounded-2xl bg-white dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-750 shadow-sm flex flex-col sm:flex-row items-start justify-between gap-4"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {res.number}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    {res.field}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300">
                    {res.status}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{res.question}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{res.context}</p>
              </div>

              <div className="flex items-center gap-1 shrink-0 self-end sm:self-start">
                <button
                  onClick={() => setEditingIndex(idx)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
                  title="Edit Inquiry"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDeleteItem(idx)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                  title="Delete Inquiry"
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

interface InlineResearchEditorProps {
  item: ResearchQuestion;
  onSave: (updated: ResearchQuestion) => void;
  onCancel: () => void;
}

const InlineResearchEditor: React.FC<InlineResearchEditorProps> = ({ item, onSave, onCancel }) => {
  const [formData, setFormData] = useState<ResearchQuestion>({ ...item });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-5 rounded-2xl bg-white dark:bg-obsidian-850 border border-emerald-500/40 shadow-lg space-y-4"
    >
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Editing Research Question
        </h4>
        <button type="button" onClick={onCancel} className="text-slate-400 hover:text-slate-600">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Inquiry #</label>
          <input
            type="text"
            value={formData.number}
            onChange={(e) => setFormData({ ...formData, number: e.target.value })}
            className="mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Field</label>
          <select
            value={formData.field}
            onChange={(e) => setFormData({ ...formData, field: e.target.value as any })}
            className="mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {FIELDS.map((f) => (
              <option key={f} value={f}>{f}</option>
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
        <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Question</label>
        <input
          type="text"
          required
          value={formData.question}
          onChange={(e) => setFormData({ ...formData, question: e.target.value })}
          className="mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      <div>
        <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Context</label>
        <textarea
          rows={3}
          value={formData.context}
          onChange={(e) => setFormData({ ...formData, context: e.target.value })}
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
