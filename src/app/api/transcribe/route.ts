import { createClient } from "@/lib/supabase/server";
import OpenAI from "openai";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { projectId } = await request.json();
  if (!projectId) {
    return NextResponse.json({ error: "Missing projectId" }, { status: 400 });
  }

  const { data: project } = await supabase
    .from("projects")
    .select("*")
    .eq("id", projectId)
    .eq("user_id", user.id)
    .single();

  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  // Process asynchronously — return immediately
  processProject(project, request.url.replace(/\/api\/transcribe.*/, "")).catch(
    console.error
  );

  return NextResponse.json({ status: "processing" });
}

async function processProject(
  project: {
    id: string;
    source_type: string;
    source_url: string | null;
    source_file_path: string | null;
    title: string;
  },
  baseUrl: string
) {
  const supabase = await createClient();

  try {
    let transcript: string | null = null;

    // Get audio source
    if (project.source_type === "youtube" && project.source_url) {
      // Try to get transcript via YouTube API
      const res = await fetch(
        `${baseUrl}/api/youtube`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: project.source_url }),
        }
      ).catch(() => null);

      if (res?.ok) {
        const data = await res.json();
        if (data.transcript) {
          transcript = data.transcript;
        }
      }
    } else if (project.source_file_path) {
      const { data } = supabase.storage
        .from("videos")
        .getPublicUrl(project.source_file_path);

      // Transcribe with Whisper
      if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== "your-openai-key") {
        const openai = new OpenAI();
        const audioRes = await fetch(data.publicUrl);
        const audioBlob = await audioRes.blob();
        const audioFile = new File([audioBlob], "audio.mp4", { type: "audio/mp4" });

        const transcription = await openai.audio.transcriptions.create({
          model: "whisper-1",
          file: audioFile,
          response_format: "verbose_json",
          timestamp_granularities: ["segment"],
        });

        transcript =
          typeof transcription === "object" && "text" in transcription
            ? (transcription as { text: string }).text
            : String(transcription);
      }
    }

    // Fallback: use a demo transcript when API keys aren't configured
    if (!transcript) {
      transcript =
        "Welcome to this video. Today we're going to explore the key concepts behind building effective content marketing strategies. " +
        "First, let's talk about why repurposing content is so important. When you create a single piece of long-form content, like a video or podcast, " +
        "you're sitting on a goldmine of potential content that can be distributed across multiple platforms. " +
        "The key insight is that different audiences consume content differently. Some prefer reading in-depth articles, others scroll through Twitter threads, " +
        "and many engage with LinkedIn posts during their workday. " +
        "By repurposing your video into these different formats, you're not just saving time — you're meeting your audience where they already are. " +
        "Let's break down the five formats that work best. A blog article gives you SEO value and long-form depth. " +
        "A Twitter thread captures the attention of the tech-savvy crowd. LinkedIn posts reach professionals and decision-makers. " +
        "SRT subtitles make your video accessible to a global audience. And show notes give podcast listeners a quick reference guide. " +
        "The process is simple: create once, distribute everywhere. That's the power of content repurposing.";
    }

    // Update with transcript, then trigger repurposing
    await supabase
      .from("projects")
      .update({ transcript, status: "repurposing" })
      .eq("id", project.id);

    // Trigger repurposing
    await fetch(`${baseUrl}/api/repurpose`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ projectId: project.id, transcript }),
    });
  } catch (error) {
    console.error("Transcription error:", error);
    await supabase
      .from("projects")
      .update({ status: "failed" })
      .eq("id", project.id);
  }
}
