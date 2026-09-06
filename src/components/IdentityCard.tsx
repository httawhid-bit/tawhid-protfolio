"use client";

import React from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { GraduationCap, MapPin, Award, BookOpen, Clock, ShieldCheck, Mail, Phone } from "lucide-react";

export const IdentityCard: React.FC<{ className?: string }> = ({ className = "" }) => {
  const { profile } = usePortfolioData();
  const { name, education, location, titles, contact } = profile;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl p-6 border transition-all duration-300
        bg-white border-slate-200 shadow-md hover:border-emerald-500/40
        dark:bg-[#0f151d] dark:border-obsidian-750/80 dark:shadow-xl dark:shadow-black/20 ${className}`}
    >
      {/* Top Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400" />

      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Hafiz • Dawrah • IIUC
            </span>
          </div>
          <h3 className="mt-1 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            {name.en}
          </h3>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-emerald-400/80">
            <span className="font-serif">{name.bn}</span>
            <span className="text-slate-400">•</span>
            <span className="font-serif font-arabic text-sm">{name.ar}</span>
          </div>
        </div>

        {/* Batch & CGPA Stamp */}
        <div className="text-right flex flex-col items-end">
          <span className="inline-block px-2.5 py-1 text-[11px] font-mono font-semibold rounded-md border border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400">
            {education.batch}
          </span>
          <span className="inline-block mt-1 text-[11px] font-mono font-bold text-emerald-600 dark:text-emerald-400">
            CGPA {education.cgpa}
          </span>
        </div>
      </div>

      <div className="mt-5 space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
        {/* Core Credentials Badges */}
        <div className="flex flex-wrap gap-1.5 py-1">
          <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-[10px] font-medium">
            Hafiz al-Qur'an (1st Div)
          </span>
          <span className="px-2 py-0.5 rounded bg-teal-500/10 border border-teal-500/30 text-teal-700 dark:text-teal-400 text-[10px] font-medium">
            Dawrah-e-Hadith (Hathazari)
          </span>
        </div>

        {/* Department & Uni */}
        <div className="flex items-start gap-2.5">
          <BookOpen className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" />
          <div>
            <p className="font-semibold text-slate-900 dark:text-slate-100">
              {education.department}
            </p>
            <p className="text-slate-500 dark:text-slate-400 text-[11px]">
              {education.institution}
            </p>
          </div>
        </div>

        {/* Academic Status */}
        <div className="flex items-center gap-2.5">
          <Clock className="w-4 h-4 text-teal-400 shrink-0" />
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-slate-800 dark:text-slate-200">
              {education.semester}
            </span>
            <span className="text-slate-400">•</span>
            <span className="font-medium text-slate-800 dark:text-slate-200">
              {education.section}
            </span>
            <span className="text-slate-400">•</span>
            <span className="font-medium text-amber-700 dark:text-amber-400">
              CR — B Section
            </span>
          </div>
        </div>

        {/* Contact info snippets */}
        <div className="flex items-center gap-2.5 text-[11px]">
          <Mail className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
          <span className="font-mono text-slate-700 dark:text-slate-300">
            {contact.email}
          </span>
        </div>

        <div className="flex items-center gap-2.5 text-[11px]">
          <Phone className="w-3.5 h-3.5 text-teal-500 shrink-0" />
          <span className="font-mono text-slate-700 dark:text-slate-300">
            {contact.phone}
          </span>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2.5 text-[11px]">
          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="text-slate-500 dark:text-slate-400 truncate">
            {location.display}
          </span>
        </div>
      </div>

      {/* Footer Tagline */}
      <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-obsidian-700/60 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
        <span>Student ID: {education.studentIdPrefix}***</span>
        <span className="text-emerald-600 dark:text-emerald-400 font-medium">IIUC Verified</span>
      </div>
    </div>
  );
};
