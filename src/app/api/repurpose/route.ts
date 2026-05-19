import { createClient } from "@/lib/supabase/server";
import OpenAI from "openai";
import { NextResponse } from "next/server";
import type { RepurposeFormat, RepurposeOutput } from "@/types";

const PROMPTS: Record<RepurposeFormat, string> = {
  article: `You are an expert content marketer. Transform the following video transcript into a polished, SEO-optimized blog article.

Requirements:
- Engaging headline with a number or strong promise
- Meta description (155 chars max)
- 1,200-2,000 words with clear H2/H3 structure
- Include a compelling introduction hook
- Add actionable takeaways in each section
- End with a clear CTA
- Write in a conversational yet authoritative tone
- Use short paragraphs (2-3 sentences max)

Output ONLY the article text, starting with the headline as an H1.`,

  twitter_thread: `You are a viral Twitter/X content creator. Transform the following video transcript into an engaging thread.

Requirements:
- Start with an irresistible hook tweet (first tweet must grab attention)
- 5-12 tweets, each under 280 characters
- Number each tweet (1/, 2/, etc.)
- Use line breaks for readability
- Include relevant hashtags (2-3 max per tweet)
- End with a strong CTA tweet
- Maintain the original insight but make it punchy and shareable
- Add a "If this was helpful, RT the first tweet" style closer

Output ONLY the thread, one tweet per line, with tweet numbers.`,

  linkedin_post: `You are a LinkedIn thought-leadership content creator. Transform the following video transcript into a professional LinkedIn post.

Requirements:
- Opening line hook that stops the scroll (1-2 lines)
- 800-1,300 characters total
- Use strategic line breaks (single sentences on their own line)
- Include 2-3 emoji accents (not excessive)
- Professional yet conversational tone
- Share a key insight or lesson learned
- End with a question or CTA to drive engagement
- 3-5 relevant hashtags at the end

Output ONLY the LinkedIn post text.`,

  subtitles: `You are a subtitle formatting expert. Transform the following video transcript into a valid SRT subtitle file.

Requirements:
- Proper SRT format with sequential numbering
- Timestamps in HH:MM:SS,mmm --> HH:MM:SS,mmm format
- Each subtitle should be 1-2 lines, max 42 chars per line
- Split text at natural speaking pauses
- Duration per subtitle: 2-5 seconds
- Ensure no overlapping timestamps

Output ONLY the SRT file content, starting with "1".`,

  show_notes: `You are a podcast show notes creator. Transform the following video transcript into structured show notes.

Requirements:
- Episode title (catchy, descriptive)
- 2-3 sentence episode summary
- 5-8 key takeaways with brief descriptions
- Timestamped sections (estimate based on content flow: 0:00, 2:30, 5:00, etc.)
- 3-5 discussion questions for audience engagement
- Suggested related topics for future content
- Format: clean markdown

Output ONLY the show notes in markdown format.`,
};

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { projectId, transcript } = await request.json();
  if (!projectId || !transcript) {
    return NextResponse.json(
      { error: "Missing projectId or transcript" },
      { status: 400 }
    );
  }

  const openai = new OpenAI();
  const formats: RepurposeFormat[] = [
    "article",
    "twitter_thread",
    "linkedin_post",
    "subtitles",
    "show_notes",
  ];

  try {
    // Process all formats in parallel
    const results = await Promise.all(
      formats.map(async (format) => {
        const completion = await openai.chat.completions.create({
          model: "gpt-4o",
          messages: [
            { role: "system", content: PROMPTS[format] },
            { role: "user", content: transcript },
          ],
          temperature: 0.7,
          max_tokens: format === "article" ? 3000 : 1500,
        });

        return {
          format,
          content: completion.choices[0]?.message?.content || "",
          label: format,
          icon: format,
        } satisfies RepurposeOutput;
      })
    );

    // Save outputs to project
    await supabase
      .from("projects")
      .update({
        outputs: results,
        status: "completed",
      })
      .eq("id", projectId);

    return NextResponse.json({ status: "completed", outputs: results });
  } catch (error) {
    console.error("Repurpose error:", error);
    await supabase
      .from("projects")
      .update({ status: "failed" })
      .eq("id", projectId);

    return NextResponse.json(
      { error: "Repurposing failed" },
      { status: 500 }
    );
  }
}
