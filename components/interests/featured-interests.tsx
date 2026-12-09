import Link from "next/link";
import { ArrowDown, ArrowUpRight, Music, Trophy } from "lucide-react";
import { BentoItem } from "@/components/aceternity/bento-grid";
import { NowPlayingPanel, ScorecardPanel } from "@/components/interests/interest-vignettes";
import { cn } from "@/lib/utils";

function meta(title: string, index: number) {
  const slug = title.toLowerCase().replace(/\s+/g, "-");
  return `/${slug} · ${String(index + 1).padStart(2, "0")}`;
}

export function SportFeatureCard({
  title,
  description,
  index,
  delay = 0,
}: {
  title: string;
  description: string;
  index: number;
  delay?: number;
}) {
  return (
    <BentoItem delay={delay} className="min-h-[360px] p-0 md:col-span-2">
      <div className="relative flex h-full flex-col md:flex-row">
        <div className="relative flex flex-col bg-[radial-gradient(130%_120%_at_0%_0%,rgba(0,122,77,0.07),transparent_55%),radial-gradient(110%_100%_at_100%_100%,rgba(255,182,18,0.09),transparent_55%)] p-6 sm:p-7 md:w-[45%] md:shrink-0">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-brand/10 text-brand ring-1 ring-brand/15 transition-transform duration-500 group-hover:-rotate-6">
                <Trophy className="size-5" aria-hidden />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Match days
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {meta(title, index)}
            </span>
          </div>

          <div className="my-auto max-w-sm py-6">
            <h2 className="text-[2rem] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[2.4rem]">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
            <Link
              href="#sporting-loyalties"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-colors hover:text-brand/80"
            >
              Meet the teams
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </Link>
          </div>
        </div>

        <div className="relative min-h-[320px] flex-1 p-2.5 sm:p-3 md:min-h-0">
          <div className="relative h-full overflow-hidden rounded-2xl border border-black/10 shadow-[0_24px_50px_-38px_rgba(0,0,0,0.55)] dark:border-white/10">
            <ScorecardPanel />
          </div>
        </div>
      </div>
    </BentoItem>
  );
}

export function MusicFeatureCard({
  title,
  description,
  index,
  delay = 0,
}: {
  title: string;
  description: string;
  index: number;
  delay?: number;
}) {
  return (
    <BentoItem delay={delay} className="min-h-[360px] p-0">
      <div className="flex h-full flex-col bg-[radial-gradient(120%_100%_at_0%_0%,rgba(47,211,160,0.08),transparent_60%)]">
        <div className="p-2.5 pb-0 sm:p-3 sm:pb-0">
          <div className="relative h-[170px] overflow-hidden rounded-2xl border border-black/10 shadow-[0_24px_50px_-38px_rgba(0,0,0,0.55)] dark:border-white/10">
            <NowPlayingPanel />
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5 pt-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-brand/10 text-brand ring-1 ring-brand/15 transition-transform duration-500 group-hover:-rotate-6">
                <Music className="size-4" aria-hidden />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                On repeat
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {meta(title, index)}
            </span>
          </div>

          <h2 className="mt-5 text-2xl font-semibold tracking-[-0.03em]">{title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>

          <Link
            href="/music"
            className={cn(
              "mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-brand",
              "transition-colors hover:text-brand/80",
            )}
          >
            Open the playlist
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </BentoItem>
  );
}
