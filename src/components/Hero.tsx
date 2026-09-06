"use client";

import React, { useState } from "react";
import Image from "next/image";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { IdentityCard } from "./IdentityCard";
import { IslamicPattern } from "./IslamicPattern";
import { withBasePath } from "@/lib/utils";
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  FileText,
  Github,
  Linkedin,
  Facebook,
  Youtube,
  BookOpen,
  Award,
} from "lucide-react";

export const Hero: React.FC = () => {
  const { profile } = usePortfolioData();
  const { name, titles, bio, assets, contact } = profile;
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-20 overflow-hidden"
    >
      {/* Subtle Background Ambience */}
      <IslamicPattern variant="medallion" opacity="opacity-[0.035] dark:opacity-[0.05]" />
      <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-emerald-500/10 via-teal-500/5 to-amber-500/5 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Greeting, Bio, CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Hafiz al-Qur'an • Dawrah Graduate (Hathazari) • IIUC</span>
            </div>

            {/* Headline */}
            <div>
              <p className="text-sm font-medium tracking-wide text-emerald-600 dark:text-emerald-400 uppercase">
                {bio.headline}
              </p>
              <h1 className="mt-2 text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                {name.en}
                <span className="block mt-1 font-serif font-normal text-2xl sm:text-3xl text-slate-500 dark:text-slate-400">
                  {name.bn} <span className="font-arabic text-xl sm:text-2xl text-amber-600 dark:text-amber-400/90 ml-2">({name.ar})</span>
                </span>
              </h1>
              <p className="mt-3 text-base sm:text-lg font-medium text-amber-700 dark:text-amber-400/90 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{titles.subheadline}</span>
              </p>
            </div>

            {/* Main Description */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed text-balance">
              {bio.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/30 hover:shadow-emerald-900/50 transition-all active:scale-[0.98]"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={withBasePath(assets.cvPdf)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 transition-all active:scale-[0.98]"
              >
                <FileText className="w-4 h-4" />
                <span>Download CV (PDF)</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-obsidian-850/60 hover:bg-slate-50 dark:hover:bg-obsidian-800 text-slate-800 dark:text-slate-200 hover:border-emerald-500/40 shadow-sm transition-all active:scale-[0.98]"
              >
                <span>Let's Connect</span>
              </a>

              <a
                href="#qualifications"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors ml-1"
              >
                <span>Academic Record</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>

            {/* Social Links Row */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href={contact.socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-obsidian-850/60 text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-white hover:border-emerald-500/40 transition-colors"
                aria-label="GitHub Profile"
                title="GitHub: httawhid-bit"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={contact.socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-obsidian-850/60 text-slate-600 dark:text-slate-400 hover:text-sky-500 hover:border-sky-500/40 transition-colors"
                aria-label="LinkedIn Profile"
                title="LinkedIn: tawhid-mt"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={contact.socials.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-obsidian-850/60 text-slate-600 dark:text-slate-400 hover:text-blue-500 hover:border-blue-500/40 transition-colors"
                aria-label="Facebook Profile"
                title="Facebook: hmtawhidahmed"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={contact.socials.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-obsidian-850/60 text-slate-600 dark:text-slate-400 hover:text-red-500 hover:border-red-500/40 transition-colors"
                aria-label="YouTube Channel"
                title="YouTube: @TawhidiaT"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={contact.socials.orcid.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 text-xs font-mono font-bold rounded-xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-obsidian-850/60 text-emerald-600 dark:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                title="ORCID ID: 0009-0004-8295-6037"
              >
                ORCID
              </a>
            </div>

            {/* Microquote bar */}
            <div className="pt-4 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-obsidian-750/50 w-full max-w-lg">
              <Award className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>National Qirat Competition Champion (2023) • IIUC CGPA 3.858</span>
            </div>
          </div>

          {/* Right Column: Visual Profile Area & Identity Card */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end w-full space-y-6">
            {/* Visual Profile Box */}
            <div className="relative w-full max-w-[360px] aspect-[4/4.8] rounded-3xl overflow-hidden border border-slate-200 dark:border-obsidian-750/80 bg-obsidian-900 shadow-2xl group">
              {/* Profile Image with graceful fallback */}
              {!imageError ? (
                <div className="relative w-full h-full">
                  <Image
                    src={withBasePath(assets.profileImage)}
                    alt={`${name.en} (${name.bn}) - Profile Photo`}
                    fill
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    priority
                    onError={() => setImageError(true)}
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/20 to-transparent" />
                </div>
              ) : (
                /* Abstract Identity Composition Fallback */
                <div className="relative w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-b from-[#0e1620] via-[#0a0f15] to-[#070a0e] text-center">
                  <IslamicPattern variant="medallion" opacity="opacity-15" />
                  <div className="relative z-10 w-24 h-24 rounded-2xl border-2 border-emerald-500/40 bg-emerald-950/30 flex items-center justify-center shadow-inner mb-4">
                    <span className="text-3xl font-bold tracking-widest text-emerald-400">
                      {assets.initials}
                    </span>
                  </div>
                  <h4 className="relative z-10 text-lg font-bold text-white">
                    {name.en}
                  </h4>
                  <p className="relative z-10 text-xs font-serif text-emerald-400 mt-0.5">
                    {name.bn}
                  </p>
                  <p className="relative z-10 text-xs text-slate-400 mt-2 max-w-[220px]">
                    Student of Knowledge • IIUC
                  </p>
                </div>
              )}

              {/* Bottom Floating Badge */}
              <div className="absolute bottom-4 inset-x-4 p-3 rounded-xl backdrop-blur-md bg-obsidian-900/85 border border-obsidian-750/70 text-xs flex items-center justify-between text-white">
                <div>
                  <p className="font-semibold">{name.en}</p>
                  <p className="text-[11px] text-slate-400">IIUC QSIS • HIKMAH-59</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  CGPA 3.858
                </span>
              </div>
            </div>

            {/* Attached Compact Identity Card */}
            <div className="w-full max-w-[360px]">
              <IdentityCard />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-14 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="p-2 rounded-full border border-slate-200 dark:border-obsidian-750/80 text-slate-400 hover:text-emerald-500 hover:border-emerald-500/40 transition-all animate-bounce"
          >
            <ArrowDown className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
