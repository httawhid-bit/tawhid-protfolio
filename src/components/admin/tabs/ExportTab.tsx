"use client";

import React, { useState } from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import {
  Download,
  Upload,
  RotateCcw,
  Code2,
  Copy,
  Check,
  CheckCircle2,
  AlertTriangle,
  FolderSync,
} from "lucide-react";

export const ExportTab: React.FC = () => {
  const {
    profile,
    projects,
    articles,
    creative,
    stack,
    interests,
    research,
    learning,
    values,
    exportJSON,
    importJSON,
    resetToDefaults,
    hasCustomEdits,
  } = usePortfolioData();

  const [importText, setImportText] = useState("");
  const [importStatus, setImportStatus] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [selectedFileCode, setSelectedFileCode] = useState<string>("profile");

  const handleDownloadJSON = () => {
    const json = exportJSON();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tawhid-portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!importText.trim()) return;
    const res = importJSON(importText);
    if (res.success) {
      setImportStatus({ type: "success", msg: "Data imported successfully!" });
      setImportText("");
      setTimeout(() => setImportStatus(null), 3500);
    } else {
      setImportStatus({ type: "error", msg: res.error || "Failed to import JSON." });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      if (text) {
        setImportText(text);
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (
      window.confirm(
        "Are you sure you want to revert all changes back to original file defaults? This will erase browser overrides."
      )
    ) {
      resetToDefaults();
      alert("All settings and entries reset to defaults!");
    }
  };

  // Generate code for committing to repo
  const getGeneratedCode = () => {
    switch (selectedFileCode) {
      case "profile":
        return `import { ProfileData } from "@/data/profile";\n\nexport const profileData: ProfileData = ${JSON.stringify(
          profile,
          null,
          2
        )};`;
      case "projects":
        return `import { ProjectItem } from "@/data/projects";\n\nexport const projectsData: ProjectItem[] = ${JSON.stringify(
          projects,
          null,
          2
        )};`;
      case "articles":
        return `import { ArticleNote } from "@/data/articles";\n\nexport const articlesData: ArticleNote[] = ${JSON.stringify(
          articles,
          null,
          2
        )};`;
      case "creative":
        return `import { CreativeItem } from "@/data/creative";\n\nexport const creativeWorksData: CreativeItem[] = ${JSON.stringify(
          creative,
          null,
          2
        )};`;
      case "stack":
        return `import { ToolItem } from "@/data/stack";\n\nexport const toolsData: ToolItem[] = ${JSON.stringify(
          stack,
          null,
          2
        )};`;
      case "values":
        return `import { ValueCard } from "@/data/values";\n\nexport const valuesData: ValueCard[] = ${JSON.stringify(
          values,
          null,
          2
        )};`;
      default:
        return "";
    }
  };

  const handleCopyCode = () => {
    const code = getGeneratedCode();
    navigator.clipboard.writeText(code);
    setCopiedCode(selectedFileCode);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <FolderSync className="w-5 h-5 text-emerald-500" />
          <span>Data Persistence &amp; GitHub Sync</span>
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Export full JSON backups, import configurations, or generate updated TypeScript source code for permanent git commits.
        </p>
      </div>

      {hasCustomEdits && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-amber-700 dark:text-amber-300">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>
              You have live local overrides stored in your browser. Download a backup below or generate TypeScript code to commit to your GitHub repository.
            </span>
          </div>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-lg bg-amber-500/20 text-amber-700 dark:text-amber-300 hover:bg-amber-500/30 shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>
        </div>
      )}

      {/* JSON Backup & Restore Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Export Card */}
        <div className="p-5 rounded-2xl bg-white dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-750 shadow-sm space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <Download className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Export Full Backup</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Download all data as a .json file</p>
            </div>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Exports your entire profile, academic records, experience, projects, writings, tools, and principles in a single bundle.
          </p>
          <button
            onClick={handleDownloadJSON}
            className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-sm transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Backup (.json)</span>
          </button>
        </div>

        {/* Import Card */}
        <div className="p-5 rounded-2xl bg-white dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-750 shadow-sm space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400">
              <Upload className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Import Backup</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Restore or sync across devices</p>
            </div>
          </div>

          <label className="block w-full text-center py-2 px-4 rounded-xl border border-dashed border-slate-300 dark:border-obsidian-700 hover:border-emerald-500 cursor-pointer text-xs text-slate-600 dark:text-slate-400 transition-colors">
            <span>Choose JSON File</span>
            <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
          </label>

          <form onSubmit={handleImportSubmit} className="space-y-2">
            <textarea
              rows={2}
              placeholder="Or paste JSON payload here..."
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              className="w-full px-3 py-1.5 text-[11px] rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
            />
            {importStatus && (
              <p
                className={`text-xs ${
                  importStatus.type === "success" ? "text-emerald-500" : "text-red-500"
                }`}
              >
                {importStatus.msg}
              </p>
            )}
            <button
              type="submit"
              disabled={!importText.trim()}
              className="w-full py-1.5 px-3 rounded-lg bg-teal-600 disabled:opacity-50 hover:bg-teal-500 text-white text-xs font-semibold transition-all"
            >
              Apply JSON Import
            </button>
          </form>
        </div>
      </div>

      {/* TypeScript Source Generator */}
      <div className="p-5 rounded-2xl bg-white dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-750 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <Code2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Generate TypeScript Code for Git</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Permanent static baking for GitHub Pages repository
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedFileCode}
              onChange={(e) => setSelectedFileCode(e.target.value)}
              className="px-2.5 py-1 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white"
            >
              <option value="profile">src/data/profile.ts</option>
              <option value="projects">src/data/projects.ts</option>
              <option value="articles">src/data/articles.ts</option>
              <option value="creative">src/data/creative.ts</option>
              <option value="stack">src/data/stack.ts</option>
              <option value="values">src/data/values.ts</option>
            </select>

            <button
              onClick={handleCopyCode}
              className="flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              {copiedCode === selectedFileCode ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="relative">
          <pre className="p-4 rounded-xl bg-slate-900 text-slate-200 text-[11px] font-mono overflow-x-auto max-h-72 border border-slate-800">
            <code>{getGeneratedCode()}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
