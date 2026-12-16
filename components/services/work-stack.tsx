"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

export type WorkTheme = "field" | "signal" | "night";

export type WorkItem = {
  title: string;
  kind: string;
  description: string;
  tags: string[];
  theme: WorkTheme;
  image?: string;
};

const THEMES: Record<
  WorkTheme,
  { base: string; glowA: string; glowB: string; accent: string }
> = {
  field: {
    base: "#051a18",
    glowA: "#0f6b55",
    glowB: "#0a3a52",
    accent: "#2fd3a0",
  },
  signal: {
    base: "#071624",
    glowA: "#0b4a68",
    glowB: "#1b2d57",
    accent: "#7fd3ea",
  },
  night: {
    base: "#0c1220",
    glowA: "#3b2a55",
    glowB: "#0a3a52",
    accent: "#c4b5fd",
  },
};

function contactHref(subject: string) {
  return `/contact?subject=${encodeURIComponent(subject)}`;
}

function WorkCardFace({
  item,
  index,
  total,
  className,
}: {
  item: WorkItem;
  index: number;
  total: number;
  className?: string;
}) {
  const theme = THEMES[item.theme] ?? THEMES.field;

  return (
    <article
      className={cn(
        "relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 text-white shadow-[0_24px_64px_-28px_rgba(2,12,20,0.55)] ring-1 ring-white/10 sm:p-9",
        className,
      )}
      style={{
        backgroundColor: theme.base,
        backgroundImage: `radial-gradient(115% 100% at 8% 0%, color-mix(in oklab, ${theme.glowA} 90%, transparent) 0%, transparent 58%), radial-gradient(90% 90% at 100% 8%, color-mix(in oklab, ${theme.glowB} 92%, transparent) 0%, transparent 62%), linear-gradient(165deg, transparent 35%, rgba(0, 0, 0, 0.5) 100%)`,
      }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {item.image ? (
          <>
            <Image
              src={item.image}
              alt=""
              fill
              sizes="(min-width: 768px) 896px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent" />
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/50 to-transparent" />
          </>
        ) : null}
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-28 size-72 rounded-full border border-white/10 sm:size-80"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-24 size-80 rounded-full border border-white/10 sm:size-96"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
        style={{ backgroundColor: theme.accent }}
      />

      <div className="relative flex items-start justify-between gap-4">
        <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/80">
          {item.kind}
        </span>
        <span className="font-mono text-[10px] tabular-nums tracking-[0.12em] text-white/70">
          0{index + 1} / 0{total}
        </span>
      </div>

      <div className="relative max-w-xl">
        <h3 className="text-2xl font-semibold leading-tight tracking-tight sm:text-[2rem]">
          {item.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-white/70">{item.description}</p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/70">
            {item.tags.join(" · ")}
          </p>
          <Link
            href={contactHref(`Question about ${item.title}`)}
            className="group inline-flex items-center gap-1 text-xs font-medium text-white/85 transition-colors hover:text-white"
          >
            Ask about this project
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function StackCard({
  item,
  index,
  total,
  progress,
}: {
  item: WorkItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const step = useTransform(progress, (value) => value * Math.max(1, total - 1));
  const y = useTransform(step, (value) =>
    index > value
      ? `${(index - value) * 155}%`
      : `${-Math.min(value - index, 3) * 4.5}%`,
  );
  const scale = useTransform(step, (value) => 1 - Math.min(Math.max(value - index, 0), 3) * 0.035);
  const rotate = useTransform(
    step,
    (value) => (index % 2 ? -1 : 1) * Math.min(Math.max(value - index, 0), 1) * 1.5,
  );

  // Only the card currently on top should be reachable by pointer, keyboard and
  // assistive tech. This is updated imperatively so scrolling never re-renders
  // the cards, and it is re-synced after mount in case the page loads scrolled
  // into the middle of the stack.
  const sync = React.useCallback(
    (value: number) => {
      const node = ref.current;
      if (!node) return;
      const isActive = Math.floor(value + 0.01) === index;
      node.style.pointerEvents = isActive ? "auto" : "none";
      node.toggleAttribute("inert", !isActive);
      if (isActive) node.removeAttribute("aria-hidden");
      else node.setAttribute("aria-hidden", "true");
    },
    [index],
  );

  useMotionValueEvent(step, "change", sync);

  const setRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      ref.current = node;
      if (node) sync(step.get());
    },
    [sync, step],
  );

  return (
    <motion.div
      ref={setRef}
      style={{ y, scale, rotate, zIndex: index + 1 }}
      className="absolute inset-0 origin-bottom will-change-transform"
      aria-hidden={index === 0 ? undefined : true}
      inert={index === 0 ? undefined : true}
    >
      <WorkCardFace item={item} index={index} total={total} className="h-full" />
    </motion.div>
  );
}

export function WorkStack({ items }: { items: WorkItem[] }) {
  const reduce = useReducedMotion();
  const trackRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const total = items.length;

  return (
    <>
      <div className="mt-10 grid gap-5 md:hidden">
        {items.map((item, index) => (
          <WorkCardFace
            key={item.title}
            item={item}
            index={index}
            total={total}
            className="min-h-[26rem]"
          />
        ))}
      </div>

      {reduce ? (
        <div className="mt-10 hidden gap-5 md:grid md:grid-cols-2">
          {items.map((item, index) => (
            <WorkCardFace
              key={item.title}
              item={item}
              index={index}
              total={total}
              className="min-h-[24rem]"
            />
          ))}
        </div>
      ) : null}

      <div
        ref={trackRef}
        className={cn("relative mt-6 hidden md:block", reduce && "md:hidden")}
        style={{ height: `calc(100svh + ${Math.max(0, total - 1) * 90}vh)` }}
      >
        <div className="sticky top-20 flex h-[calc(100svh-6rem)] items-center sm:top-24">
          <div className="relative mx-auto h-[min(calc(100svh-9rem),46rem)] w-full max-w-4xl">
            {items.map((item, index) => (
              <StackCard
                key={item.title}
                item={item}
                index={index}
                total={total}
                progress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
