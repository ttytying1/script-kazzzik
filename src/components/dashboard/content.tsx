"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Video, Globe, Clock } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/types";

const statusMap: Record<
  Project["status"],
  { label: string; variant: "default" | "success" | "warning" | "error" }
> = {
  uploading: { label: "Uploading", variant: "warning" },
  transcribing: { label: "Transcribing", variant: "warning" },
  repurposing: { label: "Repurposing", variant: "default" },
  completed: { label: "Completed", variant: "success" },
  failed: { label: "Failed", variant: "error" },
};

export function DashboardContent({ projects }: { projects: Project[] }) {
  return (
    <>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Projects</h1>
          <p className="text-sm text-muted">
            {projects.length} project{projects.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link href="/dashboard/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New project
          </Button>
        </Link>
      </div>

      {projects.length === 0 ? (
        <Card className="text-center py-16">
          <Video className="w-12 h-12 text-muted mx-auto mb-4" />
          <h2 className="text-lg font-semibold mb-2">No projects yet</h2>
          <p className="text-muted text-sm mb-6">
            Upload a video or paste a YouTube URL to get started.
          </p>
          <Link href="/dashboard/new">
            <Button>Create your first project</Button>
          </Link>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((p) => {
            const status = statusMap[p.status];
            return (
              <Link key={p.id} href={`/project/${p.id}`}>
                <Card hover className="h-full">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {p.source_type === "youtube" ? (
                        <Globe className="w-4 h-4 text-error" />
                      ) : (
                        <Video className="w-4 h-4 text-primary" />
                      )}
                      <span className="text-xs text-muted uppercase">
                        {p.source_type}
                      </span>
                    </div>
                    <Badge variant={status.variant}>{status.label}</Badge>
                  </div>
                  <h3 className="font-medium mb-2 line-clamp-2">{p.title}</h3>
                  <div className="flex items-center gap-1 text-xs text-muted">
                    <Clock className="w-3 h-3" />
                    {new Date(p.created_at).toLocaleDateString()}
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
