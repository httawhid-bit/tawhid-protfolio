"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { navLinks } from "@/data/navigation";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageBadge } from "./LanguageBadge";
import { withBasePath } from "@/lib/utils";
import { Menu, X, ArrowUpRight, ShieldCheck } from "lucide-react";

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 dark:bg-[#080c10]/85 backdrop-blur-md border-b border-slate-200 dark:border-obsidian-750/60 shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a
            href="#"
            className="group flex items-center gap-2.5 text-xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 p-1 group-hover:border-amber-400/60 transition-all shadow-sm">
              <Image
                src={withBasePath("/images/tawhid-calligraphy-logo-clean.png")}
                alt="Tawhid Calligraphy Logo"
                width={36}
                height={36}
                className="w-full h-full object-contain filter drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </div>
            <span>
              Tawhid<span className="text-emerald-500 group-hover:text-amber-400 transition-colors">.</span>
            </span>
            <span className="hidden sm:inline-block text-[11px] font-normal uppercase tracking-widest text-slate-500 dark:text-slate-400 ml-1.5 px-2 py-0.5 rounded border border-slate-200 dark:border-obsidian-700/40 bg-slate-100 dark:bg-obsidian-850/40">
              IIUC • QSIS
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg hover:bg-slate-100 dark:hover:bg-obsidian-850 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions: Language, Theme Toggle, Admin Link, CTA */}
          <div className="hidden md:flex items-center gap-3">
            <LanguageBadge />
            <ThemeToggle />
            <Link
              href="/admin"
              className="p-2 rounded-xl border border-slate-200 dark:border-obsidian-750 bg-slate-50/80 dark:bg-obsidian-850/60 text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/30 transition-colors"
              title="Admin Dashboard Portal"
              aria-label="Admin Dashboard"
            >
              <ShieldCheck className="w-4 h-4" />
            </Link>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm shadow-emerald-900/30 hover:shadow-emerald-900/50 transition-all active:scale-[0.98]"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button & Toggles */}
          <div className="flex items-center gap-2 md:hidden">
            <LanguageBadge />
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-slate-200 dark:border-obsidian-750 bg-white dark:bg-obsidian-850/50 text-slate-700 dark:text-slate-300 hover:text-emerald-500 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-out Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-16 sm:top-20 bg-white/98 dark:bg-[#080c10]/98 backdrop-blur-xl border-b border-slate-200 dark:border-obsidian-750 p-6 shadow-2xl animate-fade-in">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 text-base font-medium rounded-lg text-slate-700 dark:text-slate-200 hover:bg-emerald-500/10 hover:text-emerald-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 mt-2 border-t border-slate-200 dark:border-obsidian-750 flex flex-col gap-3">
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-semibold rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 transition-all"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Console</span>
              </Link>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 text-sm font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg transition-all"
              >
                Let&apos;s Connect
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
