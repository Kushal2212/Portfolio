import Image from "next/image";
import { GraduationCap, Mail, MapPin } from "lucide-react";
import { socialIcon } from "@/components/shared/social-links";
import LanyardBadge from "@/components/ui/lanyard-badge";
import type { Settings } from "@/lib/settings";

const DISPLAY_FONT = "var(--font-inter), ui-sans-serif, system-ui, sans-serif";

/**
 * The about-page portrait as a hanging lanyard badge. The front is the
 * portrait photo; flipping it shows the name, role, study, location, email
 * and the social accounts from site settings.
 */
export function ProfileLanyard({ settings }: { settings: Settings }) {
  const year = new Date().getFullYear();

  const front = (
    <div className="relative h-full w-full">
      <div
        className="pointer-events-none absolute -top-6 bottom-0 left-1/2 w-[140%] -translate-x-1/2"
        style={{
          maskImage: "linear-gradient(to bottom, #000 76%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, #000 76%, transparent 100%)",
        }}
      >
        <Image
          src={settings.heroPortraitUrl}
          alt={`Portrait of ${settings.fullName}`}
          fill
          priority
          draggable={false}
          quality={90}
          sizes="336px"
          className="object-contain object-top"
        />
      </div>
    </div>
  );

  const back = (
    <div className="relative h-full w-full overflow-hidden bg-[linear-gradient(155deg,#0a3a52_0%,#08293a_46%,#06141c_100%)] text-[#e8f4fa]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_10%,rgba(47,211,160,0.22),transparent_38%),radial-gradient(circle_at_6%_92%,rgba(127,211,234,0.18),transparent_40%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#e8f4fa_0.7px,transparent_0.7px)] [background-size:10px_10px]"
      />

      <div className="relative flex h-full flex-col p-4 pt-8">
        <p className="font-mono text-[7.5px] uppercase tracking-[0.22em] text-[#2fd3a0]">
          About
        </p>
        <p
          className="mt-1.5 text-[22px] font-semibold leading-[0.98] tracking-[-0.03em] text-[#e8f4fa]"
          style={{ fontFamily: DISPLAY_FONT }}
        >
          {settings.fullName}
        </p>
        <p className="mt-1 text-[10.5px] leading-snug text-[#9fc2d4]">{settings.title}</p>

        <ul className="mt-3 space-y-1.5 border-t border-white/10 pt-3 text-[9.5px] leading-snug text-[#cfe3ef]">
          <li className="flex items-start gap-1.5">
            <MapPin className="mt-[1px] size-3 shrink-0 text-[#2fd3a0]" aria-hidden />
            <span>{settings.location}</span>
          </li>
          <li className="flex items-start gap-1.5">
            <GraduationCap className="mt-[1px] size-3 shrink-0 text-[#2fd3a0]" aria-hidden />
            <span>{settings.education}</span>
          </li>
          <li className="flex min-w-0 items-start gap-1.5">
            <Mail className="mt-[1px] size-3 shrink-0 text-[#2fd3a0]" aria-hidden />
            <a
              href={`mailto:${settings.email}`}
              className="truncate underline-offset-2 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2fd3a0]"
            >
              {settings.email}
            </a>
          </li>
        </ul>

        <div className="mt-auto pt-4">
          <p className="font-mono text-[7.5px] uppercase tracking-[0.22em] text-[#9fc2d4]">
            Find me online
          </p>
          <div className="mt-2 flex items-center gap-1.5">
            {settings.socials.map((social) => {
              const Icon = socialIcon(social.label);
              return (
                <a
                  key={`${social.label}-${social.href}`}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={social.label}
                  title={social.label}
                  className="inline-flex size-7 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#e8f4fa] transition-colors hover:border-[#2fd3a0]/60 hover:bg-[#2fd3a0]/10 hover:text-[#2fd3a0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2fd3a0]"
                >
                  <Icon className="size-3.5" aria-hidden />
                </a>
              );
            })}
          </div>
          <p className="mt-3 font-mono text-[7px] uppercase tracking-[0.18em] text-[#9fc2d4]">
            Tap the card or use the button to flip
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <LanyardBadge
      front={front}
      back={back}
      strapText={settings.fullName.toLowerCase()}
      strapLabel={`Portfolio · ${year}`}
      strapColor="#2fd3a0"
      inkColor="#08293a"
      cardColor="#08293a"
      cardWidth={240}
      frontFrameless
      height="560px"
      className="rounded-[2rem]"
    />
  );
}
