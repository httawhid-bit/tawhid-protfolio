"use client";

import React, { useState } from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { ExperienceItem } from "@/data/profile";
import { Briefcase, Plus, Trash2, Edit2, X, CheckCircle2 } from "lucide-react";

export const ExperienceTab: React.FC = () => {
  const { profile, updateExperiences } = usePortfolioData();
  const [experiences, setExperiences] = useState<ExperienceItem[]>(profile.experiences);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  // New Item State
  const [isAdding, setIsAdding] = useState(false);
  const [newItem, setNewItem] = useState<ExperienceItem>({
    role: "",
    institution: "",
    location: "",
    period: "",
    isCurrent: false,
    responsibilities: [""],
  });

  const handleSaveAll = (updated: ExperienceItem[]) => {
    setExperiences(updated);
    updateExperiences(updated);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleUpdateItem = (index: number, updatedItem: ExperienceItem) => {
    const updated = [...experiences];
    updated[index] = updatedItem;
    handleSaveAll(updated);
    setEditingIndex(null);
  };

  const handleDeleteItem = (index: number) => {
    if (window.confirm("Are you sure you want to delete this experience record?")) {
      const updated = experiences.filter((_, i) => i !== index);
      handleSaveAll(updated);
    }
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.role || !newItem.institution) return;
    const cleanResponsibilities = newItem.responsibilities.filter((r) => r.trim().length > 0);
    const updated = [{ ...newItem, responsibilities: cleanResponsibilities }, ...experiences];
    handleSaveAll(updated);
    setIsAdding(false);
    setNewItem({
      role: "",
      institution: "",
      location: "",
      period: "",
      isCurrent: false,
      responsibilities: [""],
    });
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-emerald-500" />
            <span>Teaching &amp; Career Experience ({experiences.length})</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Manage your academic instruction positions, research roles, and madrasah teaching engagements.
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
            <span>{isAdding ? "Cancel" : "Add Experience"}</span>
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
            <span>Add New Experience Record</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Designation / Role *</label>
              <input
                type="text"
                required
                placeholder="e.g. Arabic &amp; Hifz Instructor"
                value={newItem.role}
                onChange={(e) => setNewItem({ ...newItem, role: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Institution / Organization *</label>
              <input
                type="text"
                required
                placeholder="e.g. Al Kabir Academy"
                value={newItem.institution}
                onChange={(e) => setNewItem({ ...newItem, institution: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Location</label>
              <input
                type="text"
                placeholder="e.g. Cox's Bazar, Bangladesh"
                value={newItem.location}
                onChange={(e) => setNewItem({ ...newItem, location: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Period / Duration</label>
              <input
                type="text"
                placeholder="e.g. 2023 – Present"
                value={newItem.period}
                onChange={(e) => setNewItem({ ...newItem, period: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="isCurrentNew"
              checked={newItem.isCurrent}
              onChange={(e) => setNewItem({ ...newItem, isCurrent: e.target.checked })}
              className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4"
            />
            <label htmlFor="isCurrentNew" className="text-xs text-slate-700 dark:text-slate-300">
              Currently holding this position
            </label>
          </div>

          {/* Responsibilities */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Key Responsibilities (One per line)</label>
            {newItem.responsibilities.map((resp, rIdx) => (
              <div key={rIdx} className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder={`Responsibility #${rIdx + 1}`}
                  value={resp}
                  onChange={(e) => {
                    const next = [...newItem.responsibilities];
                    next[rIdx] = e.target.value;
                    setNewItem({ ...newItem, responsibilities: next });
                  }}
                  className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (newItem.responsibilities.length > 1) {
                      setNewItem({
                        ...newItem,
                        responsibilities: newItem.responsibilities.filter((_, i) => i !== rIdx),
                      });
                    }
                  }}
                  className="text-slate-400 hover:text-red-500 p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => setNewItem({ ...newItem, responsibilities: [...newItem.responsibilities, ""] })}
              className="text-[11px] text-emerald-600 hover:text-emerald-500 font-medium flex items-center gap-1"
            >
              <Plus className="w-3 h-3" />
              <span>Add another bullet point</span>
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
              Save Experience
            </button>
          </div>
        </form>
      )}

      {/* Experience List */}
      <div className="space-y-4">
        {experiences.map((exp, idx) => {
          const isEditing = editingIndex === idx;

          if (isEditing) {
            return (
              <InlineExperienceEditor
                key={idx}
                item={exp}
                onSave={(updated) => handleUpdateItem(idx, updated)}
                onCancel={() => setEditingIndex(null)}
              />
            );
          }

          return (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-white dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-750 shadow-sm flex flex-col sm:flex-row items-start justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{exp.role}</h3>
                  {exp.isCurrent && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      Current Role
                    </span>
                  )}
                </div>

                <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  {exp.institution} {exp.location && `• ${exp.location}`}
                </p>

                <p className="text-[11px] text-slate-400">{exp.period}</p>

                {exp.responsibilities && exp.responsibilities.length > 0 && (
                  <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-400 list-disc list-inside">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx}>{resp}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex items-center gap-1 shrink-0 self-end sm:self-start">
                <button
                  onClick={() => setEditingIndex(idx)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
                  title="Edit Experience"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDeleteItem(idx)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                  title="Delete Experience"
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

interface InlineExperienceEditorProps {
  item: ExperienceItem;
  onSave: (updated: ExperienceItem) => void;
  onCancel: () => void;
}

const InlineExperienceEditor: React.FC<InlineExperienceEditorProps> = ({ item, onSave, onCancel }) => {
  const [formData, setFormData] = useState<ExperienceItem>({ ...item });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanResponsibilities = formData.responsibilities.filter((r) => r.trim().length > 0);
    onSave({ ...formData, responsibilities: cleanResponsibilities });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-5 rounded-2xl bg-white dark:bg-obsidian-850 border border-emerald-500/40 shadow-lg space-y-4"
    >
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Editing Experience Record
        </h4>
        <button type="button" onClick={onCancel} className="text-slate-400 hover:text-slate-600">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Designation / Role</label>
          <input
            type="text"
            required
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            className="mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Institution</label>
          <input
            type="text"
            required
            value={formData.institution}
            onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
            className="mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Location</label>
          <input
            type="text"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            className="mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Period</label>
          <input
            type="text"
            value={formData.period}
            onChange={(e) => setFormData({ ...formData, period: e.target.value })}
            className="mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id={`isCurrent-${formData.role}`}
          checked={formData.isCurrent}
          onChange={(e) => setFormData({ ...formData, isCurrent: e.target.checked })}
          className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4"
        />
        <label htmlFor={`isCurrent-${formData.role}`} className="text-xs text-slate-700 dark:text-slate-300">
          Currently holding this position
        </label>
      </div>

      {/* Responsibilities */}
      <div className="space-y-2">
        <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Responsibilities</label>
        {formData.responsibilities.map((resp, rIdx) => (
          <div key={rIdx} className="flex items-center gap-2">
            <input
              type="text"
              value={resp}
              onChange={(e) => {
                const next = [...formData.responsibilities];
                next[rIdx] = e.target.value;
                setFormData({ ...formData, responsibilities: next });
              }}
              className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              type="button"
              onClick={() => {
                if (formData.responsibilities.length > 1) {
                  setFormData({
                    ...formData,
                    responsibilities: formData.responsibilities.filter((_, i) => i !== rIdx),
                  });
                }
              }}
              className="text-slate-400 hover:text-red-500 p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => setFormData({ ...formData, responsibilities: [...formData.responsibilities, ""] })}
          className="text-[11px] text-emerald-600 hover:text-emerald-500 font-medium flex items-center gap-1"
        >
          <Plus className="w-3 h-3" />
          <span>Add another bullet point</span>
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
