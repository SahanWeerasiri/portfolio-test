"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { useGame } from "@/context/GameContext";
import { sound } from "@/lib/sound";
import { LeaderboardEntry } from "@/lib/db";
import {
  Gamepad2,
  Trophy,
  ShieldAlert,
  Play,
  RotateCcw,
  Sparkles,
  Zap,
  Flame,
  Award,
} from "lucide-react";

interface BugEntity {
  id: number;
  name: string;
  icon: string;
  x: number; // percentage 5% to 85%
  y: number; // percentage 0% to 100%
  speed: number;
  points: number;
  isPowerup?: boolean;
}

const BUG_TYPES = [
  { name: "NullPointer", icon: "🐛", points: 20, speed: 0.8 },
  { name: "CORS Error", icon: "🕷️", points: 30, speed: 1.1 },
  { name: "Memory Leak", icon: "👾", points: 40, speed: 0.6 },
  { name: "Infinite Loop", icon: "💀", points: 50, speed: 1.3 },
  { name: "Coffee Buff", icon: "☕", points: 100, speed: 0.9, isPowerup: true },
];

export default function ArcadeSection() {
  const { heroClass, completeMiniGameQuest, addXp } = useGame();

  // Leaderboard state
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loadingBoard, setLoadingBoard] = useState(true);

  // Game state
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [wave, setWave] = useState(1);
  const [lives, setLives] = useState(3);
  const [gameOver, setGameOver] = useState(false);
  const [bugs, setBugs] = useState<BugEntity[]>([]);

  // Submission state
  const [playerName, setPlayerName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const requestRef = useRef<number | null>(null);
  const lastSpawnTime = useRef<number>(0);
  const nextBugId = useRef<number>(1);

  const fetchLeaderboard = useCallback(async () => {
    try {
      setLoadingBoard(true);
      const res = await fetch("/api/leaderboard");
      const data = await res.json();
      if (data.success && data.leaderboard) {
        setLeaderboard(data.leaderboard);
      }
    } catch (err) {
      console.error("Failed to fetch leaderboard:", err);
    } finally {
      setLoadingBoard(false);
    }
  }, []);

  useEffect(() => {
    fetchLeaderboard();
  }, [fetchLeaderboard]);

  const startGame = () => {
    sound.playClick();
    setScore(0);
    setWave(1);
    setLives(3);
    setGameOver(false);
    setBugs([]);
    setSubmitted(false);
    setIsPlaying(true);
    lastSpawnTime.current = Date.now();
  };

  const zapBug = (bugId: number) => {
    setBugs((prev) => {
      const target = prev.find((b) => b.id === bugId);
      if (!target) return prev;

      if (target.isPowerup) {
        sound.playCoin();
        setLives((l) => Math.min(l + 1, 4));
        setScore((s) => s + target.points);
      } else {
        sound.playZap();
        setScore((s) => {
          const nextScore = s + target.points;
          if (nextScore > 0 && nextScore % 150 === 0) {
            setWave((w) => w + 1);
          }
          return nextScore;
        });
      }

      return prev.filter((b) => b.id !== bugId);
    });
  };

  // Game loop
  useEffect(() => {
    if (!isPlaying || gameOver) {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      return;
    }

    const updateGame = () => {
      const now = Date.now();
      const spawnInterval = Math.max(700, 1800 - wave * 150);

      // Spawn bug
      if (now - lastSpawnTime.current > spawnInterval) {
        const typeIdx = Math.floor(Math.random() * BUG_TYPES.length);
        const bugType = BUG_TYPES[typeIdx];
        const newBug: BugEntity = {
          id: nextBugId.current++,
          name: bugType.name,
          icon: bugType.icon,
          x: Math.floor(Math.random() * 80) + 5,
          y: 0,
          speed: bugType.speed * (1 + wave * 0.15),
          points: bugType.points,
          isPowerup: bugType.isPowerup,
        };
        setBugs((prev) => [...prev, newBug]);
        lastSpawnTime.current = now;
      }

      // Move bugs downward
      setBugs((prev) => {
        let healthDeduction = 0;
        const remaining: BugEntity[] = [];

        for (const bug of prev) {
          const nextY = bug.y + bug.speed * 0.7;
          if (nextY >= 92) {
            if (!bug.isPowerup) {
              healthDeduction++;
              sound.playHit();
            }
          } else {
            remaining.push({ ...bug, y: nextY });
          }
        }

        if (healthDeduction > 0) {
          setLives((curr) => {
            const nextLives = curr - healthDeduction;
            if (nextLives <= 0) {
              setGameOver(true);
              setIsPlaying(false);
              return 0;
            }
            return nextLives;
          });
        }

        return remaining;
      });

      requestRef.current = requestAnimationFrame(updateGame);
    };

    requestRef.current = requestAnimationFrame(updateGame);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isPlaying, gameOver, wave]);

  // Handle game over logic
  useEffect(() => {
    if (gameOver) {
      completeMiniGameQuest(score);
      addXp(Math.floor(score / 5), `Bug Slasher Score: ${score}`);
    }
  }, [gameOver, score, completeMiniGameQuest, addXp]);

  const handleSubmitScore = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerName.trim()) return;

    try {
      sound.playCoin();
      const res = await fetch("/api/leaderboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: playerName.trim(),
          score,
          wave,
          class_name: heroClass,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
        fetchLeaderboard();
      }
    } catch (err) {
      console.error("Score submission error:", err);
    }
  };

  return (
    <section id="arcade" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-widest flex items-center gap-1.5 mb-1">
            <Gamepad2 className="w-4 h-4" />
            <span>PLAYABLE RETRO MINI-GAME & LEADERBOARD</span>
          </div>
          <h2 className="text-3xl font-black font-mono tracking-tight text-white">
            BUG SLASHER <span className="text-emerald-400">ARCADE</span>
          </h2>
          <p className="text-slate-400 text-sm mt-1 max-w-xl">
            Defend the production server! Click to zap incoming runtime errors and memory leaks before they breach the firewalls.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Game Arena Column (7 cols) */}
        <div className="lg:col-span-7 rounded-xl border border-emerald-500/30 bg-slate-900/90 backdrop-blur-md p-5 shadow-2xl flex flex-col justify-between min-h-[460px] relative overflow-hidden">
          {/* Top HUD */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 font-mono text-xs z-20">
            <div className="flex items-center gap-3">
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5" /> SCORE: {score}
              </span>
              <span className="text-slate-500">|</span>
              <span className="text-cyan-400 font-bold">WAVE: {wave}</span>
            </div>

            {/* Lives */}
            <div className="flex items-center gap-1">
              <span className="text-slate-400 text-[11px] mr-1">SERVER HEALTH:</span>
              {Array.from({ length: 4 }).map((_, i) => (
                <span
                  key={i}
                  className={`text-sm transition-opacity ${
                    i < lives ? "opacity-100" : "opacity-20 grayscale"
                  }`}
                >
                  🛡️
                </span>
              ))}
            </div>
          </div>

          {/* Playing Field */}
          <div className="relative flex-1 min-h-[320px] bg-slate-950/80 rounded-lg my-3 border border-slate-800/80 overflow-hidden select-none crt-screen">
            {/* Server Firewall Bottom Line */}
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-red-500 via-amber-400 to-red-500 shadow-[0_0_12px_rgba(239,68,68,0.8)] z-10" />

            {!isPlaying && !gameOver && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-20">
                <div className="text-5xl mb-3 animate-bounce">👾</div>
                <h3 className="text-2xl font-black font-mono text-white mb-2">
                  DEFEND THE SERVER
                </h3>
                <p className="text-xs font-mono text-slate-400 max-w-sm mb-6 leading-relaxed">
                  Click on bugs (NullPointers, CORS errors, Memory Leaks) before they hit the firewall line! Catch coffee cups ☕ for health and bonus points.
                </p>
                <button
                  onClick={startGame}
                  className="px-6 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono text-xs font-black uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-slate-950" />
                  <span>START BATTLE (CREDIT: 1)</span>
                </button>
              </div>
            )}

            {gameOver && (
              <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center p-6 text-center z-30">
                <div className="text-4xl mb-2 text-red-500">💀 SERVER CRASHED</div>
                <div className="font-mono text-sm text-slate-300 mb-1">
                  Final Score: <span className="text-amber-400 font-bold text-lg">{score}</span> | Wave Reached: <span className="text-cyan-400 font-bold">{wave}</span>
                </div>

                {!submitted ? (
                  <form onSubmit={handleSubmitScore} className="mt-4 w-full max-w-xs space-y-3 font-mono text-xs">
                    <label className="block text-[11px] text-slate-400">
                      Submit to High Score Database:
                    </label>
                    <input
                      type="text"
                      value={playerName}
                      onChange={(e) => setPlayerName(e.target.value)}
                      placeholder="Enter Player Name..."
                      maxLength={20}
                      required
                      className="w-full px-3 py-2 rounded bg-slate-900 border border-slate-700 text-white text-center focus:outline-none focus:border-amber-400"
                    />
                    <button
                      type="submit"
                      className="w-full py-2 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition-colors cursor-pointer"
                    >
                      Save Score to Hall of Fame
                    </button>
                  </form>
                ) : (
                  <div className="text-emerald-400 text-xs font-mono my-3 font-bold">
                    ✓ Score inscribed into Leaderboard database!
                  </div>
                )}

                <button
                  onClick={startGame}
                  className="mt-4 px-4 py-2 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-300 font-mono text-xs flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Play Again</span>
                </button>
              </div>
            )}

            {/* Falling Bugs */}
            {isPlaying &&
              bugs.map((bug) => (
                <button
                  key={bug.id}
                  onClick={() => zapBug(bug.id)}
                  style={{
                    left: `${bug.x}%`,
                    top: `${bug.y}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-full cursor-crosshair hover:scale-125 active:scale-95 transition-transform text-2xl flex flex-col items-center group z-20"
                >
                  <span className="filter drop-shadow">{bug.icon}</span>
                  <span className="text-[9px] font-mono px-1 rounded bg-black/70 text-slate-300 whitespace-nowrap mt-0.5 border border-slate-800">
                    +{bug.points}
                  </span>
                </button>
              ))}
          </div>

          <div className="text-[10px] font-mono text-slate-500 flex justify-between items-center z-20">
            <span>TIP: Click fast to zap bugs. Score 200+ for Quest completion!</span>
            {isPlaying && (
              <button
                onClick={() => {
                  sound.playClick();
                  setIsPlaying(false);
                  setGameOver(true);
                }}
                className="text-red-400 hover:underline cursor-pointer"
              >
                End Game
              </button>
            )}
          </div>
        </div>

        {/* High Scores Leaderboard Column (5 cols) */}
        <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-slate-900/80 backdrop-blur-md p-6 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" />
              <h3 className="font-mono font-bold text-sm text-white">
                HALL OF FAME (DATABASE)
              </h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
              TOP SCORES
            </span>
          </div>

          {loadingBoard ? (
            <div className="text-center py-8 font-mono text-xs text-slate-500">
              Reading leaderboard from SQLite...
            </div>
          ) : leaderboard.length === 0 ? (
            <div className="text-center py-8 font-mono text-xs text-slate-500">
              No scores yet recorded. Be the first champion!
            </div>
          ) : (
            <div className="space-y-2 font-mono text-xs">
              {leaderboard.map((entry, index) => (
                <div
                  key={entry.id}
                  className={`p-2.5 rounded-lg border flex items-center justify-between gap-2 transition-all ${
                    index === 0
                      ? "bg-amber-500/10 border-amber-500/40 text-amber-300"
                      : index === 1
                      ? "bg-slate-800/80 border-slate-700 text-slate-200"
                      : index === 2
                      ? "bg-amber-900/20 border-amber-800/40 text-amber-200/90"
                      : "bg-slate-950/40 border-slate-800/80 text-slate-400"
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <span className="w-5 text-center font-bold">
                      {index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `#${index + 1}`}
                    </span>
                    <div className="truncate">
                      <div className="font-bold truncate text-white">{entry.name}</div>
                      <div className="text-[10px] text-slate-500 truncate">
                        {entry.class_name} • Wave {entry.wave}
                      </div>
                    </div>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <div className="font-black text-amber-400">{entry.score.toLocaleString()}</div>
                    <div className="text-[9px] text-slate-500">PTS</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
