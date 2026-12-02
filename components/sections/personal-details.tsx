import Link from "next/link";
import { ArrowUpRight, Clock, Globe2, GraduationCap, Mail, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { SocialLinks } from "@/components/shared/social-links";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/aceternity/reveal";
import type { Settings } from "@/lib/settings";

export function PersonalDetails({ settings }: { settings: Settings }) {
  return (
    <section className="section-pad relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="A little about me"
          title={
            <>
              The short <span className="font-serif font-normal">version</span>.
            </>
          }
          description="Who I am, how I work, and the quickest ways to get in touch."
          action={
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/about">
                The longer story <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          }
        />

        <Reveal className="mt-12">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.5fr)]">
              <div>
                <p className="max-w-2xl text-xl leading-relaxed tracking-tight text-foreground/90 sm:text-[1.35rem]">
                  {settings.bio}
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {settings.heroNote}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3.5" /> {settings.hometown}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="size-3.5" /> {settings.education}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Globe2 className="size-3.5" /> Remote-friendly
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="size-3.5" /> Replies in a day or two
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-5 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Say hello
                  </p>
                  <a
                    href={`mailto:${settings.email}`}
                    className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-brand"
                  >
                    <Mail className="size-4 text-brand" />
                    {settings.email}
                  </a>
                </div>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Elsewhere
                  </p>
                  <div className="mt-3">
                    <SocialLinks socials={settings.socials} />
                  </div>
                </div>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Off the clock
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    Cricket, football, Pakistani music and a growing pile of side projects.
                  </p>
                  <Link
                    href="/interests"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-foreground link-underline"
                  >
                    See what keeps me curious <ArrowUpRight className="size-3" />
                  </Link>
                </div>
              </div>
            </div>

            <p className="mt-8 border-t border-border pt-5 text-sm text-muted-foreground">
              The best way to find out if we work well together is a short conversation.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
