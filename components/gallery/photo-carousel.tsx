"use client";

import * as React from "react";
import { Play } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { isVideo, type GalleryPhoto } from "./types";
import { PhotoGallery } from "./photo-gallery";
import { PhotoLightbox } from "./photo-lightbox";

export type { GalleryPhoto };

const CARD_RATIO = 4 / 3;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Scroll-driven circular gallery.
 *
 * A tall section pins a full-height viewport while the photo cards sit on a
 * ring in 3D space; scrolling turns the ring a full turn, so one swipe through
 * the page walks the whole collection. Reduced motion (and the empty state)
 * falls back to the regular grid so nothing is trapped behind an animation.
 */
export function PhotoCarousel({ photos }: { photos: GalleryPhoto[] }) {
  const reducedMotion = useReducedMotion();
  const sectionRef = React.useRef<HTMLElement>(null);
  const [rotation, setRotation] = React.useState(0);
  const [scene, setScene] = React.useState({ cardW: 300, cardH: 400, radius: 600 });
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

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
    let frame = 0;

    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const progress = scrollable > 0 ? clamp(-rect.top / scrollable, 0, 1) : 0;
      setRotation(progress * 360);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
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
  const progress = rotation / 360;
  const frontIndex =
    ((Math.round(-rotation / anglePerItem) % photos.length) + photos.length) % photos.length;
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
            className="relative h-full w-full"
            style={{
              transform: `rotateY(${rotation}deg)`,
              transformStyle: "preserve-3d",
              willChange: "transform",
            }}
          >
            {photos.map((photo, index) => {
              const itemAngle = index * anglePerItem;
              const normalized = ((itemAngle + rotation) % 360 + 360) % 360;
              const relative = normalized > 180 ? 360 - normalized : normalized;
              const opacity = Math.max(0.15, 1 - relative / 140);
              const video = isVideo(photo);

              return (
                <div
                  key={photo.id}
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    width: scene.cardW,
                    height: scene.cardH,
                    marginLeft: -scene.cardW / 2,
                    marginTop: -scene.cardH / 2,
                    transform: `rotateY(${itemAngle}deg) translateZ(${scene.radius}px)`,
                    opacity,
                    backfaceVisibility: "hidden",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    tabIndex={opacity > 0.5 ? 0 : -1}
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
            <div
              className="h-full bg-aqua transition-[width] duration-150 ease-out"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>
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
