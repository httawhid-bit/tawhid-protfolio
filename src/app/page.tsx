import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Philosophy } from "@/components/Philosophy";
import { Education } from "@/components/Education";
import { Interests } from "@/components/Interests";
import { Projects } from "@/components/Projects";
import { TechStack } from "@/components/TechStack";
import { CreativeWork } from "@/components/CreativeWork";
import { Writing } from "@/components/Writing";
import { Research } from "@/components/Research";
import { CurrentlyLearning } from "@/components/CurrentlyLearning";
import { Values } from "@/components/Values";
import { Leadership } from "@/components/Leadership";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-ivory-50 dark:bg-[#080c10] text-slate-900 dark:text-[#f1f5f9] relative transition-colors duration-300">
      {/* Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section & Identity Card */}
        <Hero />

        {/* About Me & 4-Stage Progression */}
        <About />

        {/* Guiding Philosophy */}
        <Philosophy />

        {/* Education (IIUC / QSIS) */}
        <Education />

        {/* Areas of Interest */}
        <Interests />

        {/* Projects Showcase */}
        <Projects />

        {/* Tools I Build With */}
        <TechStack />

        {/* Creative Work Gallery */}
        <CreativeWork />

        {/* Thoughts, Notes & Learning */}
        <Writing />

        {/* Questions I'm Exploring (Research) */}
        <Research />

        {/* Currently Learning Tracking */}
        <CurrentlyLearning />

        {/* Core Personal Values */}
        <Values />

        {/* Leadership & Class Representative Role */}
        <Leadership />

        {/* Contact Hub */}
        <Contact />
      </main>

      {/* Site Footer */}
      <Footer />
    </div>
  );
}
