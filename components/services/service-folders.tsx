"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, MousePointer2 } from "lucide-react";
import GlassFolder, { type ArtPreset } from "@/components/ui/glass-folder-cards";
import { Badge } from "@/components/ui/badge";

export type FolderService = {
  title: string;
  label: string;
  meta: string;
  description: string;
  bestFor: string;
  outcomes: string[];
  art: ArtPreset;
  featured?: boolean;
};

function contactHref(subject: string) {
  return `/contact?subject=${encodeURIComponent(subject)}`;
}

function subscribeToThemeClass(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function useIsDark() {
  return React.useSyncExternalStore(
    subscribeToThemeClass,
    () => document.documentElement.classList.contains("dark"),
    () => false,
  );
}

export function ServiceFolders({ services }: { services: FolderService[] }) {
  const isDark = useIsDark();
  const tone = isDark ? "dark" : "light";
  const [width, setWidth] = React.useState(320);

  React.useEffect(() => {
    const update = () => {
      const vw = window.innerWidth;
      setWidth(vw < 360 ? 240 : vw < 480 ? 276 : vw < 768 ? 304 : vw < 900 ? 288 : 336);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div className="relative mt-12">
      <div className="relative py-6 sm:py-8">
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-16">
          {services.map((service, index) => (
            <div key={service.title} className="flex flex-col items-center" style={{ width }}>
              <GlassFolder
                label={service.label}
                meta={service.meta}
                art={service.art}
                seed={index * 11 + 3}
                tone={tone}
                action="none"
                width={width}
                appear
                appearDelay={index * 120}
                labelPlacement="top-left"
                className="shrink-0"
                files={service.outcomes.map((outcome) => ({
                  name: outcome,
                  href: contactHref(`${service.title} enquiry`),
                }))}
              />

              <div className="mt-5 flex w-full flex-1 flex-col sm:mt-6">
                <div className="flex items-center gap-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    0{index + 1}
                  </p>
                  {service.featured ? (
                    <Badge variant="outline" className="px-1.5 py-0 text-[9px] tracking-[0.12em]">
                      Flagship
                    </Badge>
                  ) : null}
                  <span className="h-px flex-1 bg-border" />
                </div>
                <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
                  <span className="font-medium text-foreground/70">Best for:</span> {service.bestFor}
                </p>
                <Link
                  href={contactHref(`${service.title} enquiry`)}
                  className="group mt-auto inline-flex items-center gap-1 pt-4 text-xs font-medium text-brand transition-colors hover:text-brand/80"
                >
                  Start a project
                  <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-14 flex flex-wrap items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          <MousePointer2 className="size-3.5 text-brand" aria-hidden />
          <span className="sm:hidden">Tap a folder to open it</span>
          <span className="hidden sm:inline">Hover to lean · click a folder to open it</span>
        </p>
      </div>
    </div>
  );
}
