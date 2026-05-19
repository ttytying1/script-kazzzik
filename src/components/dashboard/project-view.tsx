"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Copy, Download, Check, Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";
import { createClient } from "@/lib/supabase/client";
import {
  FileText,
  MessageSquare,
  Briefcase,
  Subtitles,
  List,
} from "lucide-react";
import type { Project, RepurposeFormat, RepurposeOutput } from "@/types";

const formatIcons: Record<RepurposeFormat, React.ElementType> = {
  article: FileText,
  twitter_thread: MessageSquare,
  linkedin_post: Briefcase,
  subtitles: Subtitles,
  show_notes: List,
};

const formatLabels: Record<RepurposeFormat, string> = {
  article: "Blog Article",
  twitter_thread: "Twitter/X Thread",
  linkedin_post: "LinkedIn Post",
  subtitles: "SRT Subtitles",
  show_notes: "Show Notes",
};

const statusConfig: Record<
  Project["status"],
  { label: string; variant: "default" | "success" | "warning" | "error" }
> = {
  uploading: { label: "Uploading…", variant: "warning" },
  transcribing: { label: "Transcribing…", variant: "warning" },
  repurposing: { label: "Repurposing…", variant: "default" },
  completed: { label: "Completed", variant: "success" },
  failed: { label: "Failed", variant: "error" },
};

export function ProjectView({ project: initial }: { project: Project }) {
  const [project, setProject] = useState<Project>(initial);
  const [activeTab, setActiveTab] = useState<RepurposeFormat>("article");
  const [copied, setCopied] = useState(false);
  const [retrying, setRetrying] = useState(false);

  // Poll for status updates
  useEffect(() => {
    if (project.status === "completed" || project.status === "failed") return;

    const interval = setInterval(async () => {
      const supabase = createClient();
      const { data } = await supabase
        .from("projects")
        .select("*")
        .eq("id", project.id)
        .single();

      if (data) {
        setProject(data as Project);
        if (data.status === "completed" || data.status === "failed") {
          clearInterval(interval);
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [project.id, project.status]);

  const handleCopy = async () => {
    const output = project.outputs?.find((o) => o.format === activeTab);
    if (!output) return;
    await navigator.clipboard.writeText(output.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const output = project.outputs?.find((o) => o.format === activeTab);
    if (!output) return;
    const ext = activeTab === "subtitles" ? "srt" : "md";
    const blob = new Blob([output.content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${project.title.replace(/\s+/g, "-")}-${activeTab}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRetry = async () => {
    setRetrying(true);
    try {
      await fetch("/api/transcribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId: project.id }),
      });
      setProject({ ...project, status: "transcribing" });
    } catch {
      // ignore
    }
    setRetrying(false);
  };

  const status = statusConfig[project.status];
  const activeOutput = project.outputs?.find((o) => o.format === activeTab);

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1 text-sm text-muted hover:text-foreground transition-colors mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to projects
      </Link>

      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold mb-1">{project.title}</h1>
          <div className="flex items-center gap-3">
            <Badge variant={status.variant}>{status.label}</Badge>
            <span className="text-sm text-muted">
              {new Date(project.created_at).toLocaleDateString()}
            </span>
          </div>
        </div>
        {project.status === "failed" && (
          <Button variant="secondary" size="sm" onClick={handleRetry} disabled={retrying}>
            <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${retrying ? "animate-spin" : ""}`} />
            Retry
          </Button>
        )}
      </div>

      {/* Loading states */}
      {project.status !== "completed" && project.status !== "failed" && (
        <Card className="text-center py-16">
          <Spinner className="w-8 h-8 text-primary mx-auto mb-4" />
          <h2 className="text-lg font-semibold mb-2">
            {project.status === "transcribing"
              ? "Transcribing your video…"
              : project.status === "repurposing"
              ? "Generating content formats…"
              : "Processing…"}
          </h2>
          <p className="text-sm text-muted">This usually takes 30–60 seconds</p>
        </Card>
      )}

      {/* Failed state */}
      {project.status === "failed" && (
        <Card className="text-center py-16">
          <p className="text-error mb-4">
            Something went wrong processing this video. Please try again.
          </p>
        </Card>
      )}

      {/* Completed state */}
      {project.status === "completed" && project.outputs && (
        <>
          {/* Transcript preview */}
          {project.transcript && (
            <Card className="mb-6">
              <h3 className="text-sm font-medium text-muted mb-2">
                Transcript
              </h3>
              <p className="text-sm line-clamp-4 whitespace-pre-wrap">
                {project.transcript.slice(0, 500)}…
              </p>
            </Card>
          )}

          {/* Format tabs */}
          <div className="flex gap-2 overflow-x-auto mb-6 pb-1">
            {project.outputs.map((output) => {
              const Icon = formatIcons[output.format];
              const isActive = activeTab === output.format;
              return (
                <button
                  key={output.format}
                  onClick={() => setActiveTab(output.format)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? "bg-primary/10 text-primary border border-primary/30"
                      : "bg-card border border-card-border text-muted hover:text-foreground"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {formatLabels[output.format]}
                </button>
              );
            })}
          </div>

          {/* Output content */}
          {activeOutput && (
            <Card className="relative">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">
                  {formatLabels[activeOutput.format]}
                </h3>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" onClick={handleCopy}>
                    {copied ? (
                      <Check className="w-3.5 h-3.5 mr-1.5 text-success" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 mr-1.5" />
                    )}
                    {copied ? "Copied" : "Copy"}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={handleDownload}>
                    <Download className="w-3.5 h-3.5 mr-1.5" />
                    Download
                  </Button>
                </div>
              </div>
              <div className="prose prose-invert max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed bg-transparent p-0">
                  {activeOutput.content}
                </pre>
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
