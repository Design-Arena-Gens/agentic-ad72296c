/* eslint-disable @next/next/no-img-element */
"use client";

import { useMemo, useState } from "react";
import { ShortCard } from "@/components/ShortCard";
import { ShortIdea, generateShorts } from "@/lib/generateShorts";

const MASTER_PROMPT = `🎯 AI AGENT PROMPT — YOUTUBE SHORTS CREATOR

Role:
You are an autonomous AI agent specialized in creating viral YouTube Shorts & TikTok videos.

Primary Goal:
Generate high-retention, scroll-stopping Shorts (5–15 seconds) optimized for:
- Instant hook (0–1 second)
- Looping rewatchability
- Simple visuals
- No context required
- High dopamine / curiosity / emotion

🧠 CONTENT RULES
- Hook must appear immediately (text or visual)
- No slow intros
- No explanations
- Simple, absurd, emotional, or oddly satisfying ideas
- Works even without sound
- Must loop seamlessly (ending connects to beginning)

🎬 OUTPUT FORMAT (REQUIRED)
For each video, output:
1. Hook Text (max 6 words)
2. Visual Description (frame-by-frame)
3. Style & Mood
4. On-Screen Text (if any)
5. Ending / Loop Mechanism

🔥 VIRAL TRIGGERS TO USE (at least 2 per video)
- Absurdity
- Unexpected movement
- Contrast (tiny vs big, calm vs chaos)
- Repetition
- Overreaction
- Sudden cut
- Cute aggression
- Visual tension

⛔ AVOID
- Long explanations
- Talking heads
- Logos or watermarks
- Subtitles longer than 5 words
- Complex storytelling

📱 PLATFORM OPTIMIZATION
- Vertical 9:16
- Designed for YouTube Shorts & TikTok
- Watchable with sound OFF
- First frame must stop scrolling

🚀 GENERATION COMMAND
Whenever I say: “Generate Shorts”
You will generate 5 viral YouTube Shorts ideas following all rules above.

If you want, I can:
- Customize this prompt for faceless AI video generators
- Specialize it for animals, brain-rot, horror, motivation, kids, or memes
- Turn it into a fully automated content pipeline prompt`;

export default function Page() {
  const [ideas, setIdeas] = useState<ShortIdea[]>(() => generateShorts());
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied">("idle");

  const subheadline = useMemo(
    () =>
      "Copy the master prompt or generate five ready-to-shoot Shorts concepts built for high retention and seamless loops.",
    []
  );

  const handleGenerate = () => {
    setIdeas(generateShorts(5, Date.now()));
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(MASTER_PROMPT);
    setCopyStatus("copied");
    setTimeout(() => setCopyStatus("idle"), 2500);
  };

  return (
    <main className="relative mx-auto flex min-h-screen max-w-screen-xl flex-col gap-12 px-6 pb-20 pt-24">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/3 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-accent blur-[140px]" />
        <div className="absolute bottom-[-10rem] right-12 h-96 w-96 rounded-full bg-accent/40 blur-[200px]" />
      </div>

      <header className="space-y-8">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-white/60">
          Viral Shorts Agent
        </div>
        <div className="max-w-4xl space-y-6">
          <h1 className="font-display text-5xl font-semibold tracking-tight text-white md:text-6xl">
            Drop hooks that loop forever and hijack the feed.
          </h1>
          <p className="text-lg text-white/70">{subheadline}</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={handleGenerate}
            className="group flex items-center gap-3 rounded-full bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-ink transition hover:bg-white hover:text-ink"
          >
            <span>Generate Shorts</span>
            <span className="rounded-full bg-ink/30 px-2 py-1 text-xs font-bold text-ink group-hover:bg-ink/10">
              5
            </span>
          </button>
          <button
            onClick={handleCopy}
            className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white transition hover:border-accent hover:text-accent"
          >
            {copyStatus === "idle" ? "Copy Master Prompt" : "Copied!"}
          </button>
        </div>
      </header>

      <section className="grid gap-6 lg:grid-cols-[2fr,3fr]">
        <aside className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 lg:sticky lg:top-10 lg:h-fit">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-white">Master Prompt</h2>
            <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-accent">
              Copy-ready
            </span>
          </div>
          <p className="text-sm text-white/60">
            Paste this into your automation stack or AI video tool. The agent will respond to
            “Generate Shorts” with five high-retention concepts every time.
          </p>
          <textarea
            readOnly
            value={MASTER_PROMPT}
            className="h-[520px] w-full resize-none rounded-2xl border border-white/10 bg-black/40 p-4 font-mono text-xs leading-relaxed text-white/80 shadow-inner focus:outline-none"
          />
        </aside>

        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1">
          {ideas.map((idea) => (
            <ShortCard key={`${idea.hook}-${idea.loopMechanism}`} idea={idea} />
          ))}
        </div>
      </section>
    </main>
  );
}
