"use client";

import React, { useEffect, useState } from "react";
import { useGame } from "@/context/GameContext";
import { sound } from "@/lib/sound";
import {
  Sparkles,
  Terminal,
  Swords,
  Gamepad2,
  Flame,
  Globe,
  Coffee,
  Activity,
} from "lucide-react";

export default function HeroSection() {
  const { addXp, triggerSecretFound, quests } = useGame();
  const [globalStats, setGlobalStats] = useState({
    visitors: 1337,
    quests_completed: 420,
    bugs_slashed: 2048,
  });

  const [secretClicked, setSecretClicked] = useState(false);

  useEffect(() => {
    // Client-side static stats storage
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("portfolio_hero_stats");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          const nextCount = (parsed.visitors || 1337) + 1;
          const updated = { ...parsed, visitors: nextCount };
          setGlobalStats(updated);
          localStorage.setItem("portfolio_hero_stats", JSON.stringify(updated));
        } catch {
          // fallback safe
        }
      } else {
        const initial = { visitors: 1338, quests_completed: 420, bugs_slashed: 2048 };
        setGlobalStats(initial);
        localStorage.setItem("portfolio_hero_stats", JSON.stringify(initial));
      }
    }
  }, []);

  const handleSecretRune = () => {
    if (!secretClicked) {
      setSecretClicked(true);
      triggerSecretFound();
    } else {
      sound.playClick();
      addXp(5, "Pondered the ancient secret orb");
    }
  };

  const isSecretDone = quests.find((q) => q.id === "secret_orb")?.completed;

  return (
    <section className="relative pt-12 pb-16 px-4 sm:px-6 max-w-7xl mx-auto overflow-hidden">
      {/* Background ambient grid and glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-96 bg-gradient-to-b from-amber-500/10 via-purple-500/5 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Adventurer Bio & CTA (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 font-mono text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>AVAILABLE FOR EPIC GUILD RAIDS & FULL-STACK ROLES</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-mono tracking-tight text-white">
              ALEX <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500">VANCE</span>
            </h1>
            <p className="text-sm sm:text-base font-mono text-amber-400/90 flex items-center gap-2">
              <span className="text-purple-400">class</span>: <span className="text-white">&apos;Staff Full-Stack Architect&apos;</span>
              <span className="text-slate-600">|</span>
              <span className="text-cyan-400">level</span>: <span className="text-emerald-400">28</span>
            </p>
          </div>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Welcome to my interactive domain. I transmute complex systems into resilient, high-speed digital products. Specializing in Next.js, distributed frontends, TypeScript spells, and modern web alchemy.
          </p>

          {/* Action Quests CTA Buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              onClick={() => sound.playClick()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-mono text-xs font-bold transition-all shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:shadow-[0_0_25px_rgba(245,158,11,0.5)] cursor-pointer"
            >
              <Swords className="w-4 h-4" />
              <span>EXPLORE DUNGEONS (PROJECTS)</span>
            </a>

            <a
              href="#arcade"
              onClick={() => sound.playClick()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-purple-500/40 bg-purple-950/40 hover:bg-purple-900/40 text-purple-200 font-mono text-xs font-bold transition-all hover:border-purple-400 cursor-pointer shadow-sm"
            >
              <Gamepad2 className="w-4 h-4 text-purple-400" />
              <span>PLAY BUG SLASHER</span>
            </a>

            <a
              href="#guestbook"
              onClick={() => sound.playClick()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-slate-300 font-mono text-xs transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>SIGN ADVENTURER LOG</span>
            </a>
          </div>

          {/* Live Global Database Stats */}
          <div className="pt-4 grid grid-cols-3 gap-3 border-t border-slate-800/80">
            <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-center">
              <div className="text-xs font-mono text-slate-400 flex items-center justify-center gap-1 mb-1">
                <Globe className="w-3.5 h-3.5 text-cyan-400" />
                <span>TRAVELERS</span>
              </div>
              <div className="text-lg font-mono font-bold text-cyan-300">{globalStats.visitors.toLocaleString()}</div>
            </div>

            <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-center">
              <div className="text-xs font-mono text-slate-400 flex items-center justify-center gap-1 mb-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>QUESTS WON</span>
              </div>
              <div className="text-lg font-mono font-bold text-amber-300">{globalStats.quests_completed.toLocaleString()}</div>
            </div>

            <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-center">
              <div className="text-xs font-mono text-slate-400 flex items-center justify-center gap-1 mb-1">
                <Flame className="w-3.5 h-3.5 text-red-400" />
                <span>BUGS SLAIN</span>
              </div>
              <div className="text-lg font-mono font-bold text-red-300">{globalStats.bugs_slashed.toLocaleString()}</div>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Character Sheet & Equipment (5 cols) */}
        <div className="lg:col-span-5">
          <div className="relative rounded-xl border border-amber-500/30 bg-slate-900/80 backdrop-blur-md p-5 shadow-2xl">
            {/* Header Badge */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-xs font-mono text-slate-400 ml-2 font-bold">CHARACTER_STATS.JSON</span>
              </div>

              {/* Secret Rune Easter Egg Button */}
              <button
                onClick={handleSecretRune}
                className={`p-1.5 rounded-md border text-xs transition-all ${
                  isSecretDone
                    ? "bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.6)]"
                    : "bg-slate-800/80 border-purple-500/40 text-purple-400 hover:border-amber-400 hover:text-amber-300 animate-pulse"
                }`}
                title="Ancient Rune of Debugging (Click to inspect)"
              >
                🔮
              </button>
            </div>

            {/* Vital Bars: HP and Mana */}
            <div className="py-4 space-y-3 font-mono text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-red-400 flex items-center gap-1 font-bold">
                    <Coffee className="w-3.5 h-3.5" /> HP (Espresso Reserve)
                  </span>
                  <span className="text-slate-300">100 / 100</span>
                </div>
                <div className="h-2 rounded bg-slate-800 border border-red-500/30 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-red-600 to-red-400 w-full" />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-cyan-400 flex items-center gap-1 font-bold">
                    <Activity className="w-3.5 h-3.5" /> MP (Clean Code Mana)
                  </span>
                  <span className="text-slate-300">850 / 850</span>
                </div>
                <div className="h-2 rounded bg-slate-800 border border-cyan-500/30 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 w-full" />
                </div>
              </div>
            </div>

            {/* Attributes Grid */}
            <div className="grid grid-cols-2 gap-2.5 py-3 border-y border-slate-800 font-mono text-xs">
              <div className="p-2 rounded bg-slate-950/60 border border-slate-800/90 flex justify-between items-center">
                <span className="text-slate-400">STR (System Design)</span>
                <span className="text-amber-400 font-bold">95</span>
              </div>
              <div className="p-2 rounded bg-slate-950/60 border border-slate-800/90 flex justify-between items-center">
                <span className="text-slate-400">AGI (Page Speed)</span>
                <span className="text-emerald-400 font-bold">99</span>
              </div>
              <div className="p-2 rounded bg-slate-950/60 border border-slate-800/90 flex justify-between items-center">
                <span className="text-slate-400">INT (TypeScript/AI)</span>
                <span className="text-cyan-400 font-bold">97</span>
              </div>
              <div className="p-2 rounded bg-slate-950/60 border border-slate-800/90 flex justify-between items-center">
                <span className="text-slate-400">DEF (Test Coverage)</span>
                <span className="text-purple-400 font-bold">92%</span>
              </div>
            </div>

            {/* Hero Loadout / Gear */}
            <div className="pt-3 space-y-2 font-mono text-xs">
              <div className="text-[10px] uppercase tracking-wider text-slate-500">Legendary Equipment</div>
              <div className="flex items-center gap-2 text-slate-300 text-[11px]">
                <span className="text-amber-400 font-bold">⚔️ Weapon:</span>
                <span className="truncate">Custom 65% Mechanical Keeb (Cherry MX Brown)</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300 text-[11px]">
                <span className="text-cyan-400 font-bold">📖 Grimoire:</span>
                <span className="truncate">Next.js 16 + React 19 App Router Scrolls</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300 text-[11px]">
                <span className="text-purple-400 font-bold">🛡️ Armor:</span>
                <span className="truncate">GORE-TEX Developer Hoodie of Focus</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
