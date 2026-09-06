"use client";

import React, { useState } from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { ProjectItem, ProjectStatus } from "@/data/projects";
import { FolderKanban, Plus, Trash2, Edit2, X, Star, ExternalLink, CheckCircle2 } from "lucide-react";

const CATEGORIES: ProjectItem["category"][] = [
  "Islamic Tech",
  "Artificial Intelligence",
  "EdTech Systems",
  "Automation Tools",
  "Personal Growth",
];

const STATUSES: ProjectStatus[] = ["Building", "Exploring", "Concept", "Completed"];

export const ProjectsTab: React.FC = () => {
  const { projects, updateProjects } = usePortfolioData();
  const [items, setItems] = useState<ProjectItem[]>(projects);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  // New Item State
  const [isAdding, setIsAdding] = useState(false);
  const [newItem, setNewItem] = useState<ProjectItem>({
    id: "",
    title: "",
    subtitle: "",
    category: "Islamic Tech",
    status: "Building",
    summary: "",
    description: "",
    keyFeatures: [""],
    techTags: [""],
    demoUrl: "",
    githubUrl: "",
    isPlaceholderUrl: false,
    featured: true,
  });

  const handleSaveAll = (updated: ProjectItem[]) => {
    setItems(updated);
    updateProjects(updated);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleUpdateItem = (index: number, updatedItem: ProjectItem) => {
    const updated = [...items];
    updated[index] = updatedItem;
    handleSaveAll(updated);
    setEditingIndex(null);
  };

  const handleDeleteItem = (index: number) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      const updated = items.filter((_, i) => i !== index);
      handleSaveAll(updated);
    }
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.title) return;
    const genId = newItem.id.trim() || newItem.title.toLowerCase().replace(/[^a-z0-9]/g, "-");
    const cleanFeatures = newItem.keyFeatures.filter((f) => f.trim().length > 0);
    const cleanTags = newItem.techTags.filter((t) => t.trim().length > 0);

    const readyItem: ProjectItem = {
      ...newItem,
      id: genId,
      keyFeatures: cleanFeatures,
      techTags: cleanTags,
    };

    const updated = [readyItem, ...items];
    handleSaveAll(updated);
    setIsAdding(false);
    setNewItem({
      id: "",
      title: "",
      subtitle: "",
      category: "Islamic Tech",
      status: "Building",
      summary: "",
      description: "",
      keyFeatures: [""],
      techTags: [""],
      demoUrl: "",
      githubUrl: "",
      isPlaceholderUrl: false,
      featured: true,
    });
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FolderKanban className="w-5 h-5 text-emerald-500" />
            <span>Projects Showcase ({items.length})</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Manage your digital tools, Islamic tech applications, and open-source initiatives.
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
            <span>{isAdding ? "Cancel" : "Add Project"}</span>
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
            <span>Create New Project</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Project Title *</label>
              <input
                type="text"
                required
                placeholder="e.g. MosqueBoard"
                value={newItem.title}
                onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Subtitle / Tagline</label>
              <input
                type="text"
                placeholder="e.g. Digital Mosque Display &amp; Prayer Times"
                value={newItem.subtitle}
                onChange={(e) => setNewItem({ ...newItem, subtitle: e.target.value })}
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
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Short Summary</label>
            <textarea
              rows={2}
              placeholder="Brief 1-2 sentence description shown on project cards"
              value={newItem.summary}
              onChange={(e) => setNewItem({ ...newItem, summary: e.target.value })}
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Full Description</label>
            <textarea
              rows={3}
              placeholder="Comprehensive architectural overview and details"
              value={newItem.description}
              onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Tech Tags */}
          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Tech Stack Tags (Comma separated)</label>
            <input
              type="text"
              placeholder="e.g. Next.js, TypeScript, Tailwind CSS, PWA"
              value={newItem.techTags.join(", ")}
              onChange={(e) =>
                setNewItem({
                  ...newItem,
                  techTags: e.target.value.split(",").map((t) => t.trim()),
                })
              }
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Demo URL</label>
              <input
                type="text"
                placeholder="https://..."
                value={newItem.demoUrl || ""}
                onChange={(e) => setNewItem({ ...newItem, demoUrl: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600 dark:text-slate-300">GitHub URL</label>
              <input
                type="text"
                placeholder="https://github.com/..."
                value={newItem.githubUrl || ""}
                onChange={(e) => setNewItem({ ...newItem, githubUrl: e.target.value })}
                className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-6 pt-1">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={newItem.featured}
                onChange={(e) => setNewItem({ ...newItem, featured: e.target.checked })}
                className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4"
              />
              <span>Feature on homepage</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={newItem.isPlaceholderUrl}
                onChange={(e) => setNewItem({ ...newItem, isPlaceholderUrl: e.target.checked })}
                className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4"
              />
              <span>Demo URL is placeholder</span>
            </label>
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
              Save Project
            </button>
          </div>
        </form>
      )}

      {/* Projects List */}
      <div className="space-y-4">
        {items.map((proj, idx) => {
          const isEditing = editingIndex === idx;

          if (isEditing) {
            return (
              <InlineProjectEditor
                key={proj.id || idx}
                item={proj}
                onSave={(updated) => handleUpdateItem(idx, updated)}
                onCancel={() => setEditingIndex(null)}
              />
            );
          }

          return (
            <div
              key={proj.id || idx}
              className="p-5 rounded-2xl bg-white dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-750 shadow-sm flex flex-col sm:flex-row items-start justify-between gap-4"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{proj.title}</h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    {proj.category}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-300">
                    {proj.status}
                  </span>
                  {proj.featured && (
                    <span className="flex items-center gap-1 text-[10px] text-amber-500 font-semibold">
                      <Star className="w-3 h-3 fill-amber-500" />
                      <span>Featured</span>
                    </span>
                  )}
                </div>

                {proj.subtitle && (
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-300">{proj.subtitle}</p>
                )}

                <p className="text-xs text-slate-500 dark:text-slate-400">{proj.summary}</p>

                {proj.techTags && proj.techTags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.techTags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded-md text-[10px] bg-slate-100 dark:bg-obsidian-800 text-slate-600 dark:text-slate-400 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-1 shrink-0 self-end sm:self-start">
                {proj.demoUrl && proj.demoUrl !== "#" && (
                  <a
                    href={proj.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-600 transition-colors"
                    title="Live Demo"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  onClick={() => setEditingIndex(idx)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
                  title="Edit Project"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDeleteItem(idx)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                  title="Delete Project"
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

interface InlineProjectEditorProps {
  item: ProjectItem;
  onSave: (updated: ProjectItem) => void;
  onCancel: () => void;
}

const InlineProjectEditor: React.FC<InlineProjectEditorProps> = ({ item, onSave, onCancel }) => {
  const [formData, setFormData] = useState<ProjectItem>({ ...item });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanFeatures = formData.keyFeatures.filter((f) => f.trim().length > 0);
    const cleanTags = formData.techTags.filter((t) => t.trim().length > 0);
    onSave({ ...formData, keyFeatures: cleanFeatures, techTags: cleanTags });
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
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Subtitle</label>
          <input
            type="text"
            value={formData.subtitle}
            onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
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
        <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Summary</label>
        <textarea
          rows={2}
          value={formData.summary}
          onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
          className="mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      <div>
        <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Tech Stack Tags (Comma separated)</label>
        <input
          type="text"
          value={formData.techTags.join(", ")}
          onChange={(e) =>
            setFormData({
              ...formData,
              techTags: e.target.value.split(",").map((t) => t.trim()),
            })
          }
          className="mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Demo URL</label>
          <input
            type="text"
            value={formData.demoUrl || ""}
            onChange={(e) => setFormData({ ...formData, demoUrl: e.target.value })}
            className="mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-slate-600 dark:text-slate-300">GitHub URL</label>
          <input
            type="text"
            value={formData.githubUrl || ""}
            onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
            className="mt-1 w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-6 pt-1">
        <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={formData.featured}
            onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
            className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4"
          />
          <span>Feature on homepage</span>
        </label>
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
