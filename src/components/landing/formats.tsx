"use client";

import {
  FileText,
  MessageSquare,
  Briefcase,
  Subtitles,
  List,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import type { RepurposeFormat } from "@/types";

const formats: {
  format: RepurposeFormat;
  icon: React.ElementType;
  title: string;
  desc: string;
  example: string;
}[] = [
  {
    format: "article",
    icon: FileText,
    title: "Blog Article",
    desc: "SEO-optimized long-form article with headings, meta description, and internal linking suggestions.",
    example: "1,200–2,000 words with H2/H3 structure",
  },
  {
    format: "twitter_thread",
    icon: MessageSquare,
    title: "Twitter/X Thread",
    desc: "Hook-first viral thread with numbered tweets, CTA, and hashtag suggestions.",
    example: "5–12 tweets with viral hook & CTA",
  },
  {
    format: "linkedin_post",
    icon: Briefcase,
    title: "LinkedIn Post",
    desc: "Thought-leadership post with line breaks, emoji accents, and professional tone.",
    example: "800–1,300 chars with hook & CTA",
  },
  {
    format: "subtitles",
    icon: Subtitles,
    title: "SRT Subtitles",
    desc: "Timed subtitle file ready for YouTube, Vimeo, or any video platform.",
    example: ".srt file with timestamps",
  },
  {
    format: "show_notes",
    icon: List,
    title: "Show Notes",
    desc: "Structured notes with key takeaways, timestamps, and resource links.",
    example: "Summary + 5-8 timestamped sections",
  },
];

export function Formats() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          Five outputs, one video
        </h2>
        <p className="text-muted text-center mb-16 max-w-xl mx-auto">
          Every format is optimized for its platform — tone, length, structure,
          and CTAs are all dialed in.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {formats.map((f) => (
            <Card key={f.format} hover>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold">{f.title}</h3>
              </div>
              <p className="text-sm text-muted mb-3">{f.desc}</p>
              <p className="text-xs font-mono text-primary/70">{f.example}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
