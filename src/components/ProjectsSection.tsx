"use client";

import React, { useState } from "react";
import { useGame } from "@/context/GameContext";
import { sound } from "@/lib/sound";
import {
  Swords,
  ExternalLink,
  Code2,
  Star,
  CheckCircle2,
  X,
  Sparkles,
  Layers,
  Zap,
} from "lucide-react";

export interface Project {
  id: string;
  title: string;
  boss: string;
  difficulty: number;
  category: "Fullstack" | "AI & Cloud" | "Realtime";
  summary: string;
  loot: string[];
  metrics: string;
  demoUrl: string;
  githubUrl: string;
  architectureDetails: string;
  tactics: string[];
}

const PROJECTS: Project[] = [
  {
    id: "proj_cloudscale",
    title: "AuraStream Cloud",
    boss: "Distributed Latency Dragon",
    difficulty: 5,
    category: "Fullstack",
    summary: "High-concurrency streaming platform with sub-80ms edge video chunk routing, automated transcription, and real-time canvas collaboration.",
    loot: ["Next.js 16", "TypeScript", "Tailwind CSS", "SQLite", "Redis", "WebRTC"],
    metrics: "120,000+ Active Adventurers | 99.99% Uptime",
    demoUrl: "https://example.com/aurastream",
    githubUrl: "https://github.com/example/aurastream",
    architectureDetails: "Engineered distributed edge routing with WebSockets and Redis Pub/Sub. Implemented optimistic UI updates and local SQLite cache hydration for near-instant rendering.",
    tactics: [
      "Optimized payload sizes by 64% with streaming JSON serialization",
      "Slain the Cache-Invalidation demon using deterministic tag hashing",
      "Deployed automated end-to-end chaos testing pipelines",
    ],
  },
  {
    id: "proj_agentforge",
    title: "AgentForge Studio",
    boss: "The Hallucination Behemoth",
    difficulty: 4,
    category: "AI & Cloud",
    summary: "Visual node-based agent orchestration canvas that compiles interactive multi-agent graphs into executable serverless state machines.",
    loot: ["React 19", "Next.js", "Python FastApi", "Vector DB", "Docker", "Tailwind"],
    metrics: "3.5M Workflow Executions | 420 Guilds Onboarded",
    demoUrl: "https://example.com/agentforge",
    githubUrl: "https://github.com/example/agentforge",
    architectureDetails: "Created a declarative graph compiler converting React Flow nodes into typed DAG executions with automatic retry backoffs and token-budget monitoring.",
    tactics: [
      "Reduced token expenditure by 38% with context pruning spells",
      "Integrated real-time streaming tokens through Server-Sent Events",
      "Designed sandboxed code evaluation container workers",
    ],
  },
  {
    id: "proj_chronodb",
    title: "ChronoDB Engine",
    boss: "The Legacy Monolith",
    difficulty: 5,
    category: "Fullstack",
    summary: "Time-series analytics dashboard with custom query planner, responsive visual charts, and embedded zero-dependency SQLite snapshotting.",
    loot: ["TypeScript", "Node.js", "Better-SQLite3", "Tailwind CSS", "Turbopack"],
    metrics: "250K Writes/sec | Sub-10ms P99 Queries",
    demoUrl: "https://example.com/chronodb",
    githubUrl: "https://github.com/example/chronodb",
    architectureDetails: "Constructed memory-efficient circular ring buffers and memory-mapped SQLite storage for lightning fast local data querying.",
    tactics: [
      "Transmuted heavy SQL joins into indexed zero-copy in-memory lookups",
      "Implemented delta-compression for historical time snapshots",
      "Added zero-overhead live observability metrics endpoint",
    ],
  },
  {
    id: "proj_pixelarena",
    title: "PixelArena 64",
    boss: "The Desync Golem",
    difficulty: 4,
    category: "Realtime",
    summary: "Multiplayer retro browser gaming tournament arena with client-side physics prediction, WebSockets lobbies, and high-score verification.",
    loot: ["Next.js", "HTML5 Canvas", "WebSockets", "Web Audio API", "Tailwind"],
    metrics: "50,000+ Matchups Fought | 16ms Tick Rate",
    demoUrl: "https://example.com/pixelarena",
    githubUrl: "https://github.com/example/pixelarena",
    architectureDetails: "Built deterministic lockstep state synchronization over WebSockets with client-side rollback to mask lag spikes up to 180ms.",
    tactics: [
      "Procedural sound synthesizer built purely using the Web Audio API",
      "Spatial hashing for 60 FPS sprite collision calculations",
      "Tamper-proof score validation via cryptographic replay hashes",
    ],
  },
];

export default function ProjectsSection() {
  const { trackProjectInspect } = useGame();
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const filteredProjects = selectedFilter === "All"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === selectedFilter);

  const handleInspect = (project: Project) => {
    sound.playClick();
    trackProjectInspect(project.id);
    setActiveModalProject(project);
  };

  return (
    <section id="projects" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="text-xs font-mono text-amber-400 font-bold uppercase tracking-widest flex items-center gap-1.5 mb-1">
            <Swords className="w-4 h-4" />
            <span>CONQUERED DUNGEONS & RAID LOGS</span>
          </div>
          <h2 className="text-3xl font-black font-mono tracking-tight text-white">
            FEATURED <span className="text-amber-400">PROJECTS</span>
          </h2>
          <p className="text-slate-400 text-sm mt-1 max-w-xl">
            Each project is a vanquished engineering trial. Click <span className="text-amber-300 font-bold">&quot;Inspect Dungeon&quot;</span> to earn +15 XP and unlock architecture scrolls.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 font-mono text-xs">
          {["All", "Fullstack", "AI & Cloud", "Realtime"].map((cat) => (
            <button
              key={cat}
              onClick={() => {
                sound.playClick();
                setSelectedFilter(cat);
              }}
              className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                selectedFilter === cat
                  ? "bg-amber-500/20 border-amber-400 text-amber-300 font-bold shadow-[0_0_10px_rgba(245,158,11,0.3)]"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="group relative rounded-xl border border-slate-800 hover:border-amber-500/50 bg-slate-900/60 hover:bg-slate-900/90 backdrop-blur-sm p-6 transition-all duration-300 flex flex-col justify-between shadow-lg hover:shadow-amber-500/10"
          >
            <div>
              {/* Top metadata */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-slate-800 text-amber-400 border border-slate-700">
                  {project.category}
                </span>

                {/* Difficulty Stars */}
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`w-3.5 h-3.5 ${
                        idx < project.difficulty
                          ? "text-amber-400 fill-amber-400"
                          : "text-slate-700"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Title & Boss */}
              <h3 className="text-xl font-bold font-mono text-white group-hover:text-amber-300 transition-colors">
                {project.title}
              </h3>
              <div className="text-xs font-mono text-red-400/90 mb-3 flex items-center gap-1">
                <span>Vanquished Boss:</span>
                <span className="font-bold text-red-300">{project.boss}</span>
              </div>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
                {project.summary}
              </p>

              {/* Metrics Badge */}
              <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 mb-4 font-mono text-xs text-emerald-400 flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="truncate">{project.metrics}</span>
              </div>

              {/* Tech Stack Loot Drops */}
              <div className="space-y-1 mb-6">
                <div className="text-[10px] font-mono uppercase text-slate-500 tracking-wider">
                  Loot Drops (Tech Stack)
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.loot.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 text-[11px] font-mono border border-slate-700/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-800/80 gap-2">
              <button
                onClick={() => handleInspect(project)}
                className="px-3.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Inspect Dungeon (+15 XP)</span>
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => sound.playClick()}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                  title="View Source Repository"
                >
                  <Code2 className="w-4 h-4" />
                </a>
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => sound.playClick()}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 hover:text-amber-300 transition-colors"
                  title="Open Live Realm"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Inspect Project Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl rounded-xl border border-amber-500/50 bg-slate-900 p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => {
                sound.playClick();
                setActiveModalProject(null);
              }}
              className="absolute top-4 right-4 p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-xs font-mono font-bold border border-amber-500/30">
                DUNGEON SCROLL
              </span>
              <span className="text-xs font-mono text-slate-400">{activeModalProject.category}</span>
            </div>

            <h3 className="text-2xl font-bold font-mono text-white">
              {activeModalProject.title}
            </h3>

            <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/30 font-mono text-xs text-red-300 flex items-center gap-2">
              <Swords className="w-4 h-4 flex-shrink-0 text-red-400" />
              <span>Boss Defeated: <strong>{activeModalProject.boss}</strong> (Difficulty: {activeModalProject.difficulty}/5)</span>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 flex items-center gap-1.5 font-bold">
                <Layers className="w-3.5 h-3.5" /> Architecture & Spellcraft
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                {activeModalProject.architectureDetails}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" /> Combat Tactics & Victories
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300 font-mono">
                {activeModalProject.tactics.map((tactic, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-slate-950/40 p-2 rounded border border-slate-800/80">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>{tactic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
              <a
                href={activeModalProject.demoUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playCoin()}
                className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono text-xs font-bold transition-colors inline-flex items-center gap-1.5"
              >
                <span>Launch Realm</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
