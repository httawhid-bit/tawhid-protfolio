"use client";

import React, { useState } from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { ProfileData } from "@/data/profile";
import { Mail, Phone, MapPin, Globe, Share2, UserCheck, CheckCircle2 } from "lucide-react";

export const ContactTab: React.FC = () => {
  const { profile, updateProfile } = usePortfolioData();
  const [formData, setFormData] = useState<ProfileData>(profile);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 animate-fade-in max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Mail className="w-5 h-5 text-emerald-500" />
            <span>Contact Details, Socials &amp; Academic Reference</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Configure how people can contact you, your social media profiles, and academic referees.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {savedNotice && (
            <span className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium animate-pulse">
              <CheckCircle2 className="w-4 h-4" />
              <span>Saved!</span>
            </span>
          )}
          <button
            type="submit"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-sm transition-all"
          >
            <span>Save All Contact Info</span>
          </button>
        </div>
      </div>

      {/* Direct Contact Info */}
      <div className="p-5 rounded-2xl bg-white dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-750 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Phone className="w-4 h-4 text-emerald-500" />
          <span>Direct Contact Channels</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Primary Email</label>
            <input
              type="email"
              value={formData.contact.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  contact: { ...formData.contact, email: e.target.value },
                })
              }
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">University Email</label>
            <input
              type="email"
              value={formData.contact.universityEmail}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  contact: { ...formData.contact, universityEmail: e.target.value },
                })
              }
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Phone / WhatsApp</label>
            <input
              type="text"
              value={formData.contact.phone}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  contact: { ...formData.contact, phone: e.target.value },
                })
              }
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Location Note</label>
            <input
              type="text"
              value={formData.contact.locationNote}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  contact: { ...formData.contact, locationNote: e.target.value },
                })
              }
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div className="p-5 rounded-2xl bg-white dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-750 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Share2 className="w-4 h-4 text-emerald-500" />
          <span>Social Media Profiles &amp; Handles</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">GitHub Profile URL</label>
            <input
              type="text"
              value={formData.contact.socials.github.url}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  contact: {
                    ...formData.contact,
                    socials: {
                      ...formData.contact.socials,
                      github: { ...formData.contact.socials.github, url: e.target.value },
                    },
                  },
                })
              }
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">LinkedIn Profile URL</label>
            <input
              type="text"
              value={formData.contact.socials.linkedin.url}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  contact: {
                    ...formData.contact,
                    socials: {
                      ...formData.contact.socials,
                      linkedin: { ...formData.contact.socials.linkedin, url: e.target.value },
                    },
                  },
                })
              }
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Facebook Profile URL</label>
            <input
              type="text"
              value={formData.contact.socials.facebook.url}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  contact: {
                    ...formData.contact,
                    socials: {
                      ...formData.contact.socials,
                      facebook: { ...formData.contact.socials.facebook, url: e.target.value },
                    },
                  },
                })
              }
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">YouTube Channel URL</label>
            <input
              type="text"
              value={formData.contact.socials.youtube.url}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  contact: {
                    ...formData.contact,
                    socials: {
                      ...formData.contact.socials,
                      youtube: { ...formData.contact.socials.youtube, url: e.target.value },
                    },
                  },
                })
              }
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* Academic Referee */}
      <div className="p-5 rounded-2xl bg-white dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-750 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <UserCheck className="w-4 h-4 text-emerald-500" />
          <span>Academic Referee Details</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Referee Name</label>
            <input
              type="text"
              value={formData.reference.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  reference: { ...formData.reference, name: e.target.value },
                })
              }
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Designation</label>
            <input
              type="text"
              value={formData.reference.designation}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  reference: { ...formData.reference, designation: e.target.value },
                })
              }
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Department</label>
            <input
              type="text"
              value={formData.reference.department}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  reference: { ...formData.reference, department: e.target.value },
                })
              }
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Institution</label>
            <input
              type="text"
              value={formData.reference.institution}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  reference: { ...formData.reference, institution: e.target.value },
                })
              }
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Referee Email</label>
            <input
              type="email"
              value={formData.reference.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  reference: { ...formData.reference, email: e.target.value },
                })
              }
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600 dark:text-slate-300">Referee Phone</label>
            <input
              type="text"
              value={formData.reference.phone}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  reference: { ...formData.reference, phone: e.target.value },
                })
              }
              className="mt-1 w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
      </div>
    </form>
  );
};
