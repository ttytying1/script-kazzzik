"use client";

import { Button } from "@/components/ui/button";
import { Play, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-24 pb-20 px-4">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[128px]" />
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm mb-8">
          <Play className="w-3.5 h-3.5" />
          From video to 5 content formats
        </div>

        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-6">
          Turn any video into{" "}
          <span className="text-gradient">ready-to-post content</span>
        </h1>

        <p className="text-xl text-muted max-w-2xl mx-auto mb-10">
          Upload a video or paste a YouTube link. Repurp.ai transcribes it and
          generates a blog article, Twitter thread, LinkedIn post, SRT
          subtitles, and show notes — in seconds.
        </p>

        <div className="flex items-center justify-center gap-4">
          <a href="/signup">
            <Button size="lg">
              Start for free <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </a>
          <a href="#how-it-works">
            <Button variant="secondary" size="lg">
              See how it works
            </Button>
          </a>
        </div>

        <p className="text-sm text-muted mt-4">
          No credit card required · 3 free projects
        </p>
      </div>
    </section>
  );
}
