"use client";

import { Upload, Languages, Sparkles, Download } from "lucide-react";
import { Card } from "@/components/ui/card";

const steps = [
  {
    icon: Upload,
    title: "Upload or paste",
    desc: "Drop a video file or paste a YouTube URL. We handle MP4, MOV, WebM up to 500MB.",
  },
  {
    icon: Languages,
    title: "AI transcription",
    desc: "Whisper transcribes your video with timestamps — 98+ languages supported.",
  },
  {
    icon: Sparkles,
    title: "Smart repurposing",
    desc: "GPT-4o transforms the transcript into 5 format-optimized outputs tailored to each platform.",
  },
  {
    icon: Download,
    title: "Edit & export",
    desc: "Tweak any output in the editor, then copy or download. Done in under 60 seconds.",
  },
];

export function Steps() {
  return (
    <section id="how-it-works" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          Four steps. Zero writers.
        </h2>
        <p className="text-muted text-center mb-16 max-w-xl mx-auto">
          From raw video to publishable content — the entire pipeline runs in
          under a minute.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <Card key={i} hover className="text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <step.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-xs text-primary font-mono mb-2">
                STEP {i + 1}
              </div>
              <h3 className="font-semibold mb-2">{step.title}</h3>
              <p className="text-sm text-muted">{step.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
