import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { footerLinks } from "@/lib/content";
import { legalLinks } from "@/lib/legal";
import { getSettings } from "@/lib/settings";
import { SocialLinks } from "@/components/shared/social-links";
import { BackToTop } from "@/components/shared/back-to-top";
import { CookieSettingsButton } from "@/components/shared/cookie-settings-button";

export async function Footer() {
  const settings = await getSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-border">
      <div className="container-page relative py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-serif text-4xl leading-tight tracking-tight md:text-5xl">
              Say hello.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              I like hearing about what people are building, even if there is no project behind it.
            </p>
            <a
              href={`mailto:${settings.email}`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium link-underline"
            >
              <Mail className="size-4 text-brand" />
              {settings.email}
            </a>
            <div className="mt-6">
              <SocialLinks socials={settings.socials} />
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-foreground/80 transition-colors hover:text-brand"
                  >
                    {link.label}
                    <ArrowUpRight className="size-3 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Elsewhere
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li className="text-muted-foreground">{settings.location}</li>
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {settings.email}
                </a>
              </li>
              <li>
                <Link
                  href="/credits"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Credits &amp; licences
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-border pt-6">
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px]">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <CookieSettingsButton className="text-[11px]" />
          </nav>
          <div className="mt-4 flex flex-col items-start justify-between gap-4 text-[11px] text-muted-foreground sm:flex-row sm:items-center">
            <p>
              © {year} {settings.fullName}. All rights reserved unless otherwise credited.
            </p>
            <div className="flex items-center gap-4">
              <span className="font-mono uppercase tracking-wider">
                {settings.hometown} · {year}
              </span>
              <BackToTop />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
