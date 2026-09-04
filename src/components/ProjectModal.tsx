"use client";

import React, { useEffect } from "react";
import { ProjectItem } from "@/data/projects";
import { X, CheckCircle2, Cpu, Tag, ExternalLink, AlertCircle } from "lucide-react";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const getStatusColor = (status: ProjectItem["status"]) => {
    switch (status) {
      case "Building":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
      case "Exploring":
        return "bg-teal-500/10 text-teal-400 border-teal-500/30";
      case "Concept":
        return "bg-amber-500/10 text-amber-400 border-amber-500/30";
      case "Completed":
        return "bg-sky-500/10 text-sky-400 border-sky-500/30";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Dialog Box */}
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-obsidian-700 bg-[#0f151d] p-6 sm:p-8 shadow-2xl text-slate-100 z-10 animate-fade-up">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStatusColor(
                  project.status
                )}`}
              >
                {project.status}
              </span>
              <span className="text-xs text-slate-400 font-medium">
                {project.category}
              </span>
            </div>
            <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {project.title}
            </h3>
            <p className="text-sm text-emerald-400 font-medium mt-0.5">
              {project.subtitle}
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Project Details"
            className="p-2 rounded-xl border border-obsidian-750 bg-obsidian-850 text-slate-400 hover:text-white hover:border-emerald-500/40 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Long Description */}
        <div className="mt-6 space-y-4 text-sm text-slate-300 leading-relaxed">
          <p>{project.description}</p>
        </div>

        {/* Key Features */}
        <div className="mt-6 p-5 rounded-2xl border border-obsidian-750 bg-obsidian-900/80">
          <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
            <Cpu className="w-4 h-4" />
            Key Architecture &amp; Capabilities
          </h4>
          <ul className="mt-3 space-y-2">
            {project.keyFeatures.map((feature, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Tags */}
        <div className="mt-6">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2 mb-2">
            <Tag className="w-3.5 h-3.5" />
            Technologies &amp; Methodologies
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.techTags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-xs rounded-md border border-obsidian-700 bg-obsidian-800 text-slate-300 font-mono"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Authenticity Note */}
        <div className="mt-6 p-3.5 rounded-xl border border-obsidian-750/70 bg-[#0c1218] text-xs text-slate-400 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
          <span>
            {project.isPlaceholderUrl
              ? "This project is currently in active design/exploration phase. Live deployment link will be attached upon public release."
              : "Live demo available."}
          </span>
        </div>

        {/* Footer actions */}
        <div className="mt-6 pt-4 border-t border-obsidian-750 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-lg border border-obsidian-700 bg-obsidian-800 text-slate-300 hover:text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
