export type CreativeCategory =
  | "All"
  | "UI Design"
  | "Islamic Design"
  | "Social Media Design"
  | "Wallpapers"
  | "Branding"
  | "Academic Designs"
  | "Digital Interfaces";

export interface CreativeItem {
  id: string;
  title: string;
  category: Exclude<CreativeCategory, "All">;
  description: string;
  accentColor: string;
  aspectRatio: "square" | "portrait" | "landscape";
  imagePlaceholder?: string;
  tags: string[];
  year: string;
}

export const creativeCategories: CreativeCategory[] = [
  "All",
  "UI Design",
  "Islamic Design",
  "Social Media Design",
  "Digital Interfaces",
  "Branding",
  "Academic Designs",
  "Wallpapers",
];

export const creativeWorksData: CreativeItem[] = [
  {
    id: "mosque-ui",
    title: "MosqueBoard TV Display Interface",
    category: "Digital Interfaces",
    description: "High-contrast, distraction-free widescreen display design for mosque prayer countdowns and announcements.",
    accentColor: "from-emerald-950 to-teal-900",
    aspectRatio: "landscape",
    tags: ["UI Design", "Digital Signage", "Minimalism"],
    year: "2026",
  },
  {
    id: "geometric-motif",
    title: "Contemporary Octagonal Arabesque Study",
    category: "Islamic Design",
    description: "Vector exploration of traditional 8-fold Islamic geometric rosettes paired with minimalist dark palettes.",
    accentColor: "from-teal-950 to-emerald-900",
    aspectRatio: "square",
    tags: ["Geometry", "Vector Art", "Heritage"],
    year: "2026",
  },
  {
    id: "ibadah-tracker-mobile",
    title: "Ibadah Companion Mobile Wireframes",
    category: "UI Design",
    description: "Clean mobile screen layouts focusing on daily reflection, prayer check-in, and peaceful typography.",
    accentColor: "from-slate-900 to-obsidian-850",
    aspectRatio: "portrait",
    tags: ["Mobile UX", "Figma", "Spiritual Tech"],
    year: "2026",
  },
  {
    id: "academic-poster",
    title: "QSIS Department Seminar Announcement",
    category: "Academic Designs",
    description: "Typographic layout balancing Arabic calligraphic accents with structured English informational hierarchy.",
    accentColor: "from-amber-950 to-slate-900",
    aspectRatio: "portrait",
    tags: ["Typography", "Academic", "Layout"],
    year: "2025",
  },
  {
    id: "hikmah-identity",
    title: "Batch HIKMAH-59 Emblem Exploration",
    category: "Branding",
    description: "Monogram and badge exploration embodying wisdom (Hikmah), academic brotherhood, and spiritual elevation.",
    accentColor: "from-emerald-950 to-amber-950",
    aspectRatio: "square",
    tags: ["Identity", "Badge", "Symbolism"],
    year: "2025",
  },
  {
    id: "serene-wallpaper",
    title: "Dusk over Bay of Bengal — Minimal Wallpaper",
    category: "Wallpapers",
    description: "Ambient desktop wallpaper concept capturing tranquil coastlines and twilight gradients of Cox's Bazar.",
    accentColor: "from-teal-950 to-slate-950",
    aspectRatio: "landscape",
    tags: ["Aesthetics", "Ambient", "Cox's Bazar"],
    year: "2026",
  },
  {
    id: "hadith-social-quote",
    title: "Reflective Hadith Quote Graphic Series",
    category: "Social Media Design",
    description: "Editorial social cards designed with generous margins, authentic citations, and warm off-white typography.",
    accentColor: "from-obsidian-900 to-emerald-950",
    aspectRatio: "square",
    tags: ["Social Media", "Editorial", "Citations"],
    year: "2026",
  },
];
