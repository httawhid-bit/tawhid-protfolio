"use client";

import React, { useState } from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { QualificationItem } from "@/data/profile";
import { GraduationCap, Plus, Trash2, Edit2, Check, X, Award, CheckCircle2 } from "lucide-react";

export const EducationTab: React.FC = () => {
  const { profile, updateQualifications } = usePortfolioData();
  const [qualifications, setQualifications] = useState<QualificationItem[]>(profile.qualifications);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  // New Item State
  const [isAdding, setIsAdding] = useState(false);
  const [newItem, setNewItem] = useState<QualificationItem>({
    degree: "",
    institution: "",
    location: "",
    year: "",
    result: "",
    notes: "",
    highlight: false,
  });

  const handleSaveAll = (updated: QualificationItem[]) => {
    setQualifications(updated);
    updateQualifications(updated);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleUpdateItem = (index: number, updatedItem: QualificationItem) => {
    const updated = [...qualifications];
    updated[index] = updatedItem;
    handleSaveAll(updated);
    setEditingIndex(null);
  };

  const handleDeleteItem = (index: number) => {
    if (window.confirm("Are you sure you want to delete this qualification record?")) {
      const updated = qualifications.filter((_, i) => i !== index);
      handleSaveAll(updated);
    }
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.degree || !newItem.institution) return;
    const updated = [newItem, ...qualifications];
    handleSaveAll(updated);
    setIsAdding(false);
    setNewItem({
      degree: "",
      institution: "",
      location: "",
      year: "",
      result: "",
      notes: "",
      highlight: false,
    });
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-emerald-500" />
            <span>Academic Qualifications &amp; Degrees ({qualifications.length})</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Add, update, or reorder your formal academic degrees, madrasah qualifications, and certifications.
          </p>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-all self-start sm:self-auto"
        >
          {isAdding ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          <span>{isAdding ? "Cancel" : "Add New Qualification"}</span>
        </button>
      </div>

      {savedNotice && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4" />
          <span>Academic qualifications saved successfully!</span>
        </div>
      )}

      {/* Add New Qualification Form */}
      {isAdding && (
        <form
          onSubmit={handleAddItem}
          className="p-6 rounded-3xl border border-emerald-500/40 bg-white dark:bg-[#0f151d] shadow-md space-y-4 animate-fade-in"
        >
          <h3 className="text-sm font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
            <Plus className="w-4 h-4" />
            <span>Add New Degree / Certification</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Degree / Exam Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Master's in Islamic Studies"
                value={newItem.degree}
                onChange={(e) => setNewItem({ ...newItem, degree: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-xs text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Institution Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. International Islamic University Chittagong"
                value={newItem.institution}
                onChange={(e) => setNewItem({ ...newItem, institution: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Passing Year / Period
              </label>
              <input
                type="text"
                placeholder="e.g. 2024 – Present"
                value={newItem.year}
                onChange={(e) => setNewItem({ ...newItem, year: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-xs text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Result / CGPA / Division
              </label>
              <input
                type="text"
                placeholder="e.g. CGPA 3.858 / 4.00"
                value={newItem.result}
                onChange={(e) => setNewItem({ ...newItem, result: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-xs font-mono text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Location
              </label>
              <input
                type="text"
                placeholder="e.g. Chattogram, Bangladesh"
                value={newItem.location || ""}
                onChange={(e) => setNewItem({ ...newItem, location: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Curriculum Notes / Specialization
            </label>
            <textarea
              rows={2}
              placeholder="Brief description of major courses or achievements..."
              value={newItem.notes || ""}
              onChange={(e) => setNewItem({ ...newItem, notes: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={newItem.highlight || false}
                onChange={(e) => setNewItem({ ...newItem, highlight: e.target.checked })}
                className="rounded text-emerald-600 focus:ring-emerald-500"
              />
              <span>Highlight with emerald badge on website</span>
            </label>

            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm"
            >
              Add Qualification
            </button>
          </div>
        </form>
      )}

      {/* Qualifications List */}
      <div className="space-y-4">
        {qualifications.map((q, idx) => {
          const isEditing = editingIndex === idx;

          if (isEditing) {
            return (
              <EditItemForm
                key={idx}
                item={q}
                onSave={(updated) => handleUpdateItem(idx, updated)}
                onCancel={() => setEditingIndex(null)}
              />
            );
          }

          return (
            <div
              key={idx}
              className="p-5 rounded-2xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-[#0f151d] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 group hover:border-emerald-500/40 transition-all"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                    {q.year}
                  </span>
                  <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {q.result}
                  </span>
                  {q.highlight && (
                    <span className="text-[10px] uppercase font-bold px-2 py-0.2 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                      Highlighted
                    </span>
                  )}
                </div>

                <h4 className="text-base font-bold text-slate-900 dark:text-white">
                  {q.degree}
                </h4>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {q.institution} {q.location && `• ${q.location}`}
                </p>

                {q.notes && (
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-xl">
                    {q.notes}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                <button
                  onClick={() => setEditingIndex(idx)}
                  className="p-2 rounded-xl border border-slate-200 dark:border-obsidian-700 hover:bg-slate-100 dark:hover:bg-obsidian-800 text-slate-600 dark:text-slate-300 transition-colors"
                  title="Edit Qualification"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteItem(idx)}
                  className="p-2 rounded-xl border border-slate-200 dark:border-obsidian-700 hover:bg-red-500/10 text-slate-400 hover:text-red-500 transition-colors"
                  title="Delete Record"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Inline Subcomponent for Editing
const EditItemForm: React.FC<{
  item: QualificationItem;
  onSave: (updated: QualificationItem) => void;
  onCancel: () => void;
}> = ({ item, onSave, onCancel }) => {
  const [formData, setFormData] = useState<QualificationItem>({ ...item });

  return (
    <div className="p-6 rounded-2xl border border-amber-500/40 bg-slate-50 dark:bg-obsidian-900 space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
          Edit Qualification Record
        </h4>
        <div className="flex gap-2">
          <button
            onClick={() => onSave(formData)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Save</span>
          </button>
          <button
            onClick={onCancel}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-obsidian-700 text-slate-400 hover:text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          value={formData.degree}
          onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
          className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-obsidian-700 bg-white dark:bg-obsidian-850 text-xs font-bold"
          placeholder="Degree"
        />
        <input
          type="text"
          value={formData.institution}
          onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
          className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-obsidian-700 bg-white dark:bg-obsidian-850 text-xs"
          placeholder="Institution"
        />
      </div>

      <div className="grid grid-cols-3 gap-3">
        <input
          type="text"
          value={formData.year}
          onChange={(e) => setFormData({ ...formData, year: e.target.value })}
          className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-obsidian-700 bg-white dark:bg-obsidian-850 text-xs font-mono"
          placeholder="Year"
        />
        <input
          type="text"
          value={formData.result}
          onChange={(e) => setFormData({ ...formData, result: e.target.value })}
          className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-obsidian-700 bg-white dark:bg-obsidian-850 text-xs font-mono font-bold text-emerald-600"
          placeholder="Result"
        />
        <input
          type="text"
          value={formData.location || ""}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-obsidian-700 bg-white dark:bg-obsidian-850 text-xs"
          placeholder="Location"
        />
      </div>

      <textarea
        rows={2}
        value={formData.notes || ""}
        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
        className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-obsidian-700 bg-white dark:bg-obsidian-850 text-xs"
        placeholder="Curriculum notes..."
      />

      <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-700 dark:text-slate-300">
        <input
          type="checkbox"
          checked={formData.highlight || false}
          onChange={(e) => setFormData({ ...formData, highlight: e.target.checked })}
          className="rounded text-emerald-600 focus:ring-emerald-500"
        />
        <span>Highlight with emerald border</span>
      </label>
    </div>
  );
};
