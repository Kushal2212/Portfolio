"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { isVideo, type GalleryPhoto } from "./types";

/**
 * Shared full-size viewer for the photo page. The grid and the circular
 * carousel both open photos through this so navigation and keyboard handling
 * stay identical.
 */
export function PhotoLightbox({
  photos,
  activeIndex,
  onNavigate,
  onClose,
}: {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onNavigate: (index: number) => void;
  onClose: () => void;
}) {
  const active = activeIndex === null ? null : photos[activeIndex];

  const showPrevious = React.useCallback(() => {
    if (activeIndex === null) return;
    onNavigate((activeIndex - 1 + photos.length) % photos.length);
  }, [activeIndex, onNavigate, photos.length]);

  const showNext = React.useCallback(() => {
    if (activeIndex === null) return;
    onNavigate((activeIndex + 1) % photos.length);
  }, [activeIndex, onNavigate, photos.length]);

  React.useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, showNext, showPrevious]);

  return (
    <Dialog open={activeIndex !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-5xl gap-3 p-3 sm:p-4">
        <DialogHeader className="sr-only">
          <DialogTitle>{active?.caption || active?.alt || "Photograph"}</DialogTitle>
        </DialogHeader>
        {active && (
          <div className="relative overflow-hidden rounded-xl bg-muted">
            {isVideo(active) ? (
              <video
                key={active.id}
                src={active.url}
                controls
                autoPlay
                playsInline
                className="max-h-[72vh] w-full bg-black object-contain"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={active.url}
                alt={active.alt}
                className="max-h-[72vh] w-full object-contain"
              />
            )}
          </div>
        )}
        <div className="flex flex-wrap items-end justify-between gap-3 px-1 pb-1">
          <div className="min-w-0">
            {active?.caption && (
              <p className="text-sm leading-relaxed text-foreground/90">{active.caption}</p>
            )}
            {active && (
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                {formatDate(active.createdAt)}
              </p>
            )}
          </div>
          {photos.length > 1 && (
            <div className="flex items-center gap-1">
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                className="rounded-full"
                onClick={showPrevious}
                aria-label="Previous photo"
              >
                <ChevronLeft className="size-4" />
              </Button>
              <span className="px-1 font-mono text-[10px] text-muted-foreground">
                {(activeIndex ?? 0) + 1} / {photos.length}
              </span>
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                className="rounded-full"
                onClick={showNext}
                aria-label="Next photo"
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
