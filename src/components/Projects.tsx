"use client";

import React, { useState } from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { ProjectItem } from "@/data/projects";
import { ProjectModal } from "./ProjectModal";
import { FolderGit2, ArrowUpRight, Cpu, Layers, Sparkles } from "lucide-react";

export const Projects: React.FC = () => {
  const { projects } = usePortfolioData();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const categories = [
    "All",
    "Islamic Tech",
    "Artificial Intelligence",
    "EdTech Systems",
    "Automation Tools",
    "Personal Growth",
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const getStatusBadge = (status: ProjectItem["status"]) => {
    switch (status) {
      case "Building":
        return {
          label: "Building",
          classes: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
        };
      case "Exploring":
        return {
          label: "Exploring",
          classes: "bg-teal-500/10 text-teal-400 border-teal-500/30",
        };
      case "Concept":
        return {
          label: "Concept",
          classes: "bg-amber-500/10 text-amber-400 border-amber-500/30",
        };
      case "Completed":
        return {
          label: "Completed",
          classes: "bg-sky-500/10 text-sky-400 border-sky-500/30",
        };
    }
  };

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Digital Portfolio</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Projects &amp; System Concepts
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
              Tangible explorations at the nexus of Islamic community needs, education, and modern software.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  selectedCategory === cat
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-900/30"
                    : "bg-white dark:bg-obsidian-850/80 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-obsidian-750 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-obsidian-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const badge = getStatusBadge(project.status);
            return (
              <div
                key={project.id}
                className="group relative rounded-3xl p-7 border border-slate-200 dark:border-obsidian-750/80 bg-white dark:bg-[#0f151d] shadow-sm hover:border-emerald-500/40 hover:bg-slate-50/60 dark:hover:bg-[#121922] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar: Category & Status */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {project.category}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold border ${badge.classes}`}
                    >
                      {badge.label}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-amber-600 dark:text-amber-400 font-medium mt-0.5">
                    {project.subtitle}
                  </p>

                  {/* Summary */}
                  <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Tech Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-[11px] font-mono rounded bg-slate-100 dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-700/60 text-slate-700 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="mt-8 pt-4 border-t border-slate-100 dark:border-obsidian-800 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">
                    {project.isPlaceholderUrl ? "Concept Phase" : "Functional Prototype"}
                  </span>
                  <button
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 group-hover:translate-x-0.5 transition-all"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal for In-depth view */}
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      </div>
    </section>
  );
};
