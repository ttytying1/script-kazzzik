"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, Globe, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";

type SourceType = "upload" | "youtube";

export default function NewProjectPage() {
  const router = useRouter();
  const [sourceType, setSourceType] = useState<SourceType>("youtube");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setError("Not authenticated");
      setLoading(false);
      return;
    }

    let sourceFilePath: string | null = null;
    let sourceUrl: string | null = null;

    if (sourceType === "upload" && file) {
      const ext = file.name.split(".").pop();
      const path = `${user.id}/${Date.now()}.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from("videos")
        .upload(path, file);

      if (uploadError) {
        setError(uploadError.message);
        setLoading(false);
        return;
      }
      sourceFilePath = path;
    } else if (sourceType === "youtube") {
      sourceUrl = youtubeUrl;
    }

    const { data: project, error: dbError } = await supabase
      .from("projects")
      .insert({
        user_id: user.id,
        title: title || "Untitled project",
        source_type: sourceType,
        source_url: sourceUrl,
        source_file_path: sourceFilePath,
        status: "transcribing",
      })
      .select()
      .single();

    if (dbError || !project) {
      setError(dbError?.message || "Failed to create project");
      setLoading(false);
      return;
    }

    // Trigger the processing pipeline
    try {
      await fetch("/api/transcribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId: project.id }),
      });
    } catch {
      // Pipeline will be picked up asynchronously
    }

    router.push(`/project/${project.id}`);
  };

  return (
    <div className="max-w-xl mx-auto">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to projects
      </Link>

      <h1 className="text-2xl font-bold mb-6">New project</h1>

      <form onSubmit={handleSubmit}>
        {error && (
          <div className="p-3 rounded-lg bg-error/10 text-error text-sm mb-4">
            {error}
          </div>
        )}

        {/* Source type toggle */}
        <div className="flex gap-2 mb-6">
          <button
            type="button"
            onClick={() => setSourceType("youtube")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border transition-colors cursor-pointer ${
              sourceType === "youtube"
                ? "border-primary bg-primary/10 text-primary"
                : "border-card-border bg-card text-muted hover:text-foreground"
            }`}
          >
            <Globe className="w-4 h-4" />
            YouTube URL
          </button>
          <button
            type="button"
            onClick={() => setSourceType("upload")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border transition-colors cursor-pointer ${
              sourceType === "upload"
                ? "border-primary bg-primary/10 text-primary"
                : "border-card-border bg-card text-muted hover:text-foreground"
            }`}
          >
            <Upload className="w-4 h-4" />
            Upload file
          </button>
        </div>

        {/* Title */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1.5">
            Project title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="My podcast episode 42"
            className="w-full px-4 py-2.5 rounded-xl bg-card border border-card-border text-foreground placeholder:text-muted focus:outline-none focus:border-primary/50 transition-colors"
          />
        </div>

        {/* Source input */}
        {sourceType === "youtube" ? (
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1.5">
              YouTube URL
            </label>
            <input
              type="url"
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              required
              placeholder="https://youtube.com/watch?v=..."
              className="w-full px-4 py-2.5 rounded-xl bg-card border border-card-border text-foreground placeholder:text-muted focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>
        ) : (
          <div className="mb-6">
            <label className="block text-sm font-medium mb-1.5">
              Video file
            </label>
            <Card className="border-dashed">
              <label className="flex flex-col items-center justify-center py-6 cursor-pointer">
                <Upload className="w-8 h-8 text-muted mb-2" />
                <span className="text-sm text-muted">
                  {file ? file.name : "Click to upload (MP4, MOV, WebM)"}
                </span>
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                  className="hidden"
                />
              </label>
            </Card>
          </div>
        )}

        <Button type="submit" className="w-full" size="lg" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Processing…
            </>
          ) : (
            "Start repurposing"
          )}
        </Button>
      </form>
    </div>
  );
}
