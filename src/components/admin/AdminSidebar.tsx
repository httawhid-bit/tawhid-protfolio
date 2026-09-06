"use client";

import React from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import {
  LayoutDashboard,
  UserCheck,
  GraduationCap,
  Briefcase,
  FolderKanban,
  Palette,
  BookOpen,
  Wrench,
  Compass,
  Sparkles,
  Scale,
  Mail,
  Inbox,
  FolderSync,
} from "lucide-react";

interface AdminSidebarProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  count?: number;
}

interface NavGroup {
  group: string;
  items: NavItem[];
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ activeTab, onSelectTab }) => {
  const { inbox, projects, articles, profile } = usePortfolioData();

  const unreadCount = inbox.filter((m) => !m.read).length;

  const navGroups: NavGroup[] = [
    {
      group: "Core Dashboard",
      items: [
        { id: "overview", label: "Overview & Stats", icon: LayoutDashboard },
        { id: "inbox", label: "Messages Inbox", icon: Inbox, badge: unreadCount ? `${unreadCount}` : undefined },
      ],
    },
    {
      group: "Identity & Education",
      items: [
        { id: "profile", label: "Profile & Identity", icon: UserCheck },
        { id: "education", label: "Qualifications & Degrees", icon: GraduationCap, count: profile.qualifications.length },
        { id: "experience", label: "Teaching & Career", icon: Briefcase, count: profile.experiences.length },
      ],
    },
    {
      group: "Creations & Output",
      items: [
        { id: "projects", label: "Projects Showcase", icon: FolderKanban, count: projects.length },
        { id: "creative", label: "Creative Work", icon: Palette },
        { id: "articles", label: "Thoughts & Notes", icon: BookOpen, count: articles.length },
        { id: "stack", label: "Tools I Build With", icon: Wrench },
      ],
    },
    {
      group: "Intellect & Values",
      items: [
        { id: "research", label: "Research Questions", icon: Compass },
        { id: "learning", label: "Currently Learning", icon: Sparkles },
        { id: "values", label: "Core Ethical Values", icon: Scale },
        { id: "contact", label: "Contact & Reference", icon: Mail },
      ],
    },
    {
      group: "Sync & Export",
      items: [
        { id: "export", label: "Export for GitHub", icon: FolderSync },
      ],
    },
  ];

  return (
    <aside className="w-full lg:w-64 bg-slate-50/70 dark:bg-[#090d13] border-r border-slate-200 dark:border-obsidian-750 p-4 shrink-0 flex flex-col justify-between overflow-y-auto">
      <div className="space-y-6">
        {navGroups.map((group) => (
          <div key={group.group}>
            <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
              {group.group}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectTab(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? "bg-emerald-600 text-white shadow-sm shadow-emerald-900/30"
                        : "text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-obsidian-850 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-400"}`} />
                      <span>{item.label}</span>
                    </div>

                    {item.badge ? (
                      <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-slate-950 animate-pulse">
                        {item.badge}
                      </span>
                    ) : item.count !== undefined ? (
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${
                          isActive ? "bg-emerald-700 text-emerald-100" : "text-slate-400 bg-slate-200/50 dark:bg-obsidian-800"
                        }`}
                      >
                        {item.count}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-4 border-t border-slate-200 dark:border-obsidian-800 text-[11px] text-slate-400 px-3">
        <p className="font-semibold text-slate-600 dark:text-slate-300">Mohammad Tawhid</p>
        <p className="text-[10px] text-slate-500">IIUC QSIS • Portfolio v2.0</p>
      </div>
    </aside>
  );
};
