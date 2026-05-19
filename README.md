# Repurp.ai

Turn any video into 5 ready-to-post content formats — blog article, Twitter/X thread, LinkedIn post, SRT subtitles, and show notes.

## Stack

- **Next.js 15** (App Router, TypeScript, Tailwind CSS 4)
- **Supabase** (Auth, PostgreSQL, Storage)
- **OpenAI** (Whisper for transcription, GPT-4o for repurposing)
- **Vercel** (deployment)

## Getting Started

### 1. Supabase Setup

Create a [Supabase](https://supabase.com) project and run the schema in `supabase/schema.sql` via the SQL editor.

### 2. Environment Variables

```bash
cp .env.example .env.local
```

Fill in your keys:

| Variable | Where to get |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API → anon public |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project Settings → API → service_role secret |
| `OPENAI_API_KEY` | [OpenAI API Keys](https://platform.openai.com/api-keys) |
| `YOUTUBE_API_KEY` | [Google Cloud Console](https://console.cloud.google.com/) (optional) |

### 3. Install & Run

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── login/page.tsx        # Login
│   ├── signup/page.tsx       # Signup
│   ├── auth/callback/        # Supabase auth callback
│   ├── dashboard/
│   │   ├── page.tsx          # Project list
│   │   └── new/page.tsx      # New project form
│   ├── project/[id]/         # Project detail + outputs
│   └── api/
│       ├── transcribe/       # Whisper transcription pipeline
│       ├── repurpose/        # GPT-4o content generation
│       └── youtube/          # YouTube URL parsing
├── components/
│   ├── ui/                   # Button, Card, Badge, Spinner
│   ├── landing/              # Hero, Steps, Formats, Pricing, Footer
│   └── dashboard/            # Shell, Content, ProjectView
├── lib/supabase/             # Client, Server, Middleware
└── types/index.ts            # TypeScript types
```

## Pipeline

1. **Input** — User uploads video or pastes YouTube URL
2. **Transcribe** — Whisper API generates transcript with timestamps
3. **Repurpose** — GPT-4o generates 5 format-optimized outputs in parallel
4. **Export** — Copy to clipboard or download as .md / .srt

## Pricing Tiers

| Feature | Free | Pro ($29/mo) |
|---------|------|-------------|
| Projects/month | 3 | Unlimited |
| Input | YouTube URL | Upload + YouTube |
| Output formats | All 5 | All 5 |
| Export | Copy | Copy + Download |
| Priority processing | — | ✓ |
| API access | — | ✓ |
