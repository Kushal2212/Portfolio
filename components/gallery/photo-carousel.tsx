"use client";

import * as React from "react";
import { Pause, Play } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { isVideo, type GalleryPhoto } from "./types";
import { PhotoGallery } from "./photo-gallery";
import { PhotoLightbox } from "./photo-lightbox";

export type { GalleryPhoto };

const CARD_RATIO = 4 / 3;
/** Idle drift, in degrees per second. Slow enough to read a caption. */
const DRIFT_SPEED = 2.4;
/** How long after a scroll gesture before the drift resumes. */
const SCROLL_IDLE_MS = 220;
const OPACITY_FLOOR = 0.15;
const OPACITY_SPAN = 140;
/** Cards this far from the front are not keyboard-reachable. */
const FOCUS_ARC = 70;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function opacityFor(relative: number) {
  return Math.max(OPACITY_FLOOR, 1 - relative / OPACITY_SPAN);
}

/**
 * Scroll-driven circular gallery with a slow idle drift.
 *
 * A tall section pins a full-height viewport while the photo cards sit on a
 * ring in 3D space. Scrolling steers the ring; when the page is still, it keeps
 * turning on its own at DRIFT_SPEED, pausing during scroll, while a photo is
 * open and whenever the visitor taps pause. Opacity, tab order and the ring
 * transform are written straight to the DOM so the continuous motion never
 * re-renders React.
 *
 * Reduced motion (and the empty state) falls back to the regular grid.
 */
export function PhotoCarousel({ photos }: { photos: GalleryPhoto[] }) {
  const reducedMotion = useReducedMotion();
  const sectionRef = React.useRef<HTMLElement>(null);
  const ringRef = React.useRef<HTMLDivElement>(null);
  const barRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<Array<HTMLDivElement | null>>([]);
  const buttonRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const [scene, setScene] = React.useState({ cardW: 300, cardH: 400, radius: 600 });
  const [frontIndex, setFrontIndex] = React.useState(0);
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
  const [autoplay, setAutoplay] = React.useState(true);

  const scrollRotationRef = React.useRef(0);
  const driftRef = React.useRef(0);
  const frontRef = React.useRef(0);
  const dialogRef = React.useRef(false);
  const autoplayRef = React.useRef(true);
  const inViewRef = React.useRef(false);
  const lastScrollRef = React.useRef(0);
  const dirtyRef = React.useRef(true);

  React.useEffect(() => {
    dialogRef.current = activeIndex !== null;
  }, [activeIndex]);

  React.useEffect(() => {
    autoplayRef.current = autoplay;
  }, [autoplay]);

  React.useEffect(() => {
    const measure = () => {
      const width = window.innerWidth;
      const cardW =
        width < 480 ? Math.min(250, Math.round(width * 0.64)) : width < 768 ? 260 : width < 1024 ? 280 : 300;
      setScene({
        cardW,
        cardH: Math.round(cardW * CARD_RATIO),
        radius: width < 480 ? 240 : width < 768 ? 300 : width < 1024 ? 440 : 600,
      });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  React.useEffect(() => {
    if (reducedMotion || photos.length === 0) return;
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        dirtyRef.current = true;
      },
      { threshold: 0.1 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [photos.length, reducedMotion]);

  React.useEffect(() => {
    if (reducedMotion || photos.length === 0) return;
    const anglePerItem = 360 / photos.length;
    let frame = 0;

    const paint = (rotation: number) => {
      const ring = ringRef.current;
      if (ring) ring.style.transform = `rotateY(${-rotation}deg)`;

      let front = 0;
      let closest = Infinity;

      for (let index = 0; index < photos.length; index += 1) {
        const card = cardRefs.current[index];
        if (!card) continue;

        const normalized = ((index * anglePerItem - rotation) % 360 + 360) % 360;
        const relative = normalized > 180 ? 360 - normalized : normalized;
        card.style.opacity = String(opacityFor(relative));

        const button = buttonRefs.current[index];
        if (button) {
          const tabIndex = relative < FOCUS_ARC ? 0 : -1;
          if (button.tabIndex !== tabIndex) button.tabIndex = tabIndex;
        }

        if (relative < closest) {
          closest = relative;
          front = index;
        }
      }

      if (frontRef.current !== front) {
        frontRef.current = front;
        setFrontIndex(front);
      }
    };

    const onScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      const progress = span > 0 ? clamp(-rect.top / span, 0, 1) : 0;
      scrollRotationRef.current = progress * 360;
      if (barRef.current) barRef.current.style.width = `${(progress * 100).toFixed(2)}%`;
      lastScrollRef.current = window.performance.now();
      dirtyRef.current = true;
    };

    let last = window.performance.now();
    const tick = (now: number) => {
      const delta = Math.min(64, now - last);
      last = now;

      const idle = now - lastScrollRef.current > SCROLL_IDLE_MS;
      if (inViewRef.current && idle && !dialogRef.current && autoplayRef.current) {
        driftRef.current = (driftRef.current + (DRIFT_SPEED * delta) / 1000) % 360;
        dirtyRef.current = true;
      }

      if (dirtyRef.current) {
        dirtyRef.current = false;
        paint(scrollRotationRef.current + driftRef.current);
      }

      frame = window.requestAnimationFrame(tick);
    };

    onScroll();
    paint(scrollRotationRef.current);
    frame = window.requestAnimationFrame(tick);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [photos.length, reducedMotion]);

  if (photos.length === 0) {
    return (
      <div className="container-page">
        <PhotoGallery photos={photos} />
      </div>
    );
  }

  if (reducedMotion) {
    return (
      <div className="container-page">
        <PhotoGallery photos={photos} />
      </div>
    );
  }

  const anglePerItem = 360 / photos.length;
  const pad = (value: number) => String(value).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      aria-label="Photo gallery"
      className="relative"
      style={{ height: "460vh" }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 50% at 50% 46%, color-mix(in oklab, var(--brand) 10%, transparent) 0%, transparent 72%)",
          }}
        />

        <div
          className="relative flex h-full w-full items-center justify-center"
          style={{ perspective: "2000px" }}
        >
          <div
            ref={ringRef}
            className="relative h-full w-full"
            style={{
              transform: "rotateY(0deg)",
              transformStyle: "preserve-3d",
              willChange: "transform",
            }}
          >
            {photos.map((photo, index) => {
              const itemAngle = index * anglePerItem;
              const startRelative = itemAngle > 180 ? 360 - itemAngle : itemAngle;
              const video = isVideo(photo);

              return (
                <div
                  key={photo.id}
                  ref={(node) => {
                    cardRefs.current[index] = node;
                  }}
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    width: scene.cardW,
                    height: scene.cardH,
                    marginLeft: -scene.cardW / 2,
                    marginTop: -scene.cardH / 2,
                    transform: `rotateY(${itemAngle}deg) translateZ(${scene.radius}px)`,
                    opacity: opacityFor(startRelative),
                    backfaceVisibility: "hidden",
                  }}
                >
                  <button
                    ref={(node) => {
                      buttonRefs.current[index] = node;
                    }}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    tabIndex={startRelative < FOCUS_ARC ? 0 : -1}
                    className="group relative block h-full w-full overflow-hidden rounded-2xl border border-border/70 bg-muted text-left shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    aria-label={`Open ${video ? "video" : "photo"} ${index + 1}${photo.caption ? `: ${photo.caption}` : ""}`}
                  >
                    {video ? (
                      <>
                        <video
                          src={`${photo.url}#t=0.1`}
                          muted
                          playsInline
                          preload="metadata"
                          aria-hidden="true"
                          className="absolute inset-0 h-full w-full bg-black object-cover"
                        />
                        <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-white/85 drop-shadow">
                          <Play className="size-2.5 fill-current" /> Video
                        </span>
                      </>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={photo.url}
                        alt={photo.alt}
                        loading={index < 2 ? "eager" : "lazy"}
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    )}

                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 p-4">
                      {photo.caption && (
                        <span className="line-clamp-2 block text-sm font-medium leading-snug text-white/95">
                          {photo.caption}
                        </span>
                      )}
                      <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.18em] text-white/60">
                        {formatDate(photo.createdAt)}
                      </span>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-7 flex flex-col items-center gap-3"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-border" />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              Scroll to turn
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand">
              {pad(frontIndex + 1)} / {pad(photos.length)}
            </span>
            <span className="h-px w-8 bg-border" />
          </div>
          <div className="h-px w-36 overflow-hidden rounded-full bg-border">
            <div ref={barRef} className="h-full bg-aqua" style={{ width: "0%" }} />
          </div>
        </div>

        <button
          type="button"
          onClick={() => setAutoplay((value) => !value)}
          aria-label={autoplay ? "Pause automatic rotation" : "Resume automatic rotation"}
          aria-pressed={!autoplay}
          className="absolute bottom-6 right-4 inline-flex size-8 items-center justify-center rounded-full border border-border/80 bg-background/60 text-muted-foreground backdrop-blur transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:right-6"
        >
          {autoplay ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
        </button>
      </div>

      <PhotoLightbox
        photos={photos}
        activeIndex={activeIndex}
        onNavigate={setActiveIndex}
        onClose={() => setActiveIndex(null)}
      />
    </section>
  );
}
