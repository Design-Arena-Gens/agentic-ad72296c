import { ShortIdea } from "@/lib/generateShorts";
import { clsx } from "clsx";

interface Props {
  idea: ShortIdea;
}

export function ShortCard({ idea }: Props) {
  return (
    <article
      className={clsx(
        "relative flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/5 p-6",
        "shadow-[0_30px_80px_-40px_rgba(249,115,22,0.65)] transition hover:border-accent hover:bg-white/10"
      )}
    >
      <header className="space-y-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
          Viral Short
        </span>
        <h3 className="font-display text-2xl font-semibold text-white">{idea.hook}</h3>
        <p className="text-sm text-white/70">
          Style &amp; Mood: <span className="text-white">{idea.styleAndMood}</span>
        </p>
        <p className="text-xs uppercase tracking-[0.25em] text-accent">
          Triggers: {idea.triggers.join(" · ")}
        </p>
      </header>

      <section className="space-y-2">
        <h4 className="font-display text-sm uppercase tracking-[0.3em] text-white/50">
          Visual Timeline
        </h4>
        <ul className="space-y-1 text-sm text-white/80">
          {idea.visuals.map((moment) => (
            <li key={`${idea.hook}-${moment.second}`} className="flex gap-3">
              <span className="w-12 shrink-0 font-semibold text-accent">{moment.second}</span>
              <span>{moment.description}</span>
            </li>
          ))}
        </ul>
      </section>

      {idea.onScreenText.length > 0 && (
        <section className="space-y-2">
          <h4 className="font-display text-sm uppercase tracking-[0.3em] text-white/50">
            On-Screen Text
          </h4>
          <ul className="flex flex-wrap gap-2">
            {idea.onScreenText.map((text) => (
              <li
                key={text}
                className="rounded-lg border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent"
              >
                {text}
              </li>
            ))}
          </ul>
        </section>
      )}

      <footer className="space-y-2">
        <h4 className="font-display text-sm uppercase tracking-[0.3em] text-white/50">
          Loop Mechanism
        </h4>
        <p className="text-sm text-white/80">{idea.loopMechanism}</p>
      </footer>
    </article>
  );
}
