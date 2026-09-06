"use client";

import React, { useState } from "react";
import {
  Mail,
  Github,
  Linkedin,
  Facebook,
  Youtube,
  Copy,
  Check,
  Send,
  MapPin,
  Phone,
  FileText,
  Download,
  GraduationCap,
} from "lucide-react";
import { withBasePath } from "@/lib/utils";
import { usePortfolioData } from "@/context/PortfolioDataContext";

export const Contact: React.FC = () => {
  const { profile, addInboxMessage } = usePortfolioData();
  const { contact, location, assets } = profile;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(contact.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleFakeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.name && formState.email && formState.message) {
      addInboxMessage({
        name: formState.name,
        email: formState.email,
        subject: formState.subject || "General Inquiry",
        message: formState.message,
      });
    }
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setFormState({ name: "", email: "", subject: "", message: "" });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Heading & Connection Channels */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <Mail className="w-3.5 h-3.5" />
              <span>Get in Touch</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Let's connect.
            </h2>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              Whether you'd like to discuss Islamic studies, Arabic language teaching, educational technology, research, or a collaboration, I'd be honored to connect.
            </p>

            {/* Email & Phone Cards with Copy Buttons */}
            <div className="space-y-3">
              {/* Primary Email */}
              <div className="p-5 rounded-2xl border border-slate-200 dark:border-obsidian-750/80 bg-white dark:bg-[#0f151d] shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Direct Email
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                    Primary Inbox
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 p-3 rounded-xl border border-slate-200 dark:border-obsidian-750 bg-slate-50 dark:bg-obsidian-900 font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                  <span className="truncate">{contact.email}</span>
                  <button
                    onClick={handleCopyEmail}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-xs font-medium transition-colors shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone & University Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Phone */}
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-obsidian-750/80 bg-white dark:bg-[#0f151d] shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Mobile &amp; WhatsApp
                    </span>
                    <p className="font-mono text-xs font-bold text-slate-800 dark:text-slate-200 mt-1">
                      {contact.phone}
                    </p>
                  </div>
                  <button
                    onClick={handleCopyPhone}
                    className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    {copiedPhone ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedPhone ? "Copied" : "Copy Phone"}</span>
                  </button>
                </div>

                {/* University Email */}
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-obsidian-750/80 bg-white dark:bg-[#0f151d] shadow-sm">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    IIUC Student Email
                  </span>
                  <p className="font-mono text-xs text-slate-800 dark:text-slate-200 mt-1 truncate">
                    {contact.universityEmail}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Academic correspondence
                  </p>
                </div>
              </div>

              {/* Addresses */}
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-obsidian-750 bg-slate-50/60 dark:bg-obsidian-900/60 text-xs space-y-1 text-slate-600 dark:text-slate-400">
                <p className="flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200">
                  <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Current: {location.current}</span>
                </p>
                <p className="pl-5 text-[11px] text-slate-500">
                  Permanent: {location.permanent}
                </p>
              </div>
            </div>

            {/* Official Social Profiles */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                Verified Social &amp; Academic Profiles
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {/* GitHub */}
                <a
                  href={contact.socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-[#0f151d] hover:border-emerald-500/40 transition-all flex items-center gap-2.5 group shadow-sm"
                >
                  <Github className="w-4 h-4 text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white" />
                  <div className="overflow-hidden">
                    <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                      GitHub
                    </p>
                    <p className="text-[10px] text-slate-500 truncate">
                      @{contact.socials.github.handle}
                    </p>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href={contact.socials.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-[#0f151d] hover:border-emerald-500/40 transition-all flex items-center gap-2.5 group shadow-sm"
                >
                  <Linkedin className="w-4 h-4 text-slate-500 dark:text-slate-400 group-hover:text-sky-500" />
                  <div className="overflow-hidden">
                    <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-sky-500">
                      LinkedIn
                    </p>
                    <p className="text-[10px] text-slate-500 truncate">
                      @{contact.socials.linkedin.handle}
                    </p>
                  </div>
                </a>

                {/* Facebook */}
                <a
                  href={contact.socials.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-[#0f151d] hover:border-emerald-500/40 transition-all flex items-center gap-2.5 group shadow-sm"
                >
                  <Facebook className="w-4 h-4 text-slate-500 dark:text-slate-400 group-hover:text-blue-500" />
                  <div className="overflow-hidden">
                    <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-500">
                      Facebook
                    </p>
                    <p className="text-[10px] text-slate-500 truncate">
                      @{contact.socials.facebook.handle}
                    </p>
                  </div>
                </a>

                {/* YouTube */}
                <a
                  href={contact.socials.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-[#0f151d] hover:border-emerald-500/40 transition-all flex items-center gap-2.5 group shadow-sm"
                >
                  <Youtube className="w-4 h-4 text-slate-500 dark:text-slate-400 group-hover:text-red-500" />
                  <div className="overflow-hidden">
                    <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-red-500">
                      YouTube
                    </p>
                    <p className="text-[10px] text-slate-500 truncate">
                      {contact.socials.youtube.handle}
                    </p>
                  </div>
                </a>

                {/* ORCID */}
                <a
                  href={contact.socials.orcid.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-[#0f151d] hover:border-emerald-500/40 transition-all flex items-center gap-2.5 group shadow-sm col-span-2 sm:col-span-1"
                >
                  <GraduationCap className="w-4 h-4 text-emerald-500" />
                  <div className="overflow-hidden">
                    <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-500">
                      ORCID
                    </p>
                    <p className="text-[10px] text-slate-500 truncate">
                      {contact.socials.orcid.id}
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Direct Message Box */}
          <div className="lg:col-span-6 p-7 sm:p-9 rounded-3xl border border-slate-200 dark:border-obsidian-750/80 bg-white dark:bg-[#0f151d] shadow-md dark:shadow-xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                  Send a Direct Message
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Leave a message directly for Mohammad Tawhid.
                </p>
              </div>

              <a
                href={withBasePath(assets.cvPdf)}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Get CV</span>
              </a>
            </div>

            <form onSubmit={handleFakeSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="e.g. Abdullah / Sarah"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/60"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="e.g. name@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/60"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Subject / Topic
                </label>
                <input
                  type="text"
                  required
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  placeholder="e.g. Arabic teaching, MosqueBoard, or collaboration"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/60"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Write your thoughts or inquiry..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-obsidian-700 bg-slate-50 dark:bg-obsidian-900 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/60 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg transition-all"
              >
                <span>Send Note</span>
                <Send className="w-4 h-4" />
              </button>

              {formSent && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs text-center animate-fade-in">
                  Thank you! Your message has been prepared. You can also write directly to <strong>{contact.email}</strong>.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
