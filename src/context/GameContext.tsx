"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import confetti from "canvas-confetti";
import { sound } from "@/lib/sound";

export interface Quest {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  goldReward: number;
  completed: boolean;
  progress: number;
  maxProgress: number;
}

export type HeroClass = "Fullstack Mage" | "Frontend Paladin" | "DevOps Ranger" | "Cyber Alchemist";

export interface ToastNotification {
  id: string;
  title: string;
  message: string;
  type: "xp" | "quest" | "level" | "info" | "secret";
}

interface GameContextType {
  heroClass: HeroClass;
  setHeroClass: (c: HeroClass) => void;
  level: number;
  xp: number;
  nextLevelXp: number;
  prevLevelXp: number;
  gold: number;
  soundEnabled: boolean;
  setSoundEnabled: (v: boolean) => void;
  scanlines: boolean;
  setScanlines: (v: boolean) => void;
  quests: Quest[];
  toasts: ToastNotification[];
  dismissToast: (id: string) => void;
  addXp: (amount: number, reason?: string) => void;
  addGold: (amount: number) => void;
  trackProjectInspect: (projectId: string) => void;
  trackSkillInspect: (skillId: string) => void;
  completeMiniGameQuest: (score: number) => void;
  completeGuestbookQuest: () => void;
  triggerSecretFound: () => void;
  showLevelUpModal: boolean;
  closeLevelUpModal: () => void;
}

const LEVEL_THRESHOLDS = [0, 150, 350, 650, 1000, 1500, 2500];

function calculateLevel(xp: number): { level: number; prevXp: number; nextXp: number } {
  let lvl = 1;
  for (let i = 0; i < LEVEL_THRESHOLDS.length - 1; i++) {
    if (xp >= LEVEL_THRESHOLDS[i]) {
      lvl = i + 1;
    } else {
      break;
    }
  }
  const prevXp = LEVEL_THRESHOLDS[lvl - 1] || 0;
  const nextXp = LEVEL_THRESHOLDS[lvl] || LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1] + 1000;
  return { level: lvl, prevXp, nextXp };
}

const INITIAL_QUESTS: Quest[] = [
  {
    id: "inspect_projects",
    title: "Dungeon Explorer",
    description: "Inspect details of at least 3 portfolio projects",
    xpReward: 80,
    goldReward: 30,
    completed: false,
    progress: 0,
    maxProgress: 3,
  },
  {
    id: "inspect_skills",
    title: "Arcane Knowledge",
    description: "Click and examine 4 skills in the tech tree",
    xpReward: 70,
    goldReward: 25,
    completed: false,
    progress: 0,
    maxProgress: 4,
  },
  {
    id: "play_minigame",
    title: "Bug Exterminator",
    description: "Play Bug Slasher and score at least 200 points",
    xpReward: 100,
    goldReward: 50,
    completed: false,
    progress: 0,
    maxProgress: 200,
  },
  {
    id: "sign_guestbook",
    title: "Inscribe the Log",
    description: "Leave your mark in the Adventurer's Log database",
    xpReward: 120,
    goldReward: 60,
    completed: false,
    progress: 0,
    maxProgress: 1,
  },
  {
    id: "secret_orb",
    title: "Seeker of Secrets",
    description: "Uncover the hidden Rune of Debugging",
    xpReward: 150,
    goldReward: 100,
    completed: false,
    progress: 0,
    maxProgress: 1,
  },
];

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [heroClass, setHeroClassState] = useState<HeroClass>("Fullstack Mage");
  const [xp, setXp] = useState<number>(50); // Start with 50 XP
  const [gold, setGold] = useState<number>(20);
  const [soundEnabled, setSoundEnabledState] = useState<boolean>(true);
  const [scanlines, setScanlinesState] = useState<boolean>(false);
  const [quests, setQuests] = useState<Quest[]>(INITIAL_QUESTS);
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const [inspectedProjects, setInspectedProjects] = useState<string[]>([]);
  const [inspectedSkills, setInspectedSkills] = useState<string[]>([]);
  const [showLevelUpModal, setShowLevelUpModal] = useState<boolean>(false);

  const { level, prevXp: prevLevelXp, nextXp: nextLevelXp } = calculateLevel(xp);

  // Sync sound engine
  const setSoundEnabled = useCallback((enabled: boolean) => {
    sound.enabled = enabled;
    setSoundEnabledState(enabled);
  }, []);

  const setScanlines = useCallback((enabled: boolean) => {
    setScanlinesState(enabled);
  }, []);

  const setHeroClass = useCallback((c: HeroClass) => {
    setHeroClassState(c);
    sound.playCoin();
    addToast({
      title: "Class Selected!",
      message: `You are now a ${c}.`,
      type: "info",
    });
  }, []);

  const addToast = useCallback((toast: Omit<ToastNotification, "id">) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addGold = useCallback((amount: number) => {
    setGold((prev) => prev + amount);
    sound.playCoin();
  }, []);

  const addXp = useCallback((amount: number, reason?: string) => {
    setXp((prev) => {
      const newXp = prev + amount;
      const oldLevel = calculateLevel(prev).level;
      const newLevel = calculateLevel(newXp).level;

      if (newLevel > oldLevel) {
        sound.playLevelUp();
        setShowLevelUpModal(true);
        if (typeof window !== "undefined") {
          try {
            confetti({
              particleCount: 100,
              spread: 70,
              origin: { y: 0.6 },
              colors: ["#f59e0b", "#3b82f6", "#10b981", "#8b5cf6"],
            });
          } catch {
            // confetti fallback safe
          }
        }
      } else {
        sound.playClick();
      }

      return newXp;
    });

    addToast({
      title: `+${amount} XP Earned!`,
      message: reason || "Skillful adventure progress",
      type: "xp",
    });
  }, [addToast]);

  const completeQuest = useCallback((questId: string) => {
    setQuests((prev) =>
      prev.map((q) => {
        if (q.id === questId && !q.completed) {
          sound.playQuestComplete();
          addGold(q.goldReward);
          addXp(q.xpReward, `Completed Quest: "${q.title}"`);
          addToast({
            title: "⚔️ Quest Complete!",
            message: `${q.title} (+${q.xpReward} XP, +${q.goldReward} Gold)`,
            type: "quest",
          });
          return { ...q, completed: true, progress: q.maxProgress };
        }
        return q;
      })
    );
  }, [addGold, addXp, addToast]);

  const trackProjectInspect = useCallback((projectId: string) => {
    setInspectedProjects((prev) => {
      if (prev.includes(projectId)) return prev;
      const next = [...prev, projectId];
      const count = Math.min(next.length, 3);
      setQuests((currentQuests) =>
        currentQuests.map((q) => {
          if (q.id === "inspect_projects") {
            const isFinished = count >= 3;
            if (isFinished && !q.completed) {
              setTimeout(() => completeQuest("inspect_projects"), 200);
            }
            return { ...q, progress: count };
          }
          return q;
        })
      );
      addXp(15, "Inspected project dungeon");
      return next;
    });
  }, [addXp, completeQuest]);

  const trackSkillInspect = useCallback((skillId: string) => {
    setInspectedSkills((prev) => {
      if (prev.includes(skillId)) return prev;
      const next = [...prev, skillId];
      const count = Math.min(next.length, 4);
      setQuests((currentQuests) =>
        currentQuests.map((q) => {
          if (q.id === "inspect_skills") {
            const isFinished = count >= 4;
            if (isFinished && !q.completed) {
              setTimeout(() => completeQuest("inspect_skills"), 200);
            }
            return { ...q, progress: count };
          }
          return q;
        })
      );
      addXp(10, "Analyzed tech skill spell");
      return next;
    });
  }, [addXp, completeQuest]);

  const completeMiniGameQuest = useCallback((score: number) => {
    setQuests((prev) =>
      prev.map((q) => {
        if (q.id === "play_minigame") {
          const newProgress = Math.max(q.progress, score);
          if (newProgress >= 200 && !q.completed) {
            setTimeout(() => completeQuest("play_minigame"), 100);
          }
          return { ...q, progress: Math.min(newProgress, 200) };
        }
        return q;
      })
    );
  }, [completeQuest]);

  const completeGuestbookQuest = useCallback(() => {
    completeQuest("sign_guestbook");
  }, [completeQuest]);

  const triggerSecretFound = useCallback(() => {
    sound.playSecret();
    completeQuest("secret_orb");
    addToast({
      title: "🔮 Ancient Secret Uncovered!",
      message: "You discovered the legendary Rune of Debugging!",
      type: "secret",
    });
  }, [completeQuest, addToast]);

  const closeLevelUpModal = useCallback(() => {
    setShowLevelUpModal(false);
  }, []);

  return (
    <GameContext.Provider
      value={{
        heroClass,
        setHeroClass,
        level,
        xp,
        nextLevelXp,
        prevLevelXp,
        gold,
        soundEnabled,
        setSoundEnabled,
        scanlines,
        setScanlines,
        quests,
        toasts,
        dismissToast,
        addXp,
        addGold,
        trackProjectInspect,
        trackSkillInspect,
        completeMiniGameQuest,
        completeGuestbookQuest,
        triggerSecretFound,
        showLevelUpModal,
        closeLevelUpModal,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return ctx;
}
