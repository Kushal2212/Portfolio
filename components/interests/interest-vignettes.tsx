import { ListMusic, Pause, SkipBack, SkipForward } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Decorative, full-bleed stills for the two feature cards on the Interests
 * page. They are illustrations rather than live data, so they are hidden from
 * assistive technology — the card copy carries the meaning.
 */

const batters = [
  { name: "Markram", runs: "68", balls: "124", strike: true },
  { name: "Bavuma", runs: "41", balls: "87", strike: false },
  { name: "Verreynne", runs: "27", balls: "39", strike: false },
];

const lastSix: (number | string)[] = [4, 1, "·", 2, 6, 1];

const waveform = [6, 12, 9, 16, 11, 7, 14, 8, 5, 10, 13, 6];

export function ScorecardPanel() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-[linear-gradient(155deg,#0c4432_0%,#072a1e_48%,#041a13_100%)] text-white"
    >
      <div className="absolute -right-20 -top-24 size-72 rounded-full bg-[radial-gradient(circle,rgba(255,182,18,0.22),transparent_65%)]" />
      <div className="absolute -bottom-24 -left-20 size-64 rounded-full bg-[radial-gradient(circle,rgba(0,122,77,0.38),transparent_68%)]" />
      <div className="absolute inset-0 opacity-[0.09] [background-image:linear-gradient(rgba(255,255,255,0.55)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.55)_1px,transparent_1px)] [background-size:34px_34px]" />

      <div className="relative flex h-full flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/80">
            <span className="size-1.5 rounded-full bg-[#ffb612] motion-safe:animate-pulse-soft" />
            Live · Test
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/45">
            Day 3 · Session 2
          </span>
        </div>

        <div className="mt-4 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/45">
              South Africa
            </p>
            <p className="mt-1 font-serif text-[3.15rem] leading-none tabular-nums sm:text-[3.4rem]">
              214<span className="text-2xl text-white/45">/4</span>
            </p>
          </div>
          <div className="pb-1 text-right">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">
              Run rate
            </p>
            <p className="mt-1 font-mono text-sm tabular-nums text-white/80">3.42</p>
          </div>
        </div>

        <div className="mt-4 space-y-1.5">
          {batters.map((batter) => (
            <div key={batter.name} className="flex items-center justify-between gap-2 text-[11px]">
              <span className="flex items-center gap-1.5 text-white/75">
                <span
                  className={cn(
                    "size-1 rounded-full",
                    batter.strike ? "bg-[#ffb612]" : "bg-transparent",
                  )}
                />
                {batter.name}
              </span>
              <span className="font-mono tabular-nums text-white/55">
                {batter.runs} <span className="text-white/30">({batter.balls})</span>
              </span>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-3">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/40">
              Last 6 overs
            </p>
            <p className="font-mono text-[9px] tabular-nums text-white/45">14 runs</p>
          </div>
          <div className="mt-1.5 grid grid-cols-6 gap-1">
            {lastSix.map((run, index) => (
              <span
                key={index}
                className={cn(
                  "flex h-5 items-center justify-center rounded-[3px] font-mono text-[9px] tabular-nums",
                  run === 4 || run === 6
                    ? "bg-[#ffb612]/20 text-[#ffd77a]"
                    : "bg-white/10 text-white/60",
                )}
              >
                {run}
              </span>
            ))}
          </div>
          <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2.5">
            <p className="text-[10px] text-white/45">
              Partnership <span className="font-medium text-white/80">84</span>
            </p>
            <span className="inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-white/35">
              RSA
              <span className="h-2.5 w-5 rounded-[2px] bg-[linear-gradient(90deg,#007a4d,#ffb612)]" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NowPlayingPanel() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-[linear-gradient(150deg,#0a2a3a_0%,#061a24_50%,#050f16_100%)] text-white"
    >
      <div className="absolute -left-12 -top-16 size-56 rounded-full bg-[radial-gradient(circle,rgba(47,211,160,0.26),transparent_65%)]" />

      <div className="absolute -right-16 top-1/2 size-60 -translate-y-1/2 motion-safe:animate-spin-slow">
        <div className="relative size-full rounded-full bg-[repeating-radial-gradient(circle_at_50%_50%,#111d22_0px,#111d22_2px,#0a1317_2px,#0a1317_4px)] shadow-[0_24px_50px_-22px_rgba(0,0,0,0.85)] ring-1 ring-white/10">
          <div className="absolute inset-[33%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#cfe0bb,#93ab7b_55%,#4d6742_100%)]">
            <div className="absolute inset-[42%] rounded-full bg-[#061a24]" />
            <div className="absolute inset-[47%] rounded-full bg-white/70" />
          </div>
          <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_210deg,transparent,rgba(255,255,255,0.1)_40deg,transparent_100deg)]" />
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-[#061a24] via-[#061a24]/70 to-transparent" />

      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/60">
            <span className="size-1.5 rounded-full bg-[#2fd3a0]" />
            Now playing
          </span>
          <ListMusic className="size-3.5 text-white/40" />
        </div>

        <div className="max-w-[64%]">
          <p className="truncate text-lg font-medium leading-tight text-white">Aadat</p>
          <p className="mt-0.5 truncate text-[11px] text-white/55">Atif Aslam</p>

          <div className="mt-3 flex items-center gap-2">
            <span className="font-mono text-[9px] tabular-nums text-white/45">1:42</span>
            <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
              <span className="block h-full w-[41%] rounded-full bg-[#2fd3a0]" />
            </span>
            <span className="font-mono text-[9px] tabular-nums text-white/45">4:12</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 text-white/60">
            <SkipBack className="size-3.5" />
            <span className="flex size-7 items-center justify-center rounded-full bg-white text-[#061a24]">
              <Pause className="size-3.5 fill-current" />
            </span>
            <SkipForward className="size-3.5" />
          </div>

          <span className="flex h-5 items-end gap-[3px]">
            {waveform.map((height, index) => (
              <span
                key={index}
                className={cn(
                  "w-[2px] rounded-full",
                  index < 5 ? "bg-[#2fd3a0]/80" : "bg-white/20",
                )}
                style={{ height }}
              />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}
