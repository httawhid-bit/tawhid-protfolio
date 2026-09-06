"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { navLinks } from "@/data/navigation";
import { withBasePath } from "@/lib/utils";
import {
  MapPin,
  ArrowUp,
  Mail,
  Phone,
  Github,
  Linkedin,
  Facebook,
  Youtube,
  FileText,
  Download,
  ShieldCheck,
} from "lucide-react";

export const Footer: React.FC = () => {
  const { profile } = usePortfolioData();
  const { name, titles, location, contact, assets } = profile;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-obsidian-800/80 bg-white dark:bg-[#06090d] py-16 text-slate-500 dark:text-slate-400 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-10">
          {/* Brand & Identity */}
          <div className="space-y-3 max-w-sm">
            <div className="flex items-center gap-2.5">
              <div className="relative w-9 h-9 flex items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 p-1 shadow-sm">
                <Image
                  src={withBasePath("/images/tawhid-calligraphy-logo-clean.png")}
                  alt="Tawhid Calligraphy Logo"
                  width={36}
                  height={36}
                  className="w-full h-full object-contain filter drop-shadow-sm"
                />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                {name.en}
              </span>
              <span className="text-xs font-serif text-slate-500 ml-1">
                ({name.bn} • {name.ar})
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
              {titles.subheadline}
            </p>
            <div className="text-xs text-slate-500 space-y-1">
              <p className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span className="font-mono text-slate-700 dark:text-slate-300">{contact.email}</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-teal-500 shrink-0" />
                <span className="font-mono text-slate-700 dark:text-slate-300">{contact.phone}</span>
              </p>
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>{location.display}</span>
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2 pt-2">
              <a
                href={contact.socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-slate-200 dark:border-obsidian-750 hover:text-emerald-500 dark:hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
              <a
                href={contact.socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-slate-200 dark:border-obsidian-750 hover:text-sky-500 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href={contact.socials.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-slate-200 dark:border-obsidian-750 hover:text-blue-500 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href={contact.socials.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-slate-200 dark:border-obsidian-750 hover:text-red-500 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-3.5 h-3.5" />
              </a>
              <a
                href={withBasePath(assets.cvPdf)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30"
              >
                <Download className="w-3 h-3" />
                <span>CV (PDF)</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs">
            <div>
              <p className="font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
                Navigation
              </p>
              <ul className="space-y-2">
                <li>
                  <a href="#about" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                    About Me
                  </a>
                </li>
                <li>
                  <a href="#education" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                    Qualifications &amp; Experience
                  </a>
                </li>
                <li>
                  <a href="#interests" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                    Areas of Interest
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
                Creations
              </p>
              <ul className="space-y-2">
                <li>
                  <a href="#projects" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                    Projects &amp; Systems
                  </a>
                </li>
                <li>
                  <a href="#tools" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                    Tools I Build With
                  </a>
                </li>
                <li>
                  <a href="#creative" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                    Creative Work
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
                Intellect &amp; Contact
              </p>
              <ul className="space-y-2">
                <li>
                  <a href="#writing" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                    Thoughts &amp; Notes
                  </a>
                </li>
                <li>
                  <a href="#research" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                    Questions I'm Exploring
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                    Let's Connect
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Scroll to Top */}
          <div className="flex lg:flex-col items-center lg:items-end justify-between gap-4">
            <button
              onClick={scrollToTop}
              className="p-3 rounded-xl border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-obsidian-850 text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-white hover:border-emerald-500/40 transition-colors flex items-center gap-2 text-xs shadow-sm"
              aria-label="Scroll back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-obsidian-850 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Mohammad Tawhid. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <p className="font-medium text-slate-600 dark:text-slate-400">
              Built with curiosity, purpose &amp; continuous learning.
            </p>
            <span className="text-slate-300 dark:text-slate-700">&bull;</span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-[11px] text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              title="Admin Dashboard Portal"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Admin Console</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
