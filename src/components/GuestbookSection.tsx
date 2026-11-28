"use client";

import React, { useState, useEffect } from "react";
import { useGame } from "@/context/GameContext";
import { sound } from "@/lib/sound";
import { GuestbookEntry } from "@/lib/db";
import {
  Sparkles,
  Send,
  Heart,
  MessageSquare,
  Shield,
  UserCheck,
  RefreshCw,
} from "lucide-react";

const AVATAR_OPTIONS = ["🧙‍♂️", "🛡️", "🏹", "⚡", "🧝", "🤖", "🐉", "🗡️", "👾", "☕"];

export default function GuestbookSection() {
  const { completeGuestbookQuest, addXp } = useGame();
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [likedMap, setLikedMap] = useState<Record<number, boolean>>({});

  // Form states
  const [name, setName] = useState("");
  const [role, setRole] = useState("Fellow Adventurer");
  const [message, setMessage] = useState("");
  const [avatar, setAvatar] = useState("🧙‍♂️");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fetchEntries = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/guestbook");
      const data = await res.json();
      if (data.success && data.entries) {
        setEntries(data.entries);
      }
    } catch (err) {
      console.error("Failed to fetch guestbook:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setErrorMsg("Please provide your name and a message.");
      return;
    }

    try {
      setSubmitting(true);
      setErrorMsg(null);
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, role, message, avatar }),
      });

      const data = await res.json();
      if (data.success && data.entry) {
        sound.playCoin();
        setEntries((prev) => [data.entry, ...prev]);
        setMessage("");
        completeGuestbookQuest();
        addXp(30, "Inscribed your mark into the database");
      } else {
        setErrorMsg(data.error || "Failed to save entry");
      }
    } catch (err) {
      console.error("Guestbook submission error:", err);
      setErrorMsg("Database connection interrupted");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLike = async (entryId: number) => {
    if (likedMap[entryId]) return;
    sound.playClick();

    // Optimistic UI update
    setLikedMap((prev) => ({ ...prev, [entryId]: true }));
    setEntries((prev) =>
      prev.map((e) => (e.id === entryId ? { ...e, likes: e.likes + 1 } : e))
    );

    try {
      await fetch(`/api/guestbook/${entryId}/like`, { method: "POST" });
      addXp(5, "Cheered a fellow traveler");
    } catch (err) {
      console.error("Error liking entry:", err);
    }
  };

  return (
    <section id="guestbook" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest flex items-center gap-1.5 mb-1">
            <Sparkles className="w-4 h-4" />
            <span>SQLITE DATABASE ADVENTURER LOG</span>
          </div>
          <h2 className="text-3xl font-black font-mono tracking-tight text-white">
            ADVENTURER&apos;S <span className="text-amber-400">LOGBOOK</span>
          </h2>
          <p className="text-slate-400 text-sm mt-1 max-w-xl">
            Inscribe your name and thoughts into the persistent database scroll. Completing this grants +120 XP and completes the quest!
          </p>
        </div>

        <button
          onClick={() => {
            sound.playClick();
            fetchEntries();
          }}
          className="self-start md:self-auto px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900 text-slate-400 hover:text-white font-mono text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh Database</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Column (5 cols) */}
        <div className="lg:col-span-5 rounded-xl border border-amber-500/30 bg-slate-900/80 backdrop-blur-md p-6 shadow-xl">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-800">
            <span className="text-xl">📜</span>
            <div>
              <h3 className="font-mono font-bold text-sm text-white">
                Inscribe Your Mark
              </h3>
              <p className="text-[11px] font-mono text-slate-400">
                Saved directly to local SQLite database table
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
            {errorMsg && (
              <div className="p-2.5 rounded bg-red-950/60 border border-red-500/40 text-red-300 text-xs">
                {errorMsg}
              </div>
            )}

            {/* Avatar Selection */}
            <div>
              <label className="block text-[11px] uppercase text-slate-400 mb-1.5">
                Choose Adventurer Crest
              </label>
              <div className="flex flex-wrap gap-1.5">
                {AVATAR_OPTIONS.map((av) => (
                  <button
                    key={av}
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setAvatar(av);
                    }}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-base transition-transform ${
                      avatar === av
                        ? "bg-amber-500/20 border-2 border-amber-400 scale-110 shadow-sm"
                        : "bg-slate-950 border border-slate-800 hover:border-slate-700 hover:scale-105"
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="block text-[11px] uppercase text-slate-400 mb-1">
                Adventurer Name / Handle
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. GandalfTheDev"
                maxLength={50}
                required
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-400 transition-colors"
              />
            </div>

            {/* Title / Role */}
            <div>
              <label className="block text-[11px] uppercase text-slate-400 mb-1">
                Guild Title / Occupation
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Senior Tech Lead, Recruiter, Student"
                maxLength={50}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-400 transition-colors"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-[11px] uppercase text-slate-400 mb-1">
                Message / Scroll Inscription
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                placeholder="Leave feedback, greetings, or raid party invitation..."
                maxLength={300}
                required
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-400 transition-colors resize-none"
              />
              <div className="text-right text-[10px] text-slate-500 mt-1">
                {message.length} / 300
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all cursor-pointer disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{submitting ? "Inscribing Scroll..." : "Sign Guestbook (+120 XP)"}</span>
            </button>
          </form>
        </div>

        {/* Entries Column (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          {loading ? (
            <div className="p-8 text-center font-mono text-xs text-slate-500 border border-slate-800 rounded-xl bg-slate-900/40">
              Summoning records from SQLite database...
            </div>
          ) : entries.length === 0 ? (
            <div className="p-8 text-center font-mono text-xs text-slate-500 border border-slate-800 rounded-xl bg-slate-900/40">
              The scroll is blank. Be the first hero to inscribe your name!
            </div>
          ) : (
            entries.map((entry) => (
              <div
                key={entry.id}
                className="p-4 rounded-xl border border-slate-800/80 bg-slate-900/60 backdrop-blur-sm hover:border-amber-500/30 transition-all flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-xl flex-shrink-0 shadow-sm">
                  {entry.avatar}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2 truncate">
                      <span className="font-mono font-bold text-xs text-white truncate">
                        {entry.name}
                      </span>
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-800 text-amber-400 border border-slate-700 truncate">
                        {entry.role}
                      </span>
                    </div>

                    {/* Like button */}
                    <button
                      onClick={() => handleLike(entry.id)}
                      className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                        likedMap[entry.id]
                          ? "bg-red-500/20 text-red-300 border border-red-500/40"
                          : "bg-slate-800/80 hover:bg-slate-800 text-slate-400 hover:text-red-400 border border-slate-700/60"
                      }`}
                      title="Cheer Adventurer"
                    >
                      <Heart
                        className={`w-3 h-3 ${
                          likedMap[entry.id] ? "fill-red-400 text-red-400" : ""
                        }`}
                      />
                      <span>{entry.likes}</span>
                    </button>
                  </div>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-1.5 break-words">
                    {entry.message}
                  </p>

                  <div className="text-[10px] font-mono text-slate-500">
                    {new Date(entry.created_at).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
