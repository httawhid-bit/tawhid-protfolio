"use client";

import React from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import {
  FolderKanban,
  BookOpen,
  GraduationCap,
  Briefcase,
  Compass,
  Sparkles,
  Inbox,
  ExternalLink,
  PlusCircle,
  FileText,
  UserCheck,
  CheckCircle2,
  Clock,
  ArrowUpRight,
} from "lucide-react";

interface OverviewTabProps {
  onNavigate: (tab: string) => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({ onNavigate }) => {
  const { profile, projects, articles, inbox, research, learning, hasCustomEdits } = usePortfolioData();

  const unreadMessages = inbox.filter((m) => !m.read);

  const stats = [
    {
      title: "Featured Projects",
      value: projects.length,
      subtitle: `${projects.filter((p) => p.status === "Building").length} currently building`,
      icon: FolderKanban,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10 border-emerald-500/20",
      tab: "projects",
    },
    {
      title: "Articles & Notes",
      value: articles.length,
      subtitle: "Qur'anic reflections & essays",
      icon: BookOpen,
      color: "text-amber-500",
      bg: "bg-amber-500/10 border-amber-500/20",
      tab: "articles",
    },
    {
      title: "Academic Standing",
      value: profile.education.cgpa,
      subtitle: `${profile.education.shortInstitution} • ${profile.education.batch}`,
      icon: GraduationCap,
      color: "text-teal-500",
      bg: "bg-teal-500/10 border-teal-500/20",
      tab: "education",
    },
    {
      title: "Teaching Experience",
      value: profile.experiences.length,
      subtitle: "Madrasah & Academy roles",
      icon: Briefcase,
      color: "text-blue-500",
      bg: "bg-blue-500/10 border-blue-500/20",
      tab: "experience",
    },
    {
      title: "Research Inquiries",
      value: research.length,
      subtitle: "Active exploratory questions",
      icon: Compass,
      color: "text-purple-500",
      bg: "bg-purple-500/10 border-purple-500/20",
      tab: "research",
    },
    {
      title: "Messages Inbox",
      value: inbox.length,
      subtitle: `${unreadMessages.length} unread notes`,
      icon: Inbox,
      color: unreadMessages.length > 0 ? "text-amber-500" : "text-slate-400",
      bg: unreadMessages.length > 0 ? "bg-amber-500/10 border-amber-500/30" : "bg-slate-100 dark:bg-obsidian-850 border-slate-200 dark:border-obsidian-750",
      tab: "inbox",
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Banner */}
      <div className="p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-obsidian-750 bg-gradient-to-r from-emerald-500/5 via-teal-500/5 to-amber-500/5 dark:bg-[#0f151d] relative overflow-hidden">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Assalamu Alaikum, {profile.name.en}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Portfolio Administration Hub
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Manage your personal profile, credentials, projects, articles, and review inquiries directly from this dashboard. Changes save in real-time to your browser storage and can be exported for GitHub deployment.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            onClick={() => onNavigate("profile")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-all"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>Edit Profile Info</span>
          </button>
          <button
            onClick={() => onNavigate("projects")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-obsidian-850 hover:bg-slate-50 dark:hover:bg-obsidian-800 text-slate-700 dark:text-slate-300 transition-all"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Add / Manage Projects</span>
          </button>
          <button
            onClick={() => onNavigate("articles")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-obsidian-850 hover:bg-slate-50 dark:hover:bg-obsidian-800 text-slate-700 dark:text-slate-300 transition-all"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Write New Note</span>
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4">
          Key Statistics &amp; Content Modules
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                onClick={() => onNavigate(item.tab)}
                className="p-5 rounded-2xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-[#0f151d] shadow-sm hover:border-emerald-500/40 cursor-pointer transition-all flex items-start justify-between group"
              >
                <div>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {item.title}
                  </span>
                  <p className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
                    {item.value}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">{item.subtitle}</p>
                </div>
                <div className={`p-2.5 rounded-xl border ${item.bg} group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-5 h-5 ${item.color}`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Two Column Layout: Recent Messages & Quick Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Messages Inbox Preview */}
        <div className="lg:col-span-7 p-6 rounded-3xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-[#0f151d] shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Inbox className="w-4 h-4 text-emerald-500" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Recent Contact Messages ({inbox.length})
              </h3>
            </div>
            <button
              onClick={() => onNavigate("inbox")}
              className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline font-medium"
            >
              View All &rarr;
            </button>
          </div>

          {inbox.length === 0 ? (
            <div className="p-8 text-center border border-dashed border-slate-200 dark:border-obsidian-800 rounded-2xl text-xs text-slate-400">
              No messages received yet. Submit a test message on the website to see it appear here!
            </div>
          ) : (
            <div className="space-y-3">
              {inbox.slice(0, 3).map((msg) => (
                <div
                  key={msg.id}
                  onClick={() => onNavigate("inbox")}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    !msg.read
                      ? "border-amber-500/30 bg-amber-500/5 dark:bg-amber-500/5"
                      : "border-slate-100 dark:border-obsidian-800 bg-slate-50/50 dark:bg-obsidian-900/50"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900 dark:text-white">{msg.name}</span>
                    <span className="text-[11px] text-slate-400 font-mono">
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400 mt-0.5">
                    {msg.subject}
                  </p>
                  <p className="text-xs text-slate-500 line-clamp-1 mt-1">{msg.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Academic & Active Status Card */}
        <div className="lg:col-span-5 p-6 rounded-3xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-[#0f151d] shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-teal-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Academic &amp; Student Record
            </h3>
          </div>

          <div className="p-4 rounded-2xl border border-slate-100 dark:border-obsidian-800 bg-slate-50 dark:bg-obsidian-900 space-y-2 text-xs">
            <div className="flex justify-between py-1 border-b border-slate-200/50 dark:border-obsidian-800">
              <span className="text-slate-400">Current Standing:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {profile.education.degree}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/50 dark:border-obsidian-800">
              <span className="text-slate-400">CGPA:</span>
              <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                {profile.education.cgpa}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/50 dark:border-obsidian-800">
              <span className="text-slate-400">Semester &amp; Section:</span>
              <span className="font-medium text-slate-800 dark:text-slate-200">
                {profile.education.semester} • {profile.education.section}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/50 dark:border-obsidian-800">
              <span className="text-slate-400">Department Batch:</span>
              <span className="font-mono font-semibold text-amber-600 dark:text-amber-400">
                {profile.education.batch}
              </span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-400">Role:</span>
              <span className="font-medium text-emerald-600 dark:text-emerald-400">
                {profile.education.role}
              </span>
            </div>
          </div>

          <button
            onClick={() => onNavigate("profile")}
            className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-obsidian-850 hover:bg-slate-50 dark:hover:bg-obsidian-800 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-all flex items-center justify-center gap-1.5"
          >
            <span>Modify Academic Credentials</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
