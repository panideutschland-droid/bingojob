import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";

// Local-only helper: serves deploy.zip with CORS so the hPanel
// file-upload page can fetch it cross-origin during browser-driven
// deployment. Returns 404 in production (no deploy.zip there).
export async function GET() {
  try {
    const buf = await readFile(path.join(process.cwd(), "deploy.zip"));
    return new Response(new Uint8Array(buf), {
      headers: {
        "Content-Type": "application/zip",
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
}
