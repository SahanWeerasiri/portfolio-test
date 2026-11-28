"use client";

import React, { useState } from "react";
import { useGame } from "@/context/GameContext";
import { sound } from "@/lib/sound";
import {
  Zap,
  Flame,
  Shield,
  Eye,
  Sparkles,
  BookOpen,
  Code2,
  Cpu,
  Layers,
  Database,
} from "lucide-react";

interface SpellSkill {
  id: string;
  name: string;
  school: "Frontend" | "Backend" | "Data & Cloud" | "Architecture";
  mastery: number; // 0-100%
  manaCost: number;
  incantation: string;
  perk: string;
  icon: string;
}

const SPELLS: SpellSkill[] = [
  // Frontend
  {
    id: "spell_nextjs",
    name: "Next.js 16 & React 19",
    school: "Frontend",
    mastery: 98,
    manaCost: 25,
    incantation: "npx create-next-app --app-router",
    perk: "+99 PageSpeed, Server Components, Streaming SSR",
    icon: "⚡",
  },
  {
    id: "spell_typescript",
    name: "TypeScript 5",
    school: "Frontend",
    mastery: 96,
    manaCost: 15,
    incantation: "type StrictSpell<T> = T extends Bug ? never : T",
    perk: "Zero runtime null pointers, compile-time invulnerability",
    icon: "🛡️",
  },
  {
    id: "spell_tailwind",
    name: "Tailwind CSS v4",
    school: "Frontend",
    mastery: 95,
    manaCost: 10,
    incantation: "@import 'tailwindcss'; @theme inline",
    perk: "Rapid responsive styling with zero CSS bloat",
    icon: "🎨",
  },
  // Backend
  {
    id: "spell_node",
    name: "Node.js & Express / Nest",
    school: "Backend",
    mastery: 94,
    manaCost: 35,
    incantation: "cluster.fork() -> eventLoop.poll()",
    perk: "Non-blocking high-throughput event loops",
    icon: "🌐",
  },
  {
    id: "spell_python",
    name: "Python & FastAPI",
    school: "Backend",
    mastery: 90,
    manaCost: 30,
    incantation: "async def cast_inference(prompt: str) -> Stream",
    perk: "Pydantic type safety and fast ML/AI model serving",
    icon: "🐍",
  },
  {
    id: "spell_websockets",
    name: "Realtime WebSockets",
    school: "Backend",
    mastery: 92,
    manaCost: 40,
    incantation: "ws.on('message', broadcastPayload)",
    perk: "Sub-16ms multiplayer state syncing",
    icon: "📡",
  },
  // Data & Cloud
  {
    id: "spell_sqlite",
    name: "SQLite & Better-SQLite3",
    school: "Data & Cloud",
    mastery: 95,
    manaCost: 20,
    incantation: "PRAGMA journal_mode = WAL; SELECT * FROM victory",
    perk: "Zero-latency local embedded relational engine",
    icon: "💾",
  },
  {
    id: "spell_postgres",
    name: "PostgreSQL & Prisma / Drizzle",
    school: "Data & Cloud",
    mastery: 92,
    manaCost: 35,
    incantation: "EXPLAIN ANALYZE SELECT * FROM quests",
    perk: "ACID reliability, pgvector similarity search, indexing",
    icon: "🐘",
  },
  {
    id: "spell_docker",
    name: "Docker & Containerization",
    school: "Data & Cloud",
    mastery: 89,
    manaCost: 25,
    incantation: "docker build -t guild/archmage:latest .",
    perk: "Reproducible builds and portable microservice fleets",
    icon: "🐳",
  },
  // Architecture
  {
    id: "spell_system_design",
    name: "Distributed System Design",
    school: "Architecture",
    mastery: 93,
    manaCost: 50,
    incantation: "CAP_Theorem.choose([Consistency, Partition_Tolerance])",
    perk: "Fault tolerance, horizontal scalability, zero single point of failure",
    icon: "🏛️",
  },
  {
    id: "spell_observability",
    name: "Observability & Chaos Testing",
    school: "Architecture",
    mastery: 88,
    manaCost: 30,
    incantation: "prometheus.counter.inc(); chaosMonkey.strike()",
    perk: "Full telemetry, automated anomaly alerts, resilient recovery",
    icon: "👁️",
  },
  {
    id: "spell_cicd",
    name: "CI/CD & Turbopack Tooling",
    school: "Architecture",
    mastery: 91,
    manaCost: 20,
    incantation: "turbo run build test --filter=...[origin/main]",
    perk: "Sub-2 minute deployment pipelines and instant Turbopack HMR",
    icon: "⚙️",
  },
];

export default function SkillsSection() {
  const { trackSkillInspect } = useGame();
  const [selectedSchool, setSelectedSchool] = useState<string>("All");
  const [activeSpell, setActiveSpell] = useState<SpellSkill | null>(SPELLS[0]);

  const filteredSpells = selectedSchool === "All"
    ? SPELLS
    : SPELLS.filter((s) => s.school === selectedSchool);

  const handleSpellClick = (spell: SpellSkill) => {
    sound.playZap();
    trackSkillInspect(spell.id);
    setActiveSpell(spell);
  };

  return (
    <section id="skills" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-widest flex items-center gap-1.5 mb-1">
            <Zap className="w-4 h-4" />
            <span>ARCANE SPELLBOOK & TECH TREES</span>
          </div>
          <h2 className="text-3xl font-black font-mono tracking-tight text-white">
            SKILL <span className="text-cyan-400">SPELLBOOK</span>
          </h2>
          <p className="text-slate-400 text-sm mt-1 max-w-xl">
            Click spells to cast incantations, earn +10 XP, and unlock arcane potency attributes.
          </p>
        </div>

        {/* Filter schools */}
        <div className="flex flex-wrap gap-2 font-mono text-xs">
          {["All", "Frontend", "Backend", "Data & Cloud", "Architecture"].map((sch) => (
            <button
              key={sch}
              onClick={() => {
                sound.playClick();
                setSelectedSchool(sch);
              }}
              className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                selectedSchool === sch
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 font-bold shadow-[0_0_10px_rgba(6,182,212,0.3)]"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
              }`}
            >
              {sch}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Spell Grid (7 cols) */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {filteredSpells.map((spell) => {
            const isSelected = activeSpell?.id === spell.id;
            return (
              <button
                key={spell.id}
                onClick={() => handleSpellClick(spell)}
                className={`group relative p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? "bg-cyan-950/40 border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(6,182,212,0.3)] ring-1 ring-cyan-400"
                    : "bg-slate-900/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900 text-slate-300"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl filter drop-shadow">{spell.icon}</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-950/80 border border-slate-800 text-amber-400">
                    {spell.manaCost} MP
                  </span>
                </div>
                <div className="font-mono font-bold text-xs truncate mb-1 group-hover:text-cyan-300">
                  {spell.name}
                </div>
                {/* Mastery bar */}
                <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden mt-2">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400"
                    style={{ width: `${spell.mastery}%` }}
                  />
                </div>
                <div className="flex justify-between text-[9px] font-mono text-slate-400 mt-1">
                  <span>POTENCY</span>
                  <span className="text-emerald-400 font-bold">{spell.mastery}%</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Spell Tome (5 cols) */}
        <div className="lg:col-span-5">
          {activeSpell ? (
            <div className="rounded-xl border border-cyan-500/40 bg-slate-900/90 backdrop-blur-md p-5 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3 opacity-10 text-8xl pointer-events-none">
                {activeSpell.icon}
              </div>

              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  {activeSpell.school} SPELL
                </span>
                <span className="text-xs font-mono text-amber-400">
                  Cost: {activeSpell.manaCost} Mana
                </span>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{activeSpell.icon}</span>
                <div>
                  <h3 className="text-xl font-bold font-mono text-white">
                    {activeSpell.name}
                  </h3>
                  <div className="text-xs font-mono text-emerald-400">
                    Mastery: Rank V ({activeSpell.mastery}% Efficiency)
                  </div>
                </div>
              </div>

              <div className="space-y-3 font-mono text-xs">
                {/* Incantation snippet */}
                <div>
                  <div className="text-[10px] uppercase text-slate-500 mb-1 flex items-center gap-1">
                    <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Incantation (Syntax)</span>
                  </div>
                  <pre className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-cyan-300 overflow-x-auto text-[11px]">
                    <code>{activeSpell.incantation}</code>
                  </pre>
                </div>

                {/* Passive Perk */}
                <div>
                  <div className="text-[10px] uppercase text-slate-500 mb-1 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Enchanted Passive Benefit</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800 text-slate-300 text-[11px] leading-relaxed">
                    {activeSpell.perk}
                  </div>
                </div>

                <div className="pt-2 flex justify-between items-center text-[11px] text-slate-400">
                  <span>Spell Tier: Legendary</span>
                  <button
                    onClick={() => {
                      sound.playZap();
                      trackSkillInspect(activeSpell.id);
                    }}
                    className="px-3 py-1 rounded bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 font-bold border border-cyan-500/40 cursor-pointer transition-colors"
                  >
                    Cast Spell Again ⚡
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-800 p-8 text-center text-slate-500 font-mono text-xs">
              Select a spell above to inspect arcane properties
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
