import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params;
    const entryId = parseInt(resolvedParams.id, 10);

    if (isNaN(entryId)) {
      return NextResponse.json({ success: false, error: "Invalid ID" }, { status: 400 });
    }

    const stmt = db.prepare("UPDATE guestbook SET likes = likes + 1 WHERE id = ?");
    const result = stmt.run(entryId);

    if (result.changes === 0) {
      return NextResponse.json({ success: false, error: "Entry not found" }, { status: 404 });
    }

    const updated = db.prepare("SELECT * FROM guestbook WHERE id = ?").get(entryId);
    return NextResponse.json({ success: true, entry: updated });
  } catch (error) {
    console.error("Error liking guestbook entry:", error);
    return NextResponse.json({ success: false, error: "Failed to like entry" }, { status: 500 });
  }
}
