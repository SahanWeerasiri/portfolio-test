"use client";

import React, { useState } from "react";
import { useGame, HeroClass } from "@/context/GameContext";
import { sound } from "@/lib/sound";
import {
  Volume2,
  VolumeX,
  Scroll,
  Coins,
  Shield,
  Zap,
  Swords,
  Sparkles,
  Monitor,
  Menu,
  X,
} from "lucide-react";

interface HUDProps {
  onOpenQuestLog: () => void;
}

const CLASS_INFO: Record<HeroClass, { icon: string; title: string; color: string }> = {
  "Fullstack Mage": { icon: "🧙‍♂️", title: "Fullstack Mage", color: "text-purple-400" },
  "Frontend Paladin": { icon: "🛡️", title: "Frontend Paladin", color: "text-amber-400" },
  "DevOps Ranger": { icon: "🏹", title: "DevOps Ranger", color: "text-emerald-400" },
  "Cyber Alchemist": { icon: "⚡", title: "Cyber Alchemist", color: "text-cyan-400" },
};

export default function HUD({ onOpenQuestLog }: HUDProps) {
  const {
    heroClass,
    setHeroClass,
    level,
    xp,
    prevLevelXp,
    nextLevelXp,
    gold,
    soundEnabled,
    setSoundEnabled,
    scanlines,
    setScanlines,
    quests,
  } = useGame();

  const [classDropdownOpen, setClassDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentLevelProgress = xp - prevLevelXp;
  const levelSpan = Math.max(1, nextLevelXp - prevLevelXp);
  const xpPercent = Math.min(100, Math.max(0, Math.round((currentLevelProgress / levelSpan) * 100)));

  const completedQuestsCount = quests.filter((q) => q.completed).length;

  const handleClassSelect = (cls: HeroClass) => {
    setHeroClass(cls);
    setClassDropdownOpen(false);
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) sound.playClick();
  };

  const toggleScanlines = () => {
    sound.playClick();
    setScanlines(!scanlines);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-amber-500/20 bg-slate-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
        {/* Left: Avatar & Hero Class & Level */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => {
                sound.playClick();
                setClassDropdownOpen(!classDropdownOpen);
              }}
              className="group flex items-center gap-2 p-1.5 rounded-lg border border-amber-500/30 bg-slate-900 hover:border-amber-400 transition-all cursor-pointer shadow-sm"
              title="Click to switch Hero Class"
            >
              <span className="text-2xl filter drop-shadow animate-pulse-glow">
                {CLASS_INFO[heroClass].icon}
              </span>
              <div className="text-left hidden sm:block">
                <div className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-[10px] uppercase tracking-wider border border-amber-500/30">
                    Lv. {level}
                  </span>
                  <span>{heroClass}</span>
                </div>
                <div className="text-[10px] text-slate-400 font-mono">
                  {xp} XP / {nextLevelXp}
                </div>
              </div>
            </button>

            {/* Class Dropdown */}
            {classDropdownOpen && (
              <div className="absolute left-0 mt-2 w-56 rounded-lg border border-amber-500/30 bg-slate-900/95 backdrop-blur-lg shadow-2xl p-2 z-50">
                <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest px-2 py-1 mb-1 border-b border-slate-800">
                  Select Your Hero Class
                </div>
                {(Object.keys(CLASS_INFO) as HeroClass[]).map((cls) => (
                  <button
                    key={cls}
                    onClick={() => handleClassSelect(cls)}
                    className={`w-full flex items-center gap-2 px-2.5 py-2 rounded text-left text-xs font-mono transition-colors ${
                      heroClass === cls
                        ? "bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    }`}
                  >
                    <span className="text-lg">{CLASS_INFO[cls].icon}</span>
                    <span className="flex-1">{cls}</span>
                    {heroClass === cls && <Sparkles className="w-3.5 h-3.5 text-amber-400" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* XP Progress Bar (Desktop) */}
          <div className="hidden md:flex flex-col w-44">
            <div className="flex justify-between text-[10px] font-mono text-slate-400 mb-1">
              <span>EXP TO LV.{level + 1}</span>
              <span className="text-amber-400 font-bold">{xpPercent}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-800 border border-slate-700 overflow-hidden relative">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all duration-500 ease-out shadow-[0_0_8px_rgba(245,158,11,0.5)]"
                style={{ width: `${xpPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 font-mono text-xs">
          <a
            href="#projects"
            onClick={() => sound.playClick()}
            className="px-3 py-1.5 rounded-md text-slate-300 hover:text-amber-300 hover:bg-amber-500/10 transition-colors flex items-center gap-1.5"
          >
            <Swords className="w-3.5 h-3.5 text-amber-400" />
            <span>Dungeons</span>
          </a>
          <a
            href="#skills"
            onClick={() => sound.playClick()}
            className="px-3 py-1.5 rounded-md text-slate-300 hover:text-cyan-300 hover:bg-cyan-500/10 transition-colors flex items-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>Spellbook</span>
          </a>
          <a
            href="#arcade"
            onClick={() => sound.playClick()}
            className="px-3 py-1.5 rounded-md text-slate-300 hover:text-emerald-300 hover:bg-emerald-500/10 transition-colors flex items-center gap-1.5"
          >
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span>Arcade</span>
          </a>
          <a
            href="#chronicles"
            onClick={() => sound.playClick()}
            className="px-3 py-1.5 rounded-md text-slate-300 hover:text-purple-300 hover:bg-purple-500/10 transition-colors flex items-center gap-1.5"
          >
            <Scroll className="w-3.5 h-3.5 text-purple-400" />
            <span>Chronicles</span>
          </a>
          <a
            href="#guestbook"
            onClick={() => sound.playClick()}
            className="px-3 py-1.5 rounded-md text-slate-300 hover:text-amber-300 hover:bg-amber-500/10 transition-colors flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Logbook</span>
          </a>
        </nav>

        {/* Right: Gold, Quest Log Button, Audio/CRT Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Gold Counter */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono text-xs shadow-inner">
            <Coins className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
            <span className="font-bold">{gold}</span>
            <span className="text-[10px] text-amber-500/80 hidden sm:inline">G</span>
          </div>

          {/* Quests Button */}
          <button
            onClick={() => {
              sound.playClick();
              onOpenQuestLog();
            }}
            className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-900 border border-purple-500/40 text-purple-300 hover:bg-purple-500/20 hover:border-purple-400 font-mono text-xs transition-all shadow-sm cursor-pointer"
          >
            <Scroll className="w-3.5 h-3.5 text-purple-400" />
            <span className="hidden sm:inline">Quests</span>
            <span className="px-1.5 py-0.2 rounded-full bg-purple-500/30 text-[10px] font-bold text-purple-200 border border-purple-400/50">
              {completedQuestsCount}/{quests.length}
            </span>
            {completedQuestsCount < quests.length && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full animate-ping" />
            )}
          </button>

          {/* CRT Scanline Toggle */}
          <button
            onClick={toggleScanlines}
            className={`p-1.5 rounded-md border text-xs font-mono transition-colors cursor-pointer hidden sm:flex items-center justify-center ${
              scanlines
                ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.4)]"
                : "bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200"
            }`}
            title="Toggle Retro CRT Scanlines"
          >
            <Monitor className="w-3.5 h-3.5" />
          </button>

          {/* Audio Toggle */}
          <button
            onClick={toggleSound}
            className={`p-1.5 rounded-md border text-xs font-mono transition-colors cursor-pointer ${
              soundEnabled
                ? "bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.4)]"
                : "bg-slate-900 border-slate-700 text-slate-500 hover:text-slate-300"
            }`}
            title={soundEnabled ? "Mute 8-bit Audio" : "Unmute 8-bit Audio"}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-md border border-slate-700 bg-slate-900 text-slate-400 lg:hidden"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-950 px-4 py-3 flex flex-col gap-2 font-mono text-xs">
          <div className="flex items-center justify-between text-slate-400 py-1">
            <span>EXP TO LV.{level + 1}</span>
            <span className="text-amber-400">{xpPercent}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-800 border border-slate-700 overflow-hidden mb-2">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-amber-300"
              style={{ width: `${xpPercent}%` }}
            />
          </div>
          <a
            href="#projects"
            onClick={() => {
              sound.playClick();
              setMobileMenuOpen(false);
            }}
            className="py-2 px-3 rounded hover:bg-slate-900 text-slate-300 flex items-center gap-2"
          >
            <Swords className="w-4 h-4 text-amber-400" />
            <span>Conquered Dungeons (Projects)</span>
          </a>
          <a
            href="#skills"
            onClick={() => {
              sound.playClick();
              setMobileMenuOpen(false);
            }}
            className="py-2 px-3 rounded hover:bg-slate-900 text-slate-300 flex items-center gap-2"
          >
            <Zap className="w-4 h-4 text-cyan-400" />
            <span>Arcane Spellbook (Skills)</span>
          </a>
          <a
            href="#arcade"
            onClick={() => {
              sound.playClick();
              setMobileMenuOpen(false);
            }}
            className="py-2 px-3 rounded hover:bg-slate-900 text-slate-300 flex items-center gap-2"
          >
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>Arcade (Mini-Game & High Scores)</span>
          </a>
          <a
            href="#chronicles"
            onClick={() => {
              sound.playClick();
              setMobileMenuOpen(false);
            }}
            className="py-2 px-3 rounded hover:bg-slate-900 text-slate-300 flex items-center gap-2"
          >
            <Scroll className="w-4 h-4 text-purple-400" />
            <span>Campaign Chronicles (Experience)</span>
          </a>
          <a
            href="#guestbook"
            onClick={() => {
              sound.playClick();
              setMobileMenuOpen(false);
            }}
            className="py-2 px-3 rounded hover:bg-slate-900 text-slate-300 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Adventurer&apos;s Log (Guestbook)</span>
          </a>
        </div>
      )}
    </header>
  );
}
