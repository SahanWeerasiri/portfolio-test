"use client";

import React from "react";
import { useGame } from "@/context/GameContext";
import { sound } from "@/lib/sound";
import {
  Scroll,
  X,
  CheckCircle2,
  Sparkles,
  Coins,
  Award,
  Zap,
} from "lucide-react";

interface GlobalHUDModalsProps {
  questLogOpen: boolean;
  onCloseQuestLog: () => void;
}

export default function GlobalHUDModals({
  questLogOpen,
  onCloseQuestLog,
}: GlobalHUDModalsProps) {
  const {
    quests,
    toasts,
    dismissToast,
    level,
    heroClass,
    showLevelUpModal,
    closeLevelUpModal,
    scanlines,
  } = useGame();

  return (
    <>
      {/* CRT Scanline Overlay if enabled */}
      {scanlines && (
        <div className="fixed inset-0 pointer-events-none z-50 scanlines-overlay opacity-70" />
      )}

      {/* Floating Toast Notifications (Bottom Right) */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start gap-3 p-3.5 rounded-xl border border-amber-500/40 bg-slate-900/95 backdrop-blur-md shadow-2xl animate-float transition-all"
          >
            <span className="text-xl">
              {toast.type === "xp"
                ? "⚡"
                : toast.type === "quest"
                ? "⚔️"
                : toast.type === "level"
                ? "👑"
                : toast.type === "secret"
                ? "🔮"
                : "✨"}
            </span>
            <div className="flex-1 min-w-0 font-mono">
              <div className="text-xs font-bold text-amber-300 truncate">
                {toast.title}
              </div>
              <div className="text-[11px] text-slate-300 leading-snug">
                {toast.message}
              </div>
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              className="text-slate-500 hover:text-white p-0.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Quest Log Modal */}
      {questLogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-xl rounded-xl border border-purple-500/50 bg-slate-900 p-6 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => {
                sound.playClick();
                onCloseQuestLog();
              }}
              className="absolute top-4 right-4 p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              <Scroll className="w-5 h-5 text-purple-400" />
              <h3 className="text-xl font-bold font-mono text-white">
                ADVENTURER QUEST LOG
              </h3>
            </div>

            <p className="text-xs font-mono text-slate-400">
              Complete quests across the portfolio realm to earn experience points (XP) and gold coins!
            </p>

            <div className="space-y-3 pt-2">
              {quests.map((q) => {
                const percent = Math.min(100, Math.round((q.progress / q.maxProgress) * 100));
                return (
                  <div
                    key={q.id}
                    className={`p-3.5 rounded-lg border transition-all ${
                      q.completed
                        ? "bg-purple-950/20 border-emerald-500/40 text-emerald-300"
                        : "bg-slate-950/60 border-slate-800 text-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        {q.completed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <div className="w-4 h-4 rounded-full border border-slate-600 flex items-center justify-center text-[9px] font-mono text-slate-500">
                            •
                          </div>
                        )}
                        <span className="font-mono font-bold text-xs text-white">
                          {q.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-[11px] font-mono">
                        <span className="text-amber-400">+{q.xpReward} XP</span>
                        <span className="text-yellow-400 flex items-center gap-0.5">
                          +{q.goldReward} <Coins className="w-3 h-3 inline" />
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 mb-2">{q.description}</p>

                    {/* Progress Bar */}
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            q.completed ? "bg-emerald-400" : "bg-purple-400"
                          }`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 min-w-[50px] text-right">
                        {q.progress} / {q.maxProgress}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Level-Up Modal */}
      {showLevelUpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-md rounded-2xl border-2 border-amber-400 bg-slate-900 p-8 shadow-[0_0_50px_rgba(245,158,11,0.5)] text-center space-y-4">
            <div className="text-5xl animate-bounce">👑</div>

            <div className="inline-block px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-mono font-bold border border-amber-400/40">
              VICTORY CELEBRATION
            </div>

            <h2 className="text-3xl font-black font-mono text-white tracking-wider">
              LEVEL UP!
            </h2>

            <p className="text-sm font-mono text-amber-300">
              You have attained <span className="font-bold underline">Level {level}</span> as a {heroClass}!
            </p>

            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-xs font-mono text-slate-300 space-y-2 text-left">
              <div className="text-emerald-400 font-bold">✓ +20 Base Mana Capacity</div>
              <div className="text-emerald-400 font-bold">✓ +15 Spell Potency</div>
              <div className="text-emerald-400 font-bold">✓ Hall of Fame Title Upgrade</div>
            </div>

            <button
              onClick={() => {
                sound.playCoin();
                closeLevelUpModal();
              }}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-mono text-xs font-black uppercase tracking-wider shadow-lg transition-all cursor-pointer"
            >
              CLAIM REWARDS & CONTINUE QUEST
            </button>
          </div>
        </div>
      )}
    </>
  );
}
