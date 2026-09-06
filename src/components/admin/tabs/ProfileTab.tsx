"use client";

import React, { useState } from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { UserCheck, Save, CheckCircle2, MapPin, GraduationCap, Sparkles } from "lucide-react";

export const ProfileTab: React.FC = () => {
  const { profile, updateProfile } = usePortfolioData();
  const [savedNotice, setSavedNotice] = useState(false);

  const [formData, setFormData] = useState({
    nameEn: profile.name.en,
    nameBn: profile.name.bn,
    nameAr: profile.name.ar,
    subheadline: profile.titles.subheadline,
    roleBadge: profile.titles.roleBadge,
    heroDescription: profile.bio.heroDescription,
    aboutIntro: profile.bio.aboutIntro,
    aboutExtended0: profile.bio.aboutExtended[0] || "",
    aboutExtended1: profile.bio.aboutExtended[1] || "",
    philosophyQuote: profile.bio.philosophy.quote,
    philosophyReflection: profile.bio.philosophy.reflection,
    institution: profile.education.institution,
    department: profile.education.department,
    degree: profile.education.degree,
    semester: profile.education.semester,
    section: profile.education.section,
    batch: profile.education.batch,
    cgpa: profile.education.cgpa,
    studentIdPrefix: profile.education.studentIdPrefix,
    currentAddress: profile.location.current,
    permanentAddress: profile.location.permanent,
    email: profile.contact.email,
    universityEmail: profile.contact.universityEmail,
    phone: profile.contact.phone,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    updateProfile({
      name: {
        en: formData.nameEn,
        bn: formData.nameBn,
        ar: formData.nameAr,
      },
      titles: {
        ...profile.titles,
        subheadline: formData.subheadline,
        roleBadge: formData.roleBadge,
      },
      bio: {
        ...profile.bio,
        heroDescription: formData.heroDescription,
        aboutIntro: formData.aboutIntro,
        aboutExtended: [formData.aboutExtended0, formData.aboutExtended1],
        philosophy: {
          quote: formData.philosophyQuote,
          reflection: formData.philosophyReflection,
        },
      },
      education: {
        ...profile.education,
        institution: formData.institution,
        department: formData.department,
        degree: formData.degree,
        semester: formData.semester,
        section: formData.section,
        batch: formData.batch,
        cgpa: formData.cgpa,
        studentIdPrefix: formData.studentIdPrefix,
      },
      location: {
        ...profile.location,
        current: formData.currentAddress,
        permanent: formData.permanentAddress,
      },
      contact: {
        ...profile.contact,
        email: formData.email,
        universityEmail: formData.universityEmail,
        phone: formData.phone,
      },
    });

    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-emerald-500" />
            <span>Profile &amp; Personal Identity</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Update your personal name, bilingual titles, academic standing, and bio statements.
          </p>
        </div>

        <button
          onClick={handleSubmit}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-all self-start sm:self-auto"
        >
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </div>

      {savedNotice && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2 animate-fade-in">
          <CheckCircle2 className="w-4 h-4" />
          <span>Profile updated successfully! Real-time changes are active in your browser.</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Names in 3 Languages */}
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-[#0f151d] shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs">
            Trilingual Identity
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                English Name
              </label>
              <input
                type="text"
                value={formData.nameEn}
                onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/60"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Bangla Name (বাংলা)
              </label>
              <input
                type="text"
                value={formData.nameBn}
                onChange={(e) => setFormData({ ...formData, nameBn: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm font-serif text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/60"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Arabic Name (العربية)
              </label>
              <input
                type="text"
                dir="rtl"
                value={formData.nameAr}
                onChange={(e) => setFormData({ ...formData, nameAr: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm font-arabic text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/60"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Hero Sub-headline (Tagline)
              </label>
              <input
                type="text"
                value={formData.subheadline}
                onChange={(e) => setFormData({ ...formData, subheadline: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/60"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Leadership Badge
              </label>
              <input
                type="text"
                value={formData.roleBadge}
                onChange={(e) => setFormData({ ...formData, roleBadge: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/60"
              />
            </div>
          </div>
        </div>

        {/* Academic Credentials at IIUC */}
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-[#0f151d] shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-emerald-500" />
            <span>Academic Information (IIUC)</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                University Name
              </label>
              <input
                type="text"
                value={formData.institution}
                onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/60"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Department
              </label>
              <input
                type="text"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/60"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Degree Track
              </label>
              <input
                type="text"
                value={formData.degree}
                onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/60"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 pt-2">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                CGPA
              </label>
              <input
                type="text"
                value={formData.cgpa}
                onChange={(e) => setFormData({ ...formData, cgpa: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm font-mono font-bold text-emerald-600 dark:text-emerald-400 focus:outline-none focus:border-emerald-500/60"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Semester
              </label>
              <input
                type="text"
                value={formData.semester}
                onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/60"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Section
              </label>
              <input
                type="text"
                value={formData.section}
                onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/60"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Batch
              </label>
              <input
                type="text"
                value={formData.batch}
                onChange={(e) => setFormData({ ...formData, batch: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm font-mono text-amber-600 dark:text-amber-400 focus:outline-none focus:border-emerald-500/60"
              />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                ID Prefix
              </label>
              <input
                type="text"
                value={formData.studentIdPrefix}
                onChange={(e) => setFormData({ ...formData, studentIdPrefix: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/60"
              />
            </div>
          </div>
        </div>

        {/* Bio & Philosophy */}
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-[#0f151d] shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs">
            Narrative Bio &amp; Ethos
          </h3>
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Hero Section Intro Text
            </label>
            <textarea
              rows={3}
              value={formData.heroDescription}
              onChange={(e) => setFormData({ ...formData, heroDescription: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/60"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              About Me Narrative (Main Paragraph)
            </label>
            <textarea
              rows={3}
              value={formData.aboutIntro}
              onChange={(e) => setFormData({ ...formData, aboutIntro: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/60"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Guiding Ethos Quote
              </label>
              <input
                type="text"
                value={formData.philosophyQuote}
                onChange={(e) => setFormData({ ...formData, philosophyQuote: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/60"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Philosophy Reflection
              </label>
              <input
                type="text"
                value={formData.philosophyReflection}
                onChange={(e) => setFormData({ ...formData, philosophyReflection: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/60"
              />
            </div>
          </div>
        </div>

        {/* Addresses & Direct Contact */}
        <div className="p-6 rounded-3xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-[#0f151d] shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs flex items-center gap-2">
            <MapPin className="w-4 h-4 text-amber-500" />
            <span>Locations &amp; Contact</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Current Address
              </label>
              <input
                type="text"
                value={formData.currentAddress}
                onChange={(e) => setFormData({ ...formData, currentAddress: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/60"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Permanent Address
              </label>
              <input
                type="text"
                value={formData.permanentAddress}
                onChange={(e) => setFormData({ ...formData, permanentAddress: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/60"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Primary Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/60"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                University Email
              </label>
              <input
                type="email"
                value={formData.universityEmail}
                onChange={(e) => setFormData({ ...formData, universityEmail: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/60"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Mobile / WhatsApp
              </label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/60"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Save Profile</span>
          </button>
        </div>
      </form>
    </div>
  );
};
