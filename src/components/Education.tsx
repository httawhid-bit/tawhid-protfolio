"use client";

import React from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import {
  GraduationCap,
  Landmark,
  Calendar,
  Layers,
  MapPin,
  CheckCircle2,
  Briefcase,
  Languages,
  UserCheck,
  FileText,
  Award,
  Download,
} from "lucide-react";

import { withBasePath } from "@/lib/utils";

export const Education: React.FC = () => {
  const { profile } = usePortfolioData();
  const { education, qualifications, experiences, languages, reference, achievements, assets } = profile;

  const syllabusThemes = [
    "Ulum al-Qur'an (Sciences of the Qur'an & Exegesis)",
    "Hadith Sciences, Methodology & Isnad Analysis",
    "Advanced Arabic Syntax (نحو) & Morphology (صرف)",
    "Usul al-Fiqh (Islamic Jurisprudential Principles)",
    "Islamic History, Civilizations & Logic (Mantiq)",
    "Educational Technology & Academic Research",
  ];

  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Academic &amp; Professional Profile</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Academic Qualifications &amp; Career
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
              A dual heritage of traditional madrasah scholarship and modern university education, certified with high academic excellence.
            </p>
          </div>

          {/* Download CV Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={withBasePath(assets.cvPdf)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md shadow-emerald-900/20 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Academic CV (PDF)</span>
            </a>
            <a
              href={withBasePath(assets.cvDocx)}
              download
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-obsidian-850 hover:bg-slate-50 dark:hover:bg-obsidian-800 text-slate-700 dark:text-slate-300 transition-all"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>CV (.DOCX)</span>
            </a>
          </div>
        </div>

        {/* Featured Current University Card */}
        <div className="mt-12 rounded-3xl p-8 sm:p-10 border border-slate-200 dark:border-obsidian-750/80 bg-white dark:bg-[#0f151d] shadow-md dark:shadow-xl relative overflow-hidden">
          <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
            {/* Institution & Degree Main Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-md text-xs font-mono font-bold bg-amber-500/10 text-amber-600 dark:text-amber-500 border border-amber-500/20">
                  Batch: {education.batch}
                </span>
                <span className="px-3 py-1 rounded-md text-xs font-mono font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                  CGPA: {education.cgpa}
                </span>
                <span className="px-3 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-obsidian-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-obsidian-700">
                  {education.semester} • {education.section}
                </span>
                <span className="px-3 py-1 rounded-md text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                  CR — B Section
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                  {education.degree}
                </h3>
                <p className="text-lg text-emerald-700 dark:text-emerald-400 font-medium mt-1">
                  Department of {education.department}
                </p>
                <div className="flex items-center gap-2 mt-2 text-sm text-slate-600 dark:text-slate-400">
                  <Landmark className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{education.institution}</span>
                </div>
                <div className="flex items-center gap-2 mt-1 text-xs text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{education.campusLocation}</span>
                </div>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Combining classical textual hermeneutics, Tafsir, Hadith analysis, and Usul al-Fiqh with modern academic research, university writing standards, and technology integration. Maintaining a 3.858 CGPA.
              </p>
            </div>

            {/* Academic Pillars / Curriculum Focus */}
            <div className="lg:col-span-5 p-6 rounded-2xl border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900/90 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-400 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                Curriculum &amp; Analytical Pillars
              </h4>
              <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                {syllabusThemes.map((theme) => (
                  <li key={theme} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-500 shrink-0 mt-0.5" />
                    <span>{theme}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-slate-200 dark:border-obsidian-800 text-[11px] text-slate-500">
                Student ID: {education.studentIdPrefix}*** • Enrolled Status
              </div>
            </div>
          </div>
        </div>

        {/* Complete Qualifications Timeline / Grid */}
        <div className="mt-14">
          <div className="flex items-center gap-3 mb-6">
            <GraduationCap className="w-5 h-5 text-emerald-500" />
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Full Educational Background (From Official CV)
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {qualifications.map((q, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-3xl border transition-all flex flex-col justify-between ${
                  q.highlight
                    ? "border-emerald-500/40 bg-white dark:bg-[#0f151d] shadow-sm hover:border-emerald-500"
                    : "border-slate-200 dark:border-obsidian-750/80 bg-white dark:bg-[#0f151d] hover:border-emerald-500/30"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-obsidian-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-obsidian-700">
                      {q.year}
                    </span>
                    <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      {q.result}
                    </span>
                  </div>

                  <h4 className="mt-3.5 text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {q.degree}
                  </h4>

                  <p className="mt-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    {q.institution}
                  </p>

                  {q.location && (
                    <p className="mt-0.5 text-[11px] text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      <span>{q.location}</span>
                    </p>
                  )}

                  {q.notes && (
                    <p className="mt-3 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {q.notes}
                    </p>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-obsidian-800 text-[11px] text-slate-500 font-mono">
                  Verified Academic Record #{idx + 1}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Teaching & Administrative Experience */}
        <div className="mt-16">
          <div className="flex items-center gap-3 mb-6">
            <Briefcase className="w-5 h-5 text-teal-500" />
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Teaching &amp; Academic Administration Experience
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="p-7 rounded-3xl border border-slate-200 dark:border-obsidian-750/80 bg-white dark:bg-[#0f151d] shadow-sm hover:border-emerald-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-slate-100 dark:bg-obsidian-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-obsidian-700">
                      {exp.period}
                    </span>
                    {exp.isCurrent && (
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                        Current Role
                      </span>
                    )}
                  </div>

                  <h4 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                    {exp.role}
                  </h4>
                  <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium mt-0.5">
                    {exp.institution} • {exp.location}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Languages & Reference Split */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Languages */}
          <div className="lg:col-span-7 p-7 sm:p-8 rounded-3xl border border-slate-200 dark:border-obsidian-750/80 bg-white dark:bg-[#0f151d] shadow-sm">
            <div className="flex items-center gap-2.5 mb-5">
              <Languages className="w-5 h-5 text-emerald-500" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Language Proficiency
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {languages.map((lang) => (
                <div
                  key={lang.language}
                  className="p-4 rounded-2xl border border-slate-100 dark:border-obsidian-700/60 bg-slate-50/60 dark:bg-obsidian-850/60"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-900 dark:text-white">
                      {lang.language}
                    </span>
                    <span className="text-[10px] font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                      {lang.level}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {lang.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Reference */}
          <div className="lg:col-span-5 p-7 sm:p-8 rounded-3xl border border-slate-200 dark:border-obsidian-750/80 bg-white dark:bg-[#0f151d] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <UserCheck className="w-5 h-5 text-amber-500" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Academic Reference
                </h3>
              </div>

              <div className="p-5 rounded-2xl border border-amber-500/20 bg-amber-500/5 dark:bg-amber-500/5 space-y-2">
                <h4 className="font-bold text-base text-slate-900 dark:text-white">
                  {reference.name}
                </h4>
                <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                  {reference.designation}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {reference.department}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {reference.institution}
                </p>

                <div className="pt-3 border-t border-amber-500/20 text-xs space-y-1 font-mono text-slate-700 dark:text-slate-300">
                  <p>Email: {reference.email}</p>
                  <p>Uni: {reference.universityEmail}</p>
                  <p>Phone: {reference.phone}</p>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-obsidian-800 text-[11px] text-slate-500">
              Reference confirmed in official academic CV
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
