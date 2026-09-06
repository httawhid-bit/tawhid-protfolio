"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  profileData as defaultProfile,
  ProfileData,
  QualificationItem,
  ExperienceItem,
  LanguageItem,
} from "@/data/profile";
import { projectsData as defaultProjects, ProjectItem } from "@/data/projects";
import { articlesData as defaultArticles, ArticleNote } from "@/data/articles";
import { creativeWorksData as defaultCreative, CreativeItem } from "@/data/creative";
import { toolsData as defaultStack, ToolItem } from "@/data/stack";
import { interestsData as defaultInterests, InterestCategory } from "@/data/interests";
import { researchQuestionsData as defaultResearch, ResearchQuestion } from "@/data/research";
import { currentlyLearningData as defaultLearning, LearningItem } from "@/data/learning";
import { valuesData as defaultValues, ValueCard } from "@/data/values";

export interface InboxMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface PortfolioDataContextType {
  // State getters
  profile: ProfileData;
  projects: ProjectItem[];
  articles: ArticleNote[];
  creative: CreativeItem[];
  stack: ToolItem[];
  interests: InterestCategory[];
  research: ResearchQuestion[];
  learning: LearningItem[];
  values: ValueCard[];
  inbox: InboxMessage[];
  hasCustomEdits: boolean;

  // Setters & Updaters
  updateProfile: (updated: Partial<ProfileData>) => void;
  updateQualifications: (items: QualificationItem[]) => void;
  updateExperiences: (items: ExperienceItem[]) => void;
  updateLanguages: (items: LanguageItem[]) => void;
  updateProjects: (items: ProjectItem[]) => void;
  updateArticles: (items: ArticleNote[]) => void;
  updateCreative: (items: CreativeItem[]) => void;
  updateStack: (items: ToolItem[]) => void;
  updateInterests: (items: InterestCategory[]) => void;
  updateResearch: (items: ResearchQuestion[]) => void;
  updateLearning: (items: LearningItem[]) => void;
  updateValues: (items: ValueCard[]) => void;

  // Inbox
  addInboxMessage: (msg: { name: string; email: string; subject: string; message: string }) => void;
  markInboxRead: (id: string) => void;
  deleteInboxMessage: (id: string) => void;
  clearInbox: () => void;

  // Data management
  resetToDefaults: () => void;
  exportJSON: () => string;
  importJSON: (jsonString: string) => { success: boolean; error?: string };
}

const PortfolioDataContext = createContext<PortfolioDataContextType | undefined>(undefined);

const STORAGE_KEY = "tawhid_portfolio_overrides_v2";
const INBOX_KEY = "tawhid_portfolio_inbox_v2";

export const PortfolioDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<ProfileData>(defaultProfile);
  const [projects, setProjects] = useState<ProjectItem[]>(defaultProjects);
  const [articles, setArticles] = useState<ArticleNote[]>(defaultArticles);
  const [creative, setCreative] = useState<CreativeItem[]>(defaultCreative);
  const [stack, setStack] = useState<ToolItem[]>(defaultStack);
  const [interests, setInterests] = useState<InterestCategory[]>(defaultInterests);
  const [research, setResearch] = useState<ResearchQuestion[]>(defaultResearch);
  const [learning, setLearning] = useState<LearningItem[]>(defaultLearning);
  const [values, setValues] = useState<ValueCard[]>(defaultValues);
  const [inbox, setInbox] = useState<InboxMessage[]>([]);
  const [hasCustomEdits, setHasCustomEdits] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on client mount
  useEffect(() => {
    try {
      const savedData = localStorage.getItem(STORAGE_KEY);
      if (savedData) {
        const parsed = JSON.parse(savedData);
        if (parsed.profile) setProfile(parsed.profile);
        if (parsed.projects) setProjects(parsed.projects);
        if (parsed.articles) setArticles(parsed.articles);
        if (parsed.creative) setCreative(parsed.creative);
        if (parsed.stack) setStack(parsed.stack);
        if (parsed.interests) setInterests(parsed.interests);
        if (parsed.research) setResearch(parsed.research);
        if (parsed.learning) setLearning(parsed.learning);
        if (parsed.values) setValues(parsed.values);
        setHasCustomEdits(true);
      }

      const savedInbox = localStorage.getItem(INBOX_KEY);
      if (savedInbox) {
        setInbox(JSON.parse(savedInbox));
      }
    } catch (e) {
      console.error("Error loading portfolio data from localStorage", e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save changes to localStorage whenever state changes after initial load
  const persistChanges = (dataOverrides: {
    profile?: ProfileData;
    projects?: ProjectItem[];
    articles?: ArticleNote[];
    creative?: CreativeItem[];
    stack?: ToolItem[];
    interests?: InterestCategory[];
    research?: ResearchQuestion[];
    learning?: LearningItem[];
    values?: ValueCard[];
  }) => {
    if (!isLoaded) return;
    try {
      const bundle = {
        profile: dataOverrides.profile || profile,
        projects: dataOverrides.projects || projects,
        articles: dataOverrides.articles || articles,
        creative: dataOverrides.creative || creative,
        stack: dataOverrides.stack || stack,
        interests: dataOverrides.interests || interests,
        research: dataOverrides.research || research,
        learning: dataOverrides.learning || learning,
        values: dataOverrides.values || values,
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bundle));
      setHasCustomEdits(true);
    } catch (e) {
      console.error("Error saving portfolio data to localStorage", e);
    }
  };

  const updateProfile = (updated: Partial<ProfileData>) => {
    setProfile((prev) => {
      const next = { ...prev, ...updated };
      persistChanges({ profile: next });
      return next;
    });
  };

  const updateQualifications = (items: QualificationItem[]) => {
    setProfile((prev) => {
      const next = { ...prev, qualifications: items };
      persistChanges({ profile: next });
      return next;
    });
  };

  const updateExperiences = (items: ExperienceItem[]) => {
    setProfile((prev) => {
      const next = { ...prev, experiences: items };
      persistChanges({ profile: next });
      return next;
    });
  };

  const updateLanguages = (items: LanguageItem[]) => {
    setProfile((prev) => {
      const next = { ...prev, languages: items };
      persistChanges({ profile: next });
      return next;
    });
  };

  const updateProjects = (items: ProjectItem[]) => {
    setProjects(items);
    persistChanges({ projects: items });
  };

  const updateArticles = (items: ArticleNote[]) => {
    setArticles(items);
    persistChanges({ articles: items });
  };

  const updateCreative = (items: CreativeItem[]) => {
    setCreative(items);
    persistChanges({ creative: items });
  };

  const updateStack = (items: ToolItem[]) => {
    setStack(items);
    persistChanges({ stack: items });
  };

  const updateInterests = (items: InterestCategory[]) => {
    setInterests(items);
    persistChanges({ interests: items });
  };

  const updateResearch = (items: ResearchQuestion[]) => {
    setResearch(items);
    persistChanges({ research: items });
  };

  const updateLearning = (items: LearningItem[]) => {
    setLearning(items);
    persistChanges({ learning: items });
  };

  const updateValues = (items: ValueCard[]) => {
    setValues(items);
    persistChanges({ values: items });
  };

  // Inbox management
  const addInboxMessage = (msg: { name: string; email: string; subject: string; message: string }) => {
    const newMsg: InboxMessage = {
      id: "msg_" + Date.now() + "_" + Math.random().toString(36).substring(2, 7),
      name: msg.name,
      email: msg.email,
      subject: msg.subject,
      message: msg.message,
      createdAt: new Date().toISOString(),
      read: false,
    };
    setInbox((prev) => {
      const next = [newMsg, ...prev];
      try {
        localStorage.setItem(INBOX_KEY, JSON.stringify(next));
      } catch (e) {
        console.error("Error saving inbox message", e);
      }
      return next;
    });
  };

  const markInboxRead = (id: string) => {
    setInbox((prev) => {
      const next = prev.map((m) => (m.id === id ? { ...m, read: true } : m));
      try {
        localStorage.setItem(INBOX_KEY, JSON.stringify(next));
      } catch (e) {}
      return next;
    });
  };

  const deleteInboxMessage = (id: string) => {
    setInbox((prev) => {
      const next = prev.filter((m) => m.id !== id);
      try {
        localStorage.setItem(INBOX_KEY, JSON.stringify(next));
      } catch (e) {}
      return next;
    });
  };

  const clearInbox = () => {
    setInbox([]);
    try {
      localStorage.removeItem(INBOX_KEY);
    } catch (e) {}
  };

  // Reset to original data files
  const resetToDefaults = () => {
    setProfile(defaultProfile);
    setProjects(defaultProjects);
    setArticles(defaultArticles);
    setCreative(defaultCreative);
    setStack(defaultStack);
    setInterests(defaultInterests);
    setResearch(defaultResearch);
    setLearning(defaultLearning);
    setValues(defaultValues);
    setHasCustomEdits(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  };

  // Export & Import
  const exportJSON = (): string => {
    const bundle = {
      version: "2.0",
      exportedAt: new Date().toISOString(),
      author: "Mohammad Tawhid",
      profile,
      projects,
      articles,
      creative,
      stack,
      interests,
      research,
      learning,
      values,
    };
    return JSON.stringify(bundle, null, 2);
  };

  const importJSON = (jsonString: string): { success: boolean; error?: string } => {
    try {
      const data = JSON.parse(jsonString);
      if (!data || typeof data !== "object") {
        return { success: false, error: "Invalid JSON structure" };
      }
      if (data.profile) setProfile(data.profile);
      if (data.projects) setProjects(data.projects);
      if (data.articles) setArticles(data.articles);
      if (data.creative) setCreative(data.creative);
      if (data.stack) setStack(data.stack);
      if (data.interests) setInterests(data.interests);
      if (data.research) setResearch(data.research);
      if (data.learning) setLearning(data.learning);
      if (data.values) setValues(data.values);

      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setHasCustomEdits(true);
      return { success: true };
    } catch (e: any) {
      return { success: false, error: e?.message || "Failed to parse JSON" };
    }
  };

  return (
    <PortfolioDataContext.Provider
      value={{
        profile,
        projects,
        articles,
        creative,
        stack,
        interests,
        research,
        learning,
        values,
        inbox,
        hasCustomEdits,
        updateProfile,
        updateQualifications,
        updateExperiences,
        updateLanguages,
        updateProjects,
        updateArticles,
        updateCreative,
        updateStack,
        updateInterests,
        updateResearch,
        updateLearning,
        updateValues,
        addInboxMessage,
        markInboxRead,
        deleteInboxMessage,
        clearInbox,
        resetToDefaults,
        exportJSON,
        importJSON,
      }}
    >
      {children}
    </PortfolioDataContext.Provider>
  );
};

export const usePortfolioData = () => {
  const context = useContext(PortfolioDataContext);
  if (!context) {
    throw new Error("usePortfolioData must be used within a PortfolioDataProvider");
  }
  return context;
};
