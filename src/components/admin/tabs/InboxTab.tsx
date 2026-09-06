"use client";

import React, { useState } from "react";
import { usePortfolioData } from "@/context/PortfolioDataContext";
import { Inbox, Mail, Trash2, CheckCircle, MailOpen, Clock, AlertCircle } from "lucide-react";

export const InboxTab: React.FC = () => {
  const { inbox, markInboxRead, deleteInboxMessage, clearInbox } = usePortfolioData();
  const [selectedId, setSelectedId] = useState<string | null>(inbox[0]?.id || null);

  const selectedMessage = inbox.find((m) => m.id === selectedId);
  const unreadCount = inbox.filter((m) => !m.read).length;

  const handleSelectMessage = (id: string) => {
    setSelectedId(id);
    markInboxRead(id);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Inbox className="w-5 h-5 text-emerald-500" />
            <span>Messages Inbox ({inbox.length})</span>
            {unreadCount > 0 && (
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-500 text-slate-950">
                {unreadCount} new
              </span>
            )}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Inquiries and correspondence sent through your website&apos;s contact form.
          </p>
        </div>

        {inbox.length > 0 && (
          <button
            onClick={() => {
              if (window.confirm("Are you sure you want to clear all inbox messages?")) {
                clearInbox();
                setSelectedId(null);
              }
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-red-200 dark:border-red-900/40 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 text-xs font-semibold transition-colors self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Inbox</span>
          </button>
        )}
      </div>

      {inbox.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-750 shadow-sm">
          <MailOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Your inbox is clean</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
            When visitors submit messages through your contact form, they will appear here instantly.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Messages List Column */}
          <div className="md:col-span-5 space-y-2 max-h-[600px] overflow-y-auto pr-1">
            {inbox.map((msg) => {
              const isSelected = msg.id === selectedId;
              const dateStr = new Date(msg.createdAt).toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              });

              return (
                <div
                  key={msg.id}
                  onClick={() => handleSelectMessage(msg.id)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer text-left ${
                    isSelected
                      ? "bg-emerald-50/80 dark:bg-emerald-950/20 border-emerald-500/50 shadow-sm"
                      : "bg-white dark:bg-obsidian-850 border-slate-200 dark:border-obsidian-750 hover:border-slate-300 dark:hover:border-obsidian-700"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-[160px]">
                      {msg.name}
                    </span>
                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {dateStr}
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">
                    {msg.subject || "(No Subject)"}
                  </p>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                    {msg.message}
                  </p>

                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100 dark:border-obsidian-800">
                    <span className="text-[10px] text-slate-400 truncate">{msg.email}</span>
                    {!msg.read && (
                      <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Message Detail View */}
          <div className="md:col-span-7">
            {selectedMessage ? (
              <div className="p-6 rounded-2xl bg-white dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-750 shadow-sm space-y-4">
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 dark:border-obsidian-800 pb-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {selectedMessage.subject || "Message from Website Visitor"}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                      <span className="font-semibold text-slate-900 dark:text-white">{selectedMessage.name}</span>
                      <span>&bull;</span>
                      <a
                        href={`mailto:${selectedMessage.email}`}
                        className="text-emerald-600 dark:text-emerald-400 hover:underline"
                      >
                        {selectedMessage.email}
                      </a>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1">
                      Received: {new Date(selectedMessage.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      if (window.confirm("Delete this message?")) {
                        deleteInboxMessage(selectedMessage.id);
                        setSelectedId(null);
                      }
                    }}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                    title="Delete message"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Message Body */}
                <div className="py-2">
                  <p className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                    {selectedMessage.message}
                  </p>
                </div>

                {/* Reply Action */}
                <div className="pt-4 border-t border-slate-100 dark:border-obsidian-800 flex items-center justify-between">
                  <a
                    href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(
                      selectedMessage.subject || "Your message"
                    )}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-sm transition-all"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Reply via Email</span>
                  </a>

                  <span className="text-[10px] text-slate-400 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-emerald-500" />
                    <span>Stored in browser memory</span>
                  </span>
                </div>
              </div>
            ) : (
              <div className="p-12 text-center rounded-2xl bg-white dark:bg-obsidian-850 border border-slate-200 dark:border-obsidian-750 text-slate-400 text-xs">
                Select a message from the left to view details.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
