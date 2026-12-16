import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CalendarDays, ShieldCheck } from "lucide-react";
import {
  LEGAL_LAST_UPDATED,
  LEGAL_LAST_UPDATED_ISO,
  LEGAL_VERSION,
  legalLinks,
} from "@/lib/legal";
import { getSettings } from "@/lib/settings";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export async function LegalPage({
  title,
  description,
  currentPath,
  children,
}: {
  title: React.ReactNode;
  description: string;
  currentPath: string;
  children: React.ReactNode;
}) {
  const settings = await getSettings();

  return (
    <>
      <section className="relative overflow-hidden border-b border-border pb-12 pt-32 sm:pt-40">
        <div className="container-page relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" aria-hidden /> Back home
          </Link>
          <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Legal &amp; transparency
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">{description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-3.5" aria-hidden />
              Last updated{" "}
              <time dateTime={LEGAL_LAST_UPDATED_ISO}>{LEGAL_LAST_UPDATED}</time>
            </span>
            <span className="font-mono uppercase tracking-[0.14em]">Version {LEGAL_VERSION}</span>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
          <article className="legal-prose min-w-0">{children}</article>

          <aside className="space-y-4 lg:sticky lg:top-28 lg:h-fit">
            <nav
              aria-label="Legal documents"
              className="rounded-2xl border border-border bg-card p-5"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Legal &amp; credits
              </p>
              <ul className="mt-3 space-y-1">
                {legalLinks.map((link) => {
                  const active = link.href === currentPath;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "block rounded-lg px-3 py-2 text-xs transition-colors",
                          active
                            ? "bg-muted font-medium text-foreground"
                            : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                        )}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="rounded-2xl border border-border bg-card p-5">
              <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                <ShieldCheck className="size-3.5 text-brand" aria-hidden /> Questions?
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                Questions about these terms, your data or a refund? Email me or use the contact
                form and I will get back to you.
              </p>
              <Button asChild size="sm" className="mt-4 w-full rounded-full">
                <Link href="/contact">
                  Contact me <ArrowUpRight className="size-3.5" aria-hidden />
                </Link>
              </Button>
              <a
                href={`mailto:${settings.email}`}
                className="mt-3 block break-all text-xs font-medium text-brand underline underline-offset-2"
              >
                {settings.email}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
