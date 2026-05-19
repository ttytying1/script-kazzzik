export type RepurposeFormat =
  | "article"
  | "twitter_thread"
  | "linkedin_post"
  | "subtitles"
  | "show_notes";

export interface RepurposeOutput {
  format: RepurposeFormat;
  content: string;
  label: string;
  icon: string;
}

export interface Project {
  id: string;
  user_id: string;
  title: string;
  source_type: "upload" | "youtube";
  source_url?: string;
  source_file_path?: string;
  transcript: string | null;
  outputs: RepurposeOutput[];
  status: "uploading" | "transcribing" | "repurposing" | "completed" | "failed";
  created_at: string;
}

export interface UserProfile {
  id: string;
  email: string;
  plan: "free" | "pro";
  credits_used: number;
  credits_limit: number;
}

export const FORMAT_CONFIG: Record<
  RepurposeFormat,
  { label: string; icon: string; description: string }
> = {
  article: {
    label: "Blog Article",
    icon: "FileText",
    description: "SEO-optimized long-form article",
  },
  twitter_thread: {
    label: "Twitter/X Thread",
    icon: "MessageSquare",
    description: "Engaging viral thread",
  },
  linkedin_post: {
    label: "LinkedIn Post",
    icon: "Briefcase",
    description: "Professional thought-leadership post",
  },
  subtitles: {
    label: "SRT Subtitles",
    icon: "Subtitles",
    description: "Timed subtitles file (.srt)",
  },
  show_notes: {
    label: "Show Notes",
    icon: "List",
    description: "Structured podcast/video notes",
  },
};
