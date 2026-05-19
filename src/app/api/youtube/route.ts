import { NextResponse } from "next/server";

/**
 * YouTube audio extraction endpoint.
 *
 * In production, this would use a service like:
 * - youtube-dl-exec (server-side)
 * - A third-party API (e.g., ytdl.io, cobalt.tools)
 * - A custom Cloud Function
 *
 * For MVP, this returns a mock response that triggers the demo transcript path.
 */
export async function POST(request: Request) {
  const { url } = await request.json();

  if (!url) {
    return NextResponse.json({ error: "Missing url" }, { status: 400 });
  }

  // Validate YouTube URL
  const ytRegex =
    /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)[\w-]+/;
  if (!ytRegex.test(url)) {
    return NextResponse.json(
      { error: "Invalid YouTube URL" },
      { status: 400 }
    );
  }

  // In production, extract audio here and return a public URL
  // For now, return null to trigger the demo transcript fallback
  return NextResponse.json({
    audioUrl: null,
    videoId: extractVideoId(url),
    note: "YouTube audio extraction not configured. Using demo transcript.",
  });
}

function extractVideoId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]+)/
  );
  return match?.[1] ?? null;
}
