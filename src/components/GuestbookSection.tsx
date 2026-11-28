"use client";

import React, { useState, useEffect } from "react";
import { useGame } from "@/context/GameContext";
import { sound } from "@/lib/sound";
import {
  Sparkles,
  Send,
  Heart,
  RefreshCw,
} from "lucide-react";

export interface GuestbookEntry {
  id: number;
  name: string;
  role: string;
  message: string;
  avatar: string;
  likes: number;
  created_at: string;
}

const INITIAL_GUESTBOOK_ENTRIES: GuestbookEntry[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Senior Tech Lead",
    message: "Inspected the architecture dungeon. Impressive spellcraft and clean code!",
    avatar: "🛡️",
    likes: 12,
    created_at: "Nov 20, 2026",
  },
  {
    id: 2,
    name: "Elena Rostova",
    role: "AI Researcher",
    message: "The interactive skill tree is legendary! Awesome projects and super responsive.",
    avatar: "⚡",
    likes: 8,
    created_at: "Nov 22, 2026",
  },
  {
    id: 3,
    name: "Marcus Cole",
    role: "Guild Master (Recruiter)",
    message: "Sent a raven for a Full-Stack quest raid! Let's connect soon.",
    avatar: "🏹",
    likes: 15,
    created_at: "Nov 25, 2026",
  },
];

const AVATAR_OPTIONS = ["🧙‍♂️", "🛡️", "🏹", "⚡", "🧝", "🤖", "🐉", "🗡️", "👾", "☕"];

export default function GuestbookSection() {
  const { completeGuestbookQuest, addXp } = useGame();
  const [entries, setEntries] = useState<GuestbookEntry[]>(INITIAL_GUESTBOOK_ENTRIES);
  const [submitting, setSubmitting] = useState(false);
  const [likedMap, setLikedMap] = useState<Record<number, boolean>>({});

  // Form states
  const [name, setName] = useState("");
  const [role, setRole] = useState("Fellow Adventurer");
  const [message, setMessage] = useState("");
  const [avatar, setAvatar] = useState("🧙‍♂️");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Load from localStorage on client mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("adventurer_guestbook_entries");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setEntries(parsed);
          }
        } catch {
          // ignore parsing error
        }
      }
      const storedLikes = localStorage.getItem("adventurer_guestbook_likes");
      if (storedLikes) {
        try {
          setLikedMap(JSON.parse(storedLikes));
        } catch {
          // ignore
        }
      }
    }
  }, []);

  const handleResetLog = () => {
    sound.playClick();
    setEntries(INITIAL_GUESTBOOK_ENTRIES);
    if (typeof window !== "undefined") {
      localStorage.setItem("adventurer_guestbook_entries", JSON.stringify(INITIAL_GUESTBOOK_ENTRIES));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setErrorMsg("Please provide your name and a message.");
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);

    const newEntry: GuestbookEntry = {
      id: Date.now(),
      name: name.trim().slice(0, 50),
      role: (role.trim() || "Novice Adventurer").slice(0, 50),
      message: message.trim().slice(0, 300),
      avatar,
      likes: 0,
      created_at: "Just now",
    };

    const updated = [newEntry, ...entries];
    setEntries(updated);

    if (typeof window !== "undefined") {
      localStorage.setItem("adventurer_guestbook_entries", JSON.stringify(updated));
    }

    sound.playCoin();
    setMessage("");
    completeGuestbookQuest();
    addXp(30, "Inscribed your mark into the adventurer's log");
    setSubmitting(false);
  };

  const handleLike = (entryId: number) => {
    if (likedMap[entryId]) return;
    sound.playClick();

    const updatedLikes = { ...likedMap, [entryId]: true };
    setLikedMap(updatedLikes);

    const updatedEntries = entries.map((e) =>
      e.id === entryId ? { ...e, likes: e.likes + 1 } : e
    );
    setEntries(updatedEntries);

    if (typeof window !== "undefined") {
      localStorage.setItem("adventurer_guestbook_entries", JSON.stringify(updatedEntries));
      localStorage.setItem("adventurer_guestbook_likes", JSON.stringify(updatedLikes));
    }

    addXp(5, "Cheered a fellow traveler");
  };

  return (
    <section id="guestbook" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest flex items-center gap-1.5 mb-1">
            <Sparkles className="w-4 h-4" />
            <span>ADVENTURER&apos;S CHRONICLE SCROLL</span>
          </div>
          <h2 className="text-3xl font-black font-mono tracking-tight text-white">
            ADVENTURER&apos;S <span className="text-amber-400">LOGBOOK</span>
          </h2>
          <p className="text-slate-400 text-sm mt-1 max-w-xl">
            Inscribe your name and thoughts into the chronicle scroll. Completing this grants +120 XP and completes the quest!
          </p>
        </div>

        <button
          onClick={handleResetLog}
          className="self-start md:self-auto px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900 text-slate-400 hover:text-white font-mono text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          title="Reset to initial entries"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Log</span>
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
                Stored in client-side adventurer journal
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
          {entries.length === 0 ? (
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
                    {entry.created_at}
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
