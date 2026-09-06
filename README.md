# Muhammad Tawhid (মোহাম্মদ তৌহিদ) — Personal Portfolio & Brand Platform

> **Live Website**: [https://httawhid-bit.github.io/tawhid-protfolio/](https://httawhid-bit.github.io/tawhid-protfolio/)  
> **Admin Console**: [https://httawhid-bit.github.io/tawhid-protfolio/admin](https://httawhid-bit.github.io/tawhid-protfolio/admin)  
> **Default Security PIN**: `2026`

An authentic, modern, and fully dynamic personal portfolio and brand website for **Muhammad Tawhid** — student of Qur'anic Sciences & Islamic Studies (QSIS) at the International Islamic University Chittagong (IIUC), Hafiz al-Qur'an, Dawrah-e-Hadith graduate, creative designer, researcher, and aspiring technologist from Cox's Bazar, Bangladesh.

---

## 🌟 Key Highlights

- **100% Fully Dynamic & Controllable**: All data is managed reactively through a central React Context (`PortfolioDataContext`) with `localStorage` persistence.
- **Built-in Admin Dashboard (`/admin`)**: A PIN-protected portal (`2026`) that lets you edit profile info, academic credentials, career experiences, projects, articles, tools, values, and contact messages in real time without writing any code.
- **Dynamic Visitor Inbox**: Contact form submissions are saved directly to browser storage with read/unread tracking and reply capabilities.
- **Permanent GitHub Sync & Backup**: Export full JSON backups, import configurations, or generate clean TypeScript code snippets to commit permanent updates to Git.
- **Custom Arabic Calligraphy Logo**: Integrated custom calligraphy emblem (**توحيد**) on the navigation bar, brand badges, and footer.
- **Authentic Academic CV & Credentials**: Verified IIUC QSIS curriculum details, CGPA 3.858, Hathazari Dawrah-e-Hadith, Class Representative (CR) responsibilities, and downloadable official CVs.
- **Distraction-Free Aesthetics**: Islamic geometric rosette art, responsive dark/light theme switching, and typography tailored for English, Bengali, and Arabic scripts.

---

## 📂 Project Architecture & Directory Structure

```text
tawhid-protfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow for automatic deployment
├── public/
│   ├── .nojekyll               # Prevents GitHub Pages from ignoring Next.js assets
│   ├── documents/
│   │   ├── Mohammad_Tawhid_Academic_CV.pdf    # Downloadable official PDF CV
│   │   └── Mohammad_Tawhid_Academic_CV.docx   # Downloadable official Word CV
│   └── images/
│       ├── tawhid-profile.jpg                 # Profile photo
│       └── tawhid-calligraphy-logo-clean.png  # Clean custom Arabic calligraphy logo
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   └── page.tsx        # PIN-protected Admin Dashboard entry route
│   │   ├── globals.css         # Global styling, fonts & Tailwind utilities
│   │   ├── layout.tsx          # Root HTML layout with PortfolioDataProvider
│   │   └── page.tsx            # Main public homepage assembling all sections
│   ├── components/
│   │   ├── admin/              # Admin Console components
│   │   │   ├── AdminHeader.tsx # Admin top bar with shortcuts, backup & lock
│   │   │   ├── AdminSidebar.tsx# Grouped admin sidebar navigation with badges
│   │   │   └── tabs/           # 12 Dedicated module management tabs
│   │   │       ├── OverviewTab.tsx       # Metrics, stats, standing & quick actions
│   │   │       ├── ProfileTab.tsx        # 3-Language names, bio, CGPA & locations
│   │   │       ├── EducationTab.tsx      # Academic degrees & qualifications CRUD
│   │   │       ├── ExperienceTab.tsx     # Teaching & career roles CRUD
│   │   │       ├── ProjectsTab.tsx       # Project showcase & tech tags CRUD
│   │   │       ├── CreativeTab.tsx       # UI designs & visual artworks CRUD
│   │   │       ├── ArticlesTab.tsx       # Multi-paragraph writings & notes CRUD
│   │   │       ├── TechStackTab.tsx      # Tools & proficiency indicators CRUD
│   │   │       ├── ResearchTab.tsx       # Scholarly research inquiries CRUD
│   │   │       ├── LearningTab.tsx       # Currently learning pursuits CRUD
│   │   │       ├── ValuesTab.tsx         # Core ethical principles & terms CRUD
│   │   │       ├── ContactTab.tsx        # Social channels & academic referee
│   │   │       ├── InboxTab.tsx          # Contact messages inbox viewer
│   │   │       └── ExportTab.tsx         # JSON backups & Git code generator
│   │   ├── Hero.tsx            # Hero presentation & dynamic credentials badge
│   │   ├── IdentityCard.tsx    # Compact student identity card
│   │   ├── About.tsx           # Narrative bio and progression milestones
│   │   ├── Philosophy.tsx      # Guiding ethos & spiritual anchor
│   │   ├── Education.tsx       # Degrees, academic timeline & verified records
│   │   ├── Leadership.tsx      # Class Representative (CR) community service
│   │   ├── Interests.tsx       # 4 Focal academic & tech domains
│   │   ├── Projects.tsx        # Interactive project showcase with filters
│   │   ├── ProjectModal.tsx    # Modal dialog for in-depth project inspection
│   │   ├── CreativeWork.tsx    # Visual design and UI gallery with modal preview
│   │   ├── Writing.tsx         # Intellectual essays, notes & reflection pieces
│   │   ├── ArticleModal.tsx    # Full-text reader modal dialog
│   │   ├── TechStack.tsx       # Technical toolkit grouped by practical engagement
│   │   ├── Research.tsx        # Active research questions & inquiry cards
│   │   ├── CurrentlyLearning.tsx# Real-time study tracker
│   │   ├── Values.tsx          # 6 Core ethical virtues
│   │   ├── Contact.tsx         # Interactive contact form with local inbox saving
│   │   ├── Navbar.tsx          # Responsive navigation bar with admin shortcut
│   │   ├── Footer.tsx          # Footer brand emblem, social links & admin link
│   │   ├── IslamicPattern.tsx  # SVG geometric rosette pattern generator
│   │   ├── LanguageBadge.tsx   # Trilingual language indicator
│   │   ├── ThemeProvider.tsx   # Dark/Light theme provider
│   │   └── ThemeToggle.tsx     # Animated theme toggle button
│   ├── context/
│   │   └── PortfolioDataContext.tsx # Central reactive state & localStorage engine
│   ├── data/                   # Default data models (TypeScript source)
│   │   ├── profile.ts          # Personal identity, degrees, experiences & contacts
│   │   ├── projects.ts         # Projects dataset
│   │   ├── creative.ts         # Creative & UI design works dataset
│   │   ├── articles.ts         # Articles & reflections dataset
│   │   ├── stack.ts            # Tech stack & developer tools dataset
│   │   ├── interests.ts        # Academic & tech interests dataset
│   │   ├── research.ts         # Research inquiries dataset
│   │   ├── learning.ts         # Currently learning pursuits dataset
│   │   ├── values.ts           # Core ethical values dataset
│   │   ├── navigation.ts       # Navigation anchors dataset
│   │   └── timeline.ts         # Personal progression timeline
│   └── lib/
│       └── utils.ts            # Base path resolution & helper functions
├── next.config.mjs             # Next.js static export configuration
├── package.json                # Project dependencies and npm scripts
├── tailwind.config.ts          # Custom colors, typography & animation rules
└── tsconfig.json               # TypeScript strict compiler configuration
```

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack, Static HTML Export)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Deployment**: [GitHub Pages](https://pages.github.com/) with automated CI/CD

---

## 🚀 Local Development

1. **Clone the repository**:
   ```bash
   git clone https://github.com/httawhid-bit/tawhid-protfolio.git
   cd tawhid-protfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local dev server**:
   ```bash
   npm run dev
   ```
   Visit `http://localhost:3000` to view the website, or `http://localhost:3000/admin` for the Admin Dashboard.

4. **Build for static export**:
   ```bash
   npm run build
   ```
   Static output is generated in `./out`.

---

## 📄 License & Attribution

Designed and developed with care for **Muhammad Tawhid**. All rights reserved.
