import { NextResponse } from "next/server";
import { db, GuestbookEntry } from "@/lib/db";

export async function GET() {
  try {
    const stmt = db.prepare("SELECT * FROM guestbook ORDER BY id DESC LIMIT 50");
    const entries = stmt.all() as GuestbookEntry[];
    return NextResponse.json({ success: true, entries });
  } catch (error) {
    console.error("Error fetching guestbook:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch entries" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, role, message, avatar } = body;

    if (!name || !message || typeof name !== "string" || typeof message !== "string") {
      return NextResponse.json({ success: false, error: "Name and message are required" }, { status: 400 });
    }

    const cleanName = name.trim().slice(0, 50);
    const cleanRole = (role || "Novice Adventurer").trim().slice(0, 50);
    const cleanMessage = message.trim().slice(0, 300);
    const cleanAvatar = (avatar || "🧙‍♂️").slice(0, 10);

    const stmt = db.prepare(`
      INSERT INTO guestbook (name, role, message, avatar, likes)
      VALUES (?, ?, ?, ?, 0)
    `);
    const info = stmt.run(cleanName, cleanRole, cleanMessage, cleanAvatar);

    // Update global stat
    const statStmt = db.prepare("UPDATE stats SET value = value + 1 WHERE key = 'quests_completed'");
    statStmt.run();

    const newEntry = db.prepare("SELECT * FROM guestbook WHERE id = ?").get(info.lastInsertRowid);

    return NextResponse.json({ success: true, entry: newEntry }, { status: 201 });
  } catch (error) {
    console.error("Error inserting guestbook entry:", error);
    return NextResponse.json({ success: false, error: "Failed to sign guestbook" }, { status: 500 });
  }
}
