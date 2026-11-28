import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

export interface GuestbookEntry {
  id: number;
  name: string;
  role: string;
  message: string;
  avatar: string;
  likes: number;
  created_at: string;
}

export interface LeaderboardEntry {
  id: number;
  name: string;
  score: number;
  wave: number;
  class_name: string;
  created_at: string;
}

const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, "portfolio.db");

// Singleton instance across hot-reloads
declare global {
  // eslint-disable-next-line no-var
  var __portfolio_db__: Database.Database | undefined;
}

function getDatabase(): Database.Database {
  if (global.__portfolio_db__) {
    return global.__portfolio_db__;
  }

  const db = new Database(dbPath);
  db.pragma("journal_mode = WAL");

  // Initialize tables
  db.exec(`
    CREATE TABLE IF NOT EXISTS guestbook (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'Novice Adventurer',
      message TEXT NOT NULL,
      avatar TEXT NOT NULL DEFAULT '🧙‍♂️',
      likes INTEGER NOT NULL DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS leaderboard (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      score INTEGER NOT NULL,
      wave INTEGER NOT NULL DEFAULT 1,
      class_name TEXT NOT NULL DEFAULT 'Code Wizard',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS stats (
      key TEXT PRIMARY KEY,
      value INTEGER NOT NULL DEFAULT 0
    );
  `);

  // Initialize base stats if missing
  const initStat = db.prepare("INSERT OR IGNORE INTO stats (key, value) VALUES (?, ?)");
  initStat.run("visitors", 1337);
  initStat.run("quests_completed", 420);
  initStat.run("bugs_slashed", 2048);
  initStat.run("mana_restored", 9001);

  // Seed sample guestbook entries if empty
  const countStmt = db.prepare("SELECT COUNT(*) as count FROM guestbook");
  const result = countStmt.get() as { count: number };
  if (result.count === 0) {
    const seedGuestbook = db.prepare(`
      INSERT INTO guestbook (name, role, message, avatar, likes)
      VALUES (?, ?, ?, ?, ?)
    `);
    seedGuestbook.run("Sarah Jenkins", "Senior Tech Lead", "Inspected the architecture dungeon. Impressive spellcraft and clean code!", "🛡️", 12);
    seedGuestbook.run("Elena Rostova", "AI Researcher", "The interactive skill tree is legendary! Awesome projects.", "⚡", 8);
    seedGuestbook.run("Marcus Cole", "Guild Master (Recruiter)", "Sent a raven for a Full-Stack quest raid! Let's connect soon.", "🏹", 15);
  }

  // Seed initial leaderboard entries if empty
  const countScores = db.prepare("SELECT COUNT(*) as count FROM leaderboard");
  const scoreResult = countScores.get() as { count: number };
  if (scoreResult.count === 0) {
    const seedScore = db.prepare(`
      INSERT INTO leaderboard (name, score, wave, class_name)
      VALUES (?, ?, ?, ?)
    `);
    seedScore.run("ByteKnight", 1850, 7, "Frontend Paladin");
    seedScore.run("PixelMage", 1420, 5, "Fullstack Mage");
    seedScore.run("NullPointer", 980, 4, "Cyber Alchemist");
    seedScore.run("TerminalRogue", 650, 3, "DevOps Ranger");
  }

  global.__portfolio_db__ = db;
  return db;
}

export const db = getDatabase();
