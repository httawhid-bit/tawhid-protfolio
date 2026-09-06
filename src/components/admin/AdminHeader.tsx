"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { ThemeToggle } from "@/components/ThemeToggle";
import { withBasePath } from "@/lib/utils";
import {
  ExternalLink,
  Save,
  RotateCcw,
  Download,
  Lock,
  CheckCircle2,
  AlertCircle,
  FolderSync,
} from "lucide-react";

interface AdminHeaderProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  onLogout: () => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  activeTab,
  onSelectTab,
  onLogout,
}) => {
  const { profile, hasCustomEdits, resetToDefaults, exportJSON } = usePortfolioData();

  const handleDownloadBackup = () => {
    const json = exportJSON();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tawhid-portfolio-backup-${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleConfirmReset = () => {
    if (window.confirm("Are you sure you want to reset all data to the default files? All custom edits in browser storage will be cleared.")) {
      resetToDefaults();
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#0b1017]/90 backdrop-blur-md border-b border-slate-200 dark:border-obsidian-750 px-4 sm:px-8 py-3.5 flex items-center justify-between transition-colors">
      {/* Brand & Admin Badge */}
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900 dark:text-white"
        >
          <div className="relative w-8 h-8 flex items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 p-1 shadow-sm">
            <Image
              src={withBasePath("/images/tawhid-calligraphy-logo-clean.png")}
              alt="Logo"
              width={32}
              height={32}
              className="w-full h-full object-contain"
            />
          </div>
          <span className="hidden sm:inline">
            Tawhid<span className="text-emerald-500">.</span>
          </span>
        </Link>

        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Admin Control Center</span>
        </span>

        {hasCustomEdits && (
          <span className="hidden md:inline-flex items-center gap-1 text-[11px] text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
            <AlertCircle className="w-3 h-3" />
            <span>Local edits active</span>
          </span>
        )}
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* View Live Site */}
        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-obsidian-850 hover:bg-slate-50 dark:hover:bg-obsidian-800 text-slate-700 dark:text-slate-300 shadow-sm transition-all"
        >
          <span>View Site</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>

        {/* Export / Sync Shortcut */}
        <button
          onClick={() => onSelectTab("export")}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-all"
          title="Export data for GitHub commit"
        >
          <FolderSync className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Export for GitHub</span>
        </button>

        {/* Quick Download Backup */}
        <button
          onClick={handleDownloadBackup}
          className="p-2 rounded-xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-obsidian-850 text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          title="Download JSON Backup"
        >
          <Download className="w-4 h-4" />
        </button>

        {/* Reset to Defaults */}
        {hasCustomEdits && (
          <button
            onClick={handleConfirmReset}
            className="p-2 rounded-xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-obsidian-850 text-slate-500 hover:text-red-500 transition-colors"
            title="Reset all edits to original files"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Logout */}
        <button
          onClick={onLogout}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-500 hover:text-red-500 hover:bg-red-500/10 transition-colors"
          title="Logout from Admin"
        >
          <Lock className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Lock</span>
        </button>
      </div>
    </header>
  );
};
