import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { CoverArt } from "@/components/shared/cover-art";
import { CoverflowCarousel, type CoverflowSlide } from "@/components/ui/coverflow-carousel";
import { Button } from "@/components/ui/button";
import type { MusicTrack } from "@/lib/music";

function formatDuration(seconds: number | null | undefined) {
  if (!seconds || seconds <= 0) return null;
  const total = Math.floor(seconds);
  const minutes = Math.floor(total / 60);
  return `${minutes}:${String(total % 60).padStart(2, "0")}`;
}

function toSlide(track: MusicTrack): CoverflowSlide {
  const length = formatDuration(track.duration);
  const meta = [
    track.year ? { label: "Year", value: String(track.year) } : null,
    track.album ? { label: "Album", value: track.album } : null,
    length ? { label: "Length", value: length } : null,
  ].filter((row): row is { label: string; value: string } => row !== null);

  return {
    src: track.coverUrl ?? undefined,
    content: track.coverUrl ? undefined : (
      <CoverArt seed={`${track.artist}-${track.title}`} className="size-full" />
    ),
    alt: `Cover art for ${track.title} by ${track.artist}`,
    title: track.title,
    subtitle: track.artist,
    meta,
    href: track.link ?? undefined,
    linkLabel: "Listen",
  };
}

export function Listening({ tracks }: { tracks: MusicTrack[] }) {
  if (tracks.length === 0) return null;

  const slides = tracks.map(toSlide);

  return (
    <section className="section-pad border-t border-border">
      <div className="container-page">
        <SectionHeading
          eyebrow="On repeat"
          title={
            <>
              The current <span className="font-serif font-normal">soundtrack</span>.
            </>
          }
          description="Albums and tracks that have been keeping me company while building, writing and walking. Drag the sleeves, use the arrows, or step through with your arrow keys."
          action={
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/music">
                All music <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          }
        />

        <div className="mt-10">
          <CoverflowCarousel
            slides={slides}
            label="On repeat — music cover carousel"
            showCaption
            showNavigation
            showPagination
          />
        </div>
      </div>
    </section>
  );
}
