"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Lock,
  MapPin,
  MousePointer2,
  Search,
  Sparkles,
} from "lucide-react";
import { SocialLinks } from "@/components/shared/social-links";
import type { Settings } from "@/lib/settings";

function LocalTime() {
  const [time, setTime] = React.useState<string>("");
  React.useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Kathmandu",
          hour12: false,
        }).format(new Date()),
      );
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
      {time ? `${time} NPT` : "\u00A0"}
    </span>
  );
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

/**
 * Same behaviour as Motion's hook, but with a server snapshot so the first
 * client render matches the server output. Reading matchMedia synchronously
 * during hydration makes React throw a text mismatch on reduced-motion devices.
 */
function useHeroReducedMotion() {
  return React.useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

const BADGE_MESSAGES = [
  "Full-stack engineer",
  "Next.js + Node.js",
  "AI for agriculture",
  "Madi, Sankhuwasabha",
];

const TYPING_PHRASES = [
  "a site that feels calm.",
  "a dashboard people use.",
  "a model for leaf disease.",
  "something worth shipping.",
];

type NameChar = {
  el: HTMLElement;
  weight: number;
  x: number;
  y: number;
  applied: string;
};

/**
 * Splits the name into word rows and character spans, then reacts to the
 * cursor. Letters get bolder and wider near the pointer; as soon as the
 * pointer moves away they settle back to a static weight.
 */
function HeroName({ name, reduce }: { name: string; reduce: boolean }) {
  const headingRef = React.useRef<HTMLHeadingElement>(null);

  const words = React.useMemo(() => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    return parts.length ? parts : [name];
  }, [name]);

  React.useEffect(() => {
    if (reduce) return;

    const heading = headingRef.current;
    if (!heading) return;

    const DEFAULT_WEIGHT = 350;
    const chars: NameChar[] = Array.from(
      heading.querySelectorAll<HTMLElement>("[data-hero-char]"),
    ).map((el) => ({
      el,
      weight: DEFAULT_WEIGHT,
      x: 0,
      y: 0,
      applied: "",
    }));

    if (!chars.length) return;

    let pointerX = -10_000;
    let pointerY = -10_000;
    let hasPointer = false;
    let needsMeasure = true;
    let frame = 0;
    let running = false;
    let cancelled = false;
    let bounds = { left: 0, top: 0, right: 0, bottom: 0 };

    const measure = () => {
      const headingRect = heading.getBoundingClientRect();
      bounds = {
        left: headingRect.left,
        top: headingRect.top,
        right: headingRect.right,
        bottom: headingRect.bottom,
      };
      for (const char of chars) {
        const rect = char.el.getBoundingClientRect();
        char.x = rect.left + rect.width / 2;
        char.y = rect.top + rect.height / 2;
      }
      needsMeasure = false;
    };

    const tick = () => {
      if (cancelled) return;
      if (needsMeasure) measure();

      const radius = Math.max(180, window.innerWidth * 0.16);
      const nearName =
        hasPointer &&
        pointerX > bounds.left - 220 &&
        pointerX < bounds.right + 220 &&
        pointerY > bounds.top - 160 &&
        pointerY < bounds.bottom + 160;

      let settled = true;

      for (const char of chars) {
        let target = DEFAULT_WEIGHT;

        if (nearName) {
          // Near the cursor: bolder and wider, with a soft falloff.
          const distance = Math.hypot(
            pointerX - char.x,
            (pointerY - char.y) * 0.8,
          );
          let falloff = Math.max(0, 1 - distance / radius);
          falloff = falloff * falloff * (3 - 2 * falloff);
          target = 200 + 600 * falloff;
        }

        char.weight += (target - char.weight) * 0.16;
        if (Math.abs(target - char.weight) < 0.4) {
          char.weight = target;
        } else {
          settled = false;
        }

        const weight = Math.round(char.weight);
        const width = Math.round(75 + 25 * ((char.weight - 200) / 600));
        const settings = `"wght" ${weight}, "wdth" ${width}`;
        if (settings !== char.applied) {
          char.el.style.fontVariationSettings = settings;
          char.applied = settings;
        }
      }

      if (settled) {
        running = false;
        return;
      }

      frame = requestAnimationFrame(tick);
    };

    const ensureRunning = () => {
      if (running || cancelled) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      hasPointer = true;
      needsMeasure = true;
      ensureRunning();
    };

    const onPointerEnd = () => {
      hasPointer = false;
      ensureRunning();
    };

    const onPointerOut = (event: MouseEvent) => {
      if (!event.relatedTarget) onPointerEnd();
    };

    const queueMeasure = () => {
      needsMeasure = true;
    };

    measure();

    // Re-measure after the rise animation and once webfonts settle, so the
    // proximity circles use the final glyph positions.
    const settle = window.setTimeout(measure, 1_400);
    if (document.fonts) {
      void document.fonts.ready.then(() => {
        if (!cancelled) measure();
      });
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerEnd);
    window.addEventListener("pointercancel", onPointerEnd);
    window.addEventListener("blur", onPointerEnd);
    window.addEventListener("scroll", queueMeasure, { passive: true });
    window.addEventListener("resize", queueMeasure);
    window.addEventListener("mouseout", onPointerOut);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      clearTimeout(settle);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerMove);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      window.removeEventListener("blur", onPointerEnd);
      window.removeEventListener("scroll", queueMeasure);
      window.removeEventListener("resize", queueMeasure);
      window.removeEventListener("mouseout", onPointerOut);
    };
  }, [name, reduce]);

  let charIndex = 0;

  return (
    <h1 ref={headingRef} className="hero-name text-center" aria-label={name}>
      {words.map((word, rowIndex) => (
        <span className="hero-name-row" aria-hidden="true" key={`${word}-${rowIndex}`}>
          {Array.from(word).map((character, index) => (
            <span
              key={`${character}-${index}`}
              className="hero-name-char"
              data-hero-char
              style={{ "--i": charIndex++ } as React.CSSProperties}
            >
              {character}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

/** Rotating pill above the headline — a quiet version of the reference badge. */
function RotatingBadge({ reduce }: { reduce: boolean }) {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(
      () => setIndex((value) => (value + 1) % BADGE_MESSAGES.length),
      3_200,
    );
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <div
      className="hero-rise inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-[11px] font-medium text-muted-foreground shadow-[0_1px_0_rgb(255_255_255/0.4)_inset,0_10px_30px_-24px_rgb(var(--shadow-color)/0.5)] backdrop-blur"
      style={{ "--hero-delay": "0.05s" } as React.CSSProperties}
    >
      <Sparkles className="size-3.5 text-brand" aria-hidden="true" />
      <span className="sr-only">Full-stack engineer based in Nepal</span>
      <span
        aria-hidden="true"
        key={index}
        className="hero-badge-cycle inline-block min-w-[12.5rem] text-center"
      >
        {BADGE_MESSAGES[index]}
      </span>
    </div>
  );
}

/** Types, pauses, deletes and moves to the next phrase. */
function useTypingSimulation(phrases: string[], reduce: boolean) {
  const [text, setText] = React.useState(phrases[0] ?? "");

  React.useEffect(() => {
    if (reduce) return;

    let cancelled = false;
    let index = 0;
    let position = (phrases[0] ?? "").length;
    let deleting = false;
    let timer = 0;

    const step = () => {
      if (cancelled) return;
      const phrase = phrases[index] ?? "";

      if (!deleting) {
        position += 1;
        setText(phrase.slice(0, position));
        if (position >= phrase.length) {
          deleting = true;
          timer = window.setTimeout(step, 2_200);
          return;
        }
        timer = window.setTimeout(step, 52 + Math.random() * 48);
        return;
      }

      position -= 1;
      setText(phrase.slice(0, Math.max(0, position)));
      if (position <= 0) {
        deleting = false;
        index = (index + 1) % phrases.length;
        timer = window.setTimeout(step, 320);
        return;
      }
      timer = window.setTimeout(step, 26 + Math.random() * 22);
    };

    timer = window.setTimeout(step, 2_400);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [phrases, reduce]);

  return reduce ? (phrases[0] ?? "") : text;
}

/** Isolated so the typing loop does not re-render the whole hero. */
function TypingCommandText({ reduce }: { reduce: boolean }) {
  const typed = useTypingSimulation(TYPING_PHRASES, reduce);

  return (
    <span
      aria-hidden="true"
      className="relative inline-block max-w-full whitespace-nowrap align-baseline text-foreground max-sm:overflow-hidden max-sm:text-ellipsis"
    >
      {typed}
      <span className="hero-caret" />
      <span className="hero-typing-tip hidden sm:inline-flex">
        <MousePointer2 className="size-2.5" aria-hidden="true" />
        your idea
      </span>
    </span>
  );
}

/** Dotted radial arch with tick marks behind the copy. */
function RadialDial() {
  const ticks = React.useMemo(() => {
    const cx = 600;
    const cy = 600;
    const radius = 540;

    // Round to a stable precision: server (Node) and client (browser) `Math.cos`
    // / `Math.sin` can differ in the last bit, which breaks SSR hydration.
    const round = (value: number) => Math.round(value * 1000) / 1000;

    return Array.from({ length: 57 }, (_, index) => {
      const angle = Math.PI + (index / 56) * Math.PI;
      const long = index % 7 === 0;
      const inner = radius - (long ? 34 : 18);
      return {
        x1: round(cx + Math.cos(angle) * inner),
        y1: round(cy + Math.sin(angle) * inner),
        x2: round(cx + Math.cos(angle) * radius),
        y2: round(cy + Math.sin(angle) * radius),
        long,
      };
    });
  }, []);

  return (
    <svg
      className="hero-dial text-brand"
      viewBox="0 0 1200 620"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M60 600 A540 540 0 0 1 1140 600"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="1"
        strokeDasharray="0.5 8"
        strokeLinecap="round"
      />
      <path
        d="M100 600 A500 500 0 0 1 1100 600"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeWidth="1"
        strokeDasharray="0.5 13"
        strokeLinecap="round"
      />
      {ticks.map((tick, index) => (
        <line
          key={index}
          x1={tick.x1}
          y1={tick.y1}
          x2={tick.x2}
          y2={tick.y2}
          stroke="currentColor"
          strokeOpacity={tick.long ? 0.4 : 0.22}
          strokeWidth={tick.long ? 1.4 : 1}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

/**
 * Background-removed portrait so it blends straight into the page — no card,
 * border, circle or crop mask. On wide screens it stands inside the left side
 * of the radial dial; on smaller screens it sits above the badge.
 */
function HeroPortrait({
  settings,
  className,
  src,
}: {
  settings: Settings;
  className: string;
  src: string;
}) {
  return (
    <div className={className}>
      <Image
        src={src}
        alt={`Portrait of ${settings.fullName}`}
        fill
        priority
        quality={90}
        sizes="(min-width: 1280px) 21rem, 14rem"
        className="object-contain"
      />
    </div>
  );
}

/**
 * The product shot: a small workspace dashboard that rises from the bottom
 * edge.
 */
function HeroDashboard({ settings }: { settings: Settings }) {
  return (
    <div className="hero-dashboard">
      <div className="overflow-hidden rounded-2xl border border-border bg-card/95 shadow-[0_2px_4px_rgb(var(--shadow-color)/0.04),0_40px_90px_-60px_rgb(var(--shadow-color)/0.75)] backdrop-blur">
        <div className="flex items-center gap-2 border-b border-border/70 bg-surface/60 px-3 py-2 sm:gap-3 sm:px-4">
          <span className="flex shrink-0 gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-destructive/40" />
            <span className="size-2 rounded-full bg-amber-400/50" />
            <span className="size-2 rounded-full bg-brand/50" />
          </span>

          <span className="mx-auto flex min-w-0 items-center gap-1.5 rounded-full border border-border/70 bg-background/70 px-2.5 py-1 font-mono text-[9px] text-muted-foreground sm:text-[10px]">
            <Lock className="size-2.5 shrink-0" aria-hidden="true" />
            <span className="truncate">kushal.dahal / workspace</span>
          </span>

          <span className="hidden shrink-0 items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground sm:flex">
            <span className="size-1.5 rounded-full bg-brand" />
            Local
          </span>
        </div>

        <div className="flex items-center gap-4 p-4 sm:p-5">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold sm:text-base">
              {settings.fullName}
            </p>
            <p className="mt-0.5 truncate text-xs text-muted-foreground sm:text-[13px]">
              {settings.title} · {settings.hometown}
            </p>
            <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-border bg-background/60 px-2.5 py-1 text-[10px] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-brand" />
              Building at AvyantaTech
            </span>
          </div>

          <div className="ml-auto hidden shrink-0 text-right sm:block">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
              Local time
            </p>
            <p className="mt-1">
              <LocalTime />
            </p>
          </div>
        </div>

        <div className="hidden gap-6 border-t border-border/70 p-5 sm:p-6 lg:grid lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
              Toolbox
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {["Next.js", "React", "Node.js", "Python", "PostgreSQL", "Prisma"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border bg-background/60 px-2.5 py-1 text-[11px] text-foreground/80"
                  >
                    {item}
                  </span>
                ),
              )}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-border/70 bg-background/60 p-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                  Currently
                </p>
                <p className="mt-1.5 text-[13px] leading-snug text-foreground/90">
                  Full-stack developer at AvyantaTech
                </p>
              </div>
              <div className="rounded-xl border border-border/70 bg-background/60 p-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                  Studying
                </p>
                <p className="mt-1.5 text-[13px] leading-snug text-foreground/90">
                  BSc CSIT, final year
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-border/70 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
              Now
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
              {settings.heroNote}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3" aria-hidden="true" />
                {settings.hometown}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="size-1 rounded-full bg-brand" />
                <LocalTime />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero({ settings }: { settings: Settings }) {
  const reduce = useHeroReducedMotion();

  return (
    <section className="relative overflow-hidden pb-10 pt-28 sm:pt-36 lg:pb-[500px] lg:pt-40">
      <RadialDial />
      <HeroPortrait settings={settings} className="hero-portrait" src={settings.heroPortraitUrl} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] bg-[radial-gradient(60%_55%_at_50%_18%,color-mix(in_oklab,var(--brand-strong)_42%,transparent),transparent_72%)]"
      />

      <div className="container-page relative z-10">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <HeroPortrait
            settings={settings}
            className="hero-portrait-inline"
            src={settings.heroBustUrl}
          />
          <RotatingBadge reduce={reduce} />

          <div className="mt-6">
            <HeroName name={settings.fullName} reduce={reduce} />
          </div>

          <p
            className="hero-rise mt-6 max-w-xl text-balance text-lg leading-relaxed text-muted-foreground sm:text-xl"
            style={{ "--hero-delay": "0.2s" } as React.CSSProperties}
          >
            I build <span className="text-foreground">web apps and AI tools</span>{" "}
            that are calm, useful and fast — from {settings.hometown}.
          </p>

          <Link
            href="/contact"
            aria-label="Start a project"
            className="hero-rise group mt-8 flex w-full max-w-xl items-center gap-3 rounded-full border border-aqua bg-card/85 p-2 pl-4 text-left shadow-[0_1px_0_rgb(255_255_255/0.5)_inset,0_18px_50px_-40px_rgb(var(--shadow-color)/0.7)] backdrop-blur transition-colors"
            style={{ "--hero-delay": "0.3s" } as React.CSSProperties}
          >
            <Search
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <span className="min-w-0 flex-1 text-sm text-muted-foreground">
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground/70 max-[380px]:hidden sm:text-[10px]">
                I need{" "}
              </span>
              <TypingCommandText reduce={reduce} />
            </span>

            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-aqua px-4 py-2 text-xs font-medium text-aqua-foreground transition-transform group-hover:-translate-y-0.5">
              <span className="hidden sm:inline">Start a project</span>
              <span className="sm:hidden">Start</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </span>
          </Link>

          <div
            className="hero-rise mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm"
            style={{ "--hero-delay": "0.4s" } as React.CSSProperties}
          >
            <Link
              href="/about"
              className="group inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
            >
              Or read about how I work
              <ArrowDownRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </Link>
            <span className="hidden h-3 w-px bg-border sm:block" />
            <a
              href={settings.resumeUrl}
              download
              className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Download className="size-3.5" aria-hidden="true" />
              Résumé
            </a>
          </div>

          <div
            className="hero-rise mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3"
            style={{ "--hero-delay": "0.5s" } as React.CSSProperties}
          >
            <SocialLinks socials={settings.socials} />
            <span className="hidden h-4 w-px bg-border sm:block" />
            <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3" aria-hidden="true" />
                {settings.location.split("·")[0]?.trim()}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="size-1 rounded-full bg-muted-foreground/50" />
                <LocalTime />
              </span>
            </div>
          </div>
        </div>
      </div>

      <HeroDashboard settings={settings} />
    </section>
  );
}
