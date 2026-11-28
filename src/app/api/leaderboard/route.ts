import { NextResponse } from "next/server";
import { db, LeaderboardEntry } from "@/lib/db";

export async function GET() {
  try {
    const stmt = db.prepare("SELECT * FROM leaderboard ORDER BY score DESC, wave DESC LIMIT 10");
    const topScores = stmt.all() as LeaderboardEntry[];
    return NextResponse.json({ success: true, leaderboard: topScores });
  } catch (error) {
    console.error("Error fetching leaderboard:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch leaderboard" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, score, wave, class_name } = body;

    if (!name || typeof score !== "number") {
      return NextResponse.json({ success: false, error: "Name and numeric score are required" }, { status: 400 });
    }

    const cleanName = String(name).trim().slice(0, 30);
    const cleanScore = Math.max(0, Math.floor(score));
    const cleanWave = Math.max(1, Math.floor(wave || 1));
    const cleanClass = String(class_name || "Code Wizard").slice(0, 30);

    const stmt = db.prepare(`
      INSERT INTO leaderboard (name, score, wave, class_name)
      VALUES (?, ?, ?, ?)
    `);
    const info = stmt.run(cleanName, cleanScore, cleanWave, cleanClass);

    // Update global stat
    const statStmt = db.prepare("UPDATE stats SET value = value + ? WHERE key = 'bugs_slashed'");
    statStmt.run(Math.floor(cleanScore / 10));

    const newScore = db.prepare("SELECT * FROM leaderboard WHERE id = ?").get(info.lastInsertRowid);
    return NextResponse.json({ success: true, score: newScore }, { status: 201 });
  } catch (error) {
    console.error("Error submitting score:", error);
    return NextResponse.json({ success: false, error: "Failed to submit score" }, { status: 500 });
  }
}
