import { ListMusic, Pause, SkipBack, SkipForward } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Faux product-UI stills for the interests bento, built to the Stageshow guide:
 * a believable window, quiet type, real words only on the thing the story is
 * about, and a crop that lets the window run off the card's edge.
 *
 * These are decorative illustrations, not live data, so they are hidden from
 * assistive tech — the card copy carries the meaning.
 */

function WindowTop({
  label,
  right,
}: {
  label: string;
  right?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border/70 px-3.5 py-2.5">
      <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
        <span className="size-1.5 rounded-full bg-brand" aria-hidden />
        {label}
      </span>
      {right}
    </div>
  );
}

export function ScorecardVignette() {
  return (
    <div
      aria-hidden="true"
      className="h-full w-full overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[0_24px_50px_-38px_rgb(var(--shadow-color)/0.9)]"
    >
      <WindowTop
        label="Match centre"
        right={
          <span className="inline-flex items-center gap-1.5 rounded-full bg-destructive/10 px-2 py-0.5 text-[9px] font-medium text-destructive">
            <span className="size-1.5 rounded-full bg-destructive motion-safe:animate-pulse-soft" />
            Live
          </span>
        }
      />

      <div className="px-4 pb-4 pt-3">
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
          Test · Day 3
        </p>

        <div className="mt-2 flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium text-foreground">South Africa</p>
            <p className="mt-1 font-serif text-3xl leading-none tabular-nums text-foreground">
              214<span className="text-lg text-muted-foreground">/4</span>
            </p>
          </div>
          <p className="pb-1 font-mono text-[10px] tabular-nums text-muted-foreground">RR 3.42</p>
        </div>

        <div className="mt-4 space-y-2">
          {[
            { name: "Markram", runs: "68", balls: "124", strike: true },
            { name: "Bavuma", runs: "41", balls: "87", strike: false },
            { name: "Verreynne", runs: "27", balls: "39", strike: false },
          ].map((batter) => (
            <div
              key={batter.name}
              className="flex items-center justify-between gap-2 text-[11px]"
            >
              <span className="flex items-center gap-1.5 text-foreground/80">
                <span
                  className={cn(
                    "size-1 rounded-full",
                    batter.strike ? "bg-brand" : "bg-transparent",
                  )}
                />
                {batter.name}
              </span>
              <span className="font-mono tabular-nums text-muted-foreground">
                {batter.runs}{" "}
                <span className="text-muted-foreground/60">({batter.balls})</span>
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
              Last 6 overs
            </p>
            <p className="font-mono text-[9px] tabular-nums text-muted-foreground">14 runs</p>
          </div>
          <div className="mt-1.5 grid grid-cols-6 gap-1">
            {[4, 1, "·", 2, 6, 1].map((run, index) => (
              <span
                key={index}
                className={cn(
                  "flex h-5 items-center justify-center rounded-[3px] font-mono text-[9px] tabular-nums",
                  run === 4 || run === 6
                    ? "bg-brand/20 text-brand"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {run}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 hidden md:block">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
              Last 10 overs
            </p>
          </div>
          <div className="mt-1.5 flex h-7 items-end gap-1">
            {[42, 55, 38, 62, 48, 70, 58, 76, 64, 82].map((height, index) => (
              <span
                key={index}
                className="flex-1 rounded-t-[2px] bg-brand/25"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>

        <div className="mt-3 hidden items-center justify-between border-t border-border/60 pt-2.5 md:flex">
          <p className="text-[10px] text-muted-foreground">
            Partnership <span className="text-foreground">84</span>
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
            Session 2
          </p>
        </div>
      </div>
    </div>
  );
}

export function NowPlayingVignette() {
  return (
    <div
      aria-hidden="true"
      className="h-full w-full overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[0_24px_50px_-38px_rgb(var(--shadow-color)/0.9)]"
    >
      <WindowTop
        label="Now playing"
        right={<ListMusic className="size-3.5 text-muted-foreground" />}
      />

      <div className="flex items-center gap-3 px-3.5 py-3.5">
        <span className="relative block size-14 shrink-0 overflow-hidden rounded-lg bg-[radial-gradient(circle_at_30%_24%,#e7eeda,#9db386_46%,#4d6742_100%)]">
          <span className="absolute inset-[10%] rounded-full border border-white/25" />
          <span className="absolute inset-[34%] rounded-full border border-white/20" />
          <span className="absolute inset-[44%] rounded-full bg-[#1b2015]/75" />
          <span className="absolute inset-[48%] rounded-full bg-[#f1ece2]/80" />
        </span>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-foreground">Aadat</p>
          <p className="truncate text-[11px] text-muted-foreground">Atif Aslam</p>

          <div className="mt-2.5 flex items-center gap-2">
            <span className="font-mono text-[9px] tabular-nums text-muted-foreground">1:42</span>
            <span className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
              <span className="block h-full w-[41%] rounded-full bg-brand" />
            </span>
            <span className="font-mono text-[9px] tabular-nums text-muted-foreground">4:12</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border/60 px-3.5 py-2.5">
        <span className="flex items-center gap-2.5 text-muted-foreground">
          <SkipBack className="size-3.5" />
          <span className="flex size-6 items-center justify-center rounded-full bg-foreground text-background">
            <Pause className="size-3 fill-current" />
          </span>
          <SkipForward className="size-3.5" />
        </span>

        <span className="flex h-5 items-end gap-[3px]">
          {[6, 12, 9, 16, 11, 7, 14, 8, 5, 10, 13, 6].map((height, index) => (
            <span
              key={index}
              className={cn(
                "w-[2px] rounded-full",
                index < 5 ? "bg-brand/80" : "bg-muted-foreground/25",
              )}
              style={{ height }}
            />
          ))}
        </span>
      </div>
    </div>
  );
}
