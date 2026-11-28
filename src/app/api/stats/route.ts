import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const stmt = db.prepare("SELECT key, value FROM stats");
    const rows = stmt.all() as { key: string; value: number }[];
    const stats: Record<string, number> = {};
    for (const r of rows) {
      stats[r.key] = r.value;
    }
    return NextResponse.json({ success: true, stats });
  } catch (error) {
    console.error("Error fetching stats:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch stats" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { key, increment = 1 } = body;

    if (!key || typeof key !== "string") {
      return NextResponse.json({ success: false, error: "Key is required" }, { status: 400 });
    }

    const stmt = db.prepare(`
      INSERT INTO stats (key, value) VALUES (?, ?)
      ON CONFLICT(key) DO UPDATE SET value = value + ?
    `);
    stmt.run(key, increment, increment);

    const updated = db.prepare("SELECT value FROM stats WHERE key = ?").get(key) as { value: number };
    return NextResponse.json({ success: true, key, value: updated.value });
  } catch (error) {
    console.error("Error updating stats:", error);
    return NextResponse.json({ success: false, error: "Failed to update stats" }, { status: 500 });
  }
}
