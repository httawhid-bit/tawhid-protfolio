"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { withBasePath } from "@/lib/utils";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

// Tabs
import { OverviewTab } from "@/components/admin/tabs/OverviewTab";
import { ProfileTab } from "@/components/admin/tabs/ProfileTab";
import { EducationTab } from "@/components/admin/tabs/EducationTab";
import { ExperienceTab } from "@/components/admin/tabs/ExperienceTab";
import { ProjectsTab } from "@/components/admin/tabs/ProjectsTab";
import { CreativeTab } from "@/components/admin/tabs/CreativeTab";
import { ArticlesTab } from "@/components/admin/tabs/ArticlesTab";
import { TechStackTab } from "@/components/admin/tabs/TechStackTab";
import { ResearchTab } from "@/components/admin/tabs/ResearchTab";
import { LearningTab } from "@/components/admin/tabs/LearningTab";
import { ValuesTab } from "@/components/admin/tabs/ValuesTab";
import { ContactTab } from "@/components/admin/tabs/ContactTab";
import { InboxTab } from "@/components/admin/tabs/InboxTab";
import { ExportTab } from "@/components/admin/tabs/ExportTab";

import {
  Lock,
  Unlock,
  KeyRound,
  ArrowRight,
  ShieldAlert,
  Menu,
  X,
  Eye,
  EyeOff,
  Home,
} from "lucide-react";

const PIN_STORAGE_KEY = "tawhid_admin_auth_token";
const CUSTOM_PIN_KEY = "tawhid_admin_custom_pin";
const DEFAULT_PIN = "2026";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPin, setShowPin] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const token = localStorage.getItem(PIN_STORAGE_KEY) || sessionStorage.getItem(PIN_STORAGE_KEY);
    if (token === "authorized") {
      setIsAuthenticated(true);
    }
  }, []);

  const getEffectivePin = () => {
    if (typeof window === "undefined") return DEFAULT_PIN;
    return localStorage.getItem(CUSTOM_PIN_KEY) || DEFAULT_PIN;
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const correctPin = getEffectivePin();

    if (pinInput === correctPin) {
      setIsAuthenticated(true);
      setErrorMsg("");
      if (rememberMe) {
        localStorage.setItem(PIN_STORAGE_KEY, "authorized");
      } else {
        sessionStorage.setItem(PIN_STORAGE_KEY, "authorized");
      }
    } else {
      setErrorMsg("Incorrect Security PIN. Please try again.");
      setPinInput("");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(PIN_STORAGE_KEY);
    sessionStorage.removeItem(PIN_STORAGE_KEY);
    setIsAuthenticated(false);
    setPinInput("");
  };

  if (!isClient) {
    return (
      <div className="min-h-screen bg-slate-100 dark:bg-[#070a0e] flex items-center justify-center p-4">
        <div className="animate-pulse flex items-center gap-2 text-slate-500 text-sm">
          <Lock className="w-5 h-5 text-emerald-500" />
          <span>Loading Admin Console...</span>
        </div>
      </div>
    );
  }

  // PIN Gate Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 via-slate-100 to-slate-200 dark:from-[#05070a] dark:via-[#090d13] dark:to-[#040608] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white/90 dark:bg-[#0d131a]/95 backdrop-blur-xl border border-slate-200/80 dark:border-obsidian-750/80 rounded-3xl p-8 shadow-2xl space-y-6">
          {/* Brand Header */}
          <div className="text-center space-y-3">
            <div className="mx-auto w-16 h-16 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-2 shadow-inner flex items-center justify-center">
              <Image
                src={withBasePath("/images/calligraphy-logo.png")}
                alt="Tawhid Calligraphy Logo"
                width={48}
                height={48}
                className="w-full h-full object-contain filter drop-shadow-[0_2px_8px_rgba(245,158,11,0.3)]"
              />
            </div>

            <div>
              <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Tawhid Admin Console
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Enter your secret PIN to access the full site management portal.
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                Admin Security PIN
              </label>
              <div className="relative">
                <input
                  type={showPin ? "text" : "password"}
                  maxLength={10}
                  autoFocus
                  placeholder="Enter PIN (Default: 2026)"
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value);
                    setErrorMsg("");
                  }}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-[#06090d] text-slate-900 dark:text-white text-center text-lg tracking-widest font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
                >
                  {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {errorMsg && (
                <div className="flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400 mt-2">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-slate-600 dark:text-slate-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-3.5 w-3.5"
                />
                <span>Remember on this browser</span>
              </label>

              <span className="text-[11px] text-slate-400">Default: 2026</span>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-2 transition-all"
            >
              <Unlock className="w-4 h-4" />
              <span>Unlock Admin Dashboard</span>
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 dark:border-obsidian-800 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-emerald-600 transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Return to Public Website</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Render Active Tab Component
  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewTab onNavigate={setActiveTab} />;
      case "profile":
        return <ProfileTab />;
      case "education":
        return <EducationTab />;
      case "experience":
        return <ExperienceTab />;
      case "projects":
        return <ProjectsTab />;
      case "creative":
        return <CreativeTab />;
      case "articles":
        return <ArticlesTab />;
      case "stack":
        return <TechStackTab />;
      case "research":
        return <ResearchTab />;
      case "learning":
        return <LearningTab />;
      case "values":
        return <ValuesTab />;
      case "contact":
        return <ContactTab />;
      case "inbox":
        return <InboxTab />;
      case "export":
        return <ExportTab />;
      default:
        return <OverviewTab onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#070a0e] flex flex-col font-sans transition-colors">
      {/* Top Header */}
      <AdminHeader
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onLogout={handleLogout}
      />

      {/* Mobile Toggle Bar */}
      <div className="lg:hidden bg-white dark:bg-[#090d13] border-b border-slate-200 dark:border-obsidian-750 px-4 py-2.5 flex items-center justify-between">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          <span>Dashboard Menu</span>
        </button>
        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 capitalize">
          {activeTab}
        </span>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Sidebar */}
        <div
          className={`${
            mobileMenuOpen ? "block" : "hidden"
          } lg:block lg:sticky lg:top-[61px] lg:h-[calc(100vh-61px)] shrink-0 z-30`}
        >
          <AdminSidebar
            activeTab={activeTab}
            onSelectTab={(tab) => {
              setActiveTab(tab);
              setMobileMenuOpen(false);
            }}
          />
        </div>

        {/* Dynamic Tab Body */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          {renderTabContent()}
        </main>
      </div>
    </div>
  );
}
