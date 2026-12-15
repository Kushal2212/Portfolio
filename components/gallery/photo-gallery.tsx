"use client";

import * as React from "react";
import { ImageIcon, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { isVideo, type GalleryPhoto } from "./types";
import { PhotoLightbox } from "./photo-lightbox";

export type { GalleryPhoto };

export function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
  const [featured, ...rest] = photos;

  if (!featured) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 px-6 py-24 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <ImageIcon className="size-5" />
        </span>
        <p className="mt-4 text-sm font-medium">No photos up yet</p>
        <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted-foreground">
          The gallery is being slowly filled. Check back later, or say hello if you would like to
          see recent work.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-4">
        <PhotoButton
          photo={featured}
          index={0}
          onOpen={() => setActiveIndex(0)}
          className="w-full"
          imageClassName="aspect-[16/10] w-full sm:aspect-[16/8]"
          priority
        />

        {rest.length > 0 && (
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {rest.map((photo, index) => (
              <PhotoButton
                key={photo.id}
                photo={photo}
                index={index + 1}
                onOpen={() => setActiveIndex(index + 1)}
                className="mb-4 break-inside-avoid"
              />
            ))}
          </div>
        )}
      </div>

      <PhotoLightbox
        photos={photos}
        activeIndex={activeIndex}
        onNavigate={setActiveIndex}
        onClose={() => setActiveIndex(null)}
      />
    </>
  );
}

function PhotoButton({
  photo,
  index,
  onOpen,
  className,
  imageClassName,
  priority,
}: {
  photo: GalleryPhoto;
  index: number;
  onOpen: () => void;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}) {
  const ratio =
    photo.width && photo.height ? `${photo.width} / ${photo.height}` : undefined;
  const video = isVideo(photo);

  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        "group relative block overflow-hidden rounded-2xl border border-border bg-muted text-left",
        className,
      )}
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
            style={!imageClassName && ratio ? { aspectRatio: ratio } : undefined}
            className={cn(
              "w-full bg-black object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]",
              imageClassName,
            )}
          />
          <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-white/85 drop-shadow">
            <Play className="size-2.5 fill-current" /> Video
          </span>
        </>
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo.url}
            alt={photo.alt}
            loading={priority ? "eager" : "lazy"}
            style={!imageClassName && ratio ? { aspectRatio: ratio } : undefined}
            className={cn(
              "w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]",
              imageClassName,
            )}
          />
        </>
      )}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />
      {photo.caption && (
        <span className="pointer-events-none absolute inset-x-0 bottom-0 p-4 text-sm text-white/90 sm:p-5">
          {photo.caption}
        </span>
      )}
    </button>
  );
}
