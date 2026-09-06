import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Amiri } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { PortfolioDataProvider } from "@/context/PortfolioDataContext";

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const amiriFont = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammad Tawhid — Student of Knowledge, Creator & Technologist",
  description:
    "Personal website of Muhammad Tawhid, a Qur'anic Sciences & Islamic Studies student at IIUC exploring Islamic knowledge, technology, AI, design, research and digital products.",
  keywords: [
    "Muhammad Tawhid",
    "মোহাম্মদ তৌহিদ",
    "IIUC",
    "Qur'anic Sciences",
    "Islamic Studies",
    "Islamic Tech",
    "Web Development",
    "UI/UX Design",
    "Cox's Bazar",
    "Bangladesh",
  ],
  authors: [{ name: "Muhammad Tawhid" }],
  creator: "Muhammad Tawhid",
  openGraph: {
    title: "Muhammad Tawhid — Student of Knowledge, Creator & Technologist",
    description:
      "A student of knowledge exploring the intersection of Islam, education, creativity, and technology.",
    url: "https://tawhid.me",
    siteName: "Muhammad Tawhid",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Tawhid — Student of Knowledge, Creator & Technologist",
    description:
      "A student of knowledge exploring the intersection of Islam, education, creativity, and technology.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${sansFont.variable} ${amiriFont.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="font-sans min-h-screen bg-[#f8faf8] dark:bg-[#080c10] text-[#0f172a] dark:text-[#f1f5f9] antialiased selection:bg-emerald-500/20">
        <ThemeProvider>
          <PortfolioDataProvider>{children}</PortfolioDataProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
