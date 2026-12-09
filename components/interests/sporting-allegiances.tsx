import Image from "next/image";
import type { ReactNode } from "react";
import { Camera, Flag, Goal, Trophy, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/aceternity/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

function CricketMark() {
  return (
    <svg viewBox="0 0 220 220" className="size-full" aria-hidden>
      <defs>
        <radialGradient id="cricket-ball" cx="34%" cy="28%" r="78%">
          <stop offset="0%" stopColor="#cf5a52" />
          <stop offset="52%" stopColor="#a2322d" />
          <stop offset="100%" stopColor="#571512" />
        </radialGradient>
        <linearGradient id="cricket-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe7a8" />
          <stop offset="55%" stopColor="#f0c45e" />
          <stop offset="100%" stopColor="#a97a25" />
        </linearGradient>
      </defs>
      <circle
        cx="110"
        cy="110"
        r="94"
        fill="none"
        stroke="url(#cricket-rim)"
        strokeWidth="1.6"
        strokeDasharray="2 9"
        opacity="0.75"
      />
      <circle cx="110" cy="110" r="72" fill="url(#cricket-ball)" stroke="#3b0f0c" strokeWidth="2" />
      <path
        d="M62 68 C 91 92, 129 130, 157 153"
        fill="none"
        stroke="#f8ead0"
        strokeWidth="2"
        strokeDasharray="2 6"
        opacity="0.8"
      />
      <path
        d="M74 55 C 103 82, 137 118, 164 147"
        fill="none"
        stroke="#f8ead0"
        strokeWidth="1.1"
        strokeDasharray="1 7"
        opacity="0.5"
      />
      <path
        d="M110 38 A72 72 0 0 1 182 110"
        fill="none"
        stroke="#f0c45e"
        strokeWidth="1.4"
        opacity="0.45"
      />
      <circle cx="74" cy="62" r="2.4" fill="#f0c45e" opacity="0.8" />
      <circle cx="148" cy="158" r="1.6" fill="#f0c45e" opacity="0.6" />
    </svg>
  );
}

function FootballMark() {
  return (
    <svg viewBox="0 0 220 220" className="size-full" aria-hidden>
      <defs>
        <linearGradient id="brazil-yellow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe97a" />
          <stop offset="55%" stopColor="#ffdf00" />
          <stop offset="100%" stopColor="#d8a900" />
        </linearGradient>
        <radialGradient id="brazil-green" cx="28%" cy="22%" r="88%">
          <stop offset="0%" stopColor="#149c55" />
          <stop offset="100%" stopColor="#04522c" />
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="94" fill="url(#brazil-green)" stroke="#ffdf00" strokeWidth="1.4" opacity="0.95" />
      <path d="M110 28 L192 110 L110 192 L28 110 Z" fill="url(#brazil-yellow)" opacity="0.95" />
      <circle cx="110" cy="110" r="45" fill="#002776" />
      <path
        d="M68 102 Q110 80 152 102"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.95"
      />
      <path
        d="M72 116 Q110 98 148 116"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.55"
      />
      <circle cx="92" cy="124" r="2.2" fill="#ffffff" opacity="0.9" />
      <circle cx="112" cy="130" r="1.7" fill="#ffffff" opacity="0.8" />
      <circle cx="130" cy="123" r="1.4" fill="#ffffff" opacity="0.7" />
      <path d="M110 18 L113 26 L121 29 L113 32 L110 40 L107 32 L99 29 L107 26 Z" fill="#ffdf00" opacity="0.85" />
    </svg>
  );
}

type SportingTeam = {
  key: string;
  sport: string;
  icon: LucideIcon;
  code: string;
  index: string;
  name: string;
  nickname: string;
  nicknameClass: string;
  description: string;
  facts: { label: string; value: string }[];
  image: string;
  alt: string;
  imageClass: string;
  creditHref: string;
  creditLabel: string;
  creditTitle: string;
  ribbon: string;
  tint: string;
  crest: ReactNode;
};

const teams: SportingTeam[] = [
  {
    key: "cricket",
    sport: "Cricket",
    icon: Trophy,
    code: "RSA",
    index: "01",
    name: "South Africa",
    nickname: "The Proteas",
    nicknameClass: "text-[#f6d486]",
    description:
      "Fast bowlers, sharp fielding and a habit of making a quiet afternoon feel like the last over of a final. I will always check the score.",
    facts: [
      { label: "Format", value: "Test" },
      { label: "Colours", value: "Green & gold" },
      { label: "Board", value: "CSA" },
    ],
    image: "/images/sport/south-africa-cricket-team.webp",
    alt: "The South Africa cricket team posing together on the field in 2008",
    imageClass: "object-[center_35%]",
    creditHref: "https://commons.wikimedia.org/wiki/File:South_African_Cricket_team_2008.jpg",
    creditLabel: "PaddyBriggs · Public domain",
    creditTitle: "Photo: PaddyBriggs via Wikimedia Commons (public domain)",
    ribbon: "linear-gradient(90deg,#007a4d 0%,#ffb612 34%,#de3831 58%,#002395 80%,#ffffff 100%)",
    tint: "radial-gradient(120% 95% at 100% 0%, rgba(255,182,18,0.42), transparent 58%)",
    crest: <CricketMark />,
  },
  {
    key: "football",
    sport: "Football",
    icon: Goal,
    code: "BRA",
    index: "02",
    name: "Brazil",
    nickname: "A Seleção",
    nicknameClass: "text-[#ffe07a]",
    description:
      "Yellow shirts, impossible first touches and the belief that the next attack can change everything. Football is better when it looks like they are enjoying it.",
    facts: [
      { label: "Confed", value: "CONMEBOL" },
      { label: "World Cups", value: "5" },
      { label: "Colours", value: "Yellow & blue" },
    ],
    image: "/images/sport/brazil-football-team.webp",
    alt: "The Brazil national football team lined up before a match in yellow and blue",
    imageClass: "object-[center_30%]",
    creditHref: "https://commons.wikimedia.org/wiki/File:Brazil_national_Team_,photos_by_Hanson.jpg",
    creditLabel: "Hanson K Joseph · CC BY-SA 4.0",
    creditTitle: "Photo: Hanson K Joseph via Wikimedia Commons (CC BY-SA 4.0)",
    ribbon: "linear-gradient(90deg,#009c3b 0%,#ffdf00 40%,#002776 72%,#ffffff 100%)",
    tint: "radial-gradient(120% 95% at 0% 0%, rgba(255,223,0,0.4), transparent 58%)",
    crest: <FootballMark />,
  },
];

export function SportingAllegiances() {
  return (
    <div id="sporting-loyalties" className="mt-20 scroll-mt-28 border-t border-border pt-16">
      <SectionHeading
        eyebrow="Sporting loyalties"
        title={
          <>
            Two teams I&apos;ll <span className="font-serif font-normal">stop for</span>.
          </>
        }
        description="Cricket and football are the two tabs that stay open on match days. One is a long conversation; the other is a sudden argument. I follow both."
      />

      <Reveal className="mt-10 grid items-stretch gap-5 lg:grid-cols-2">
        {teams.map((team) => {
          const SportIcon = team.icon;

          return (
            <article
              key={team.key}
              className="card-surface hover-lift group relative flex flex-col overflow-hidden rounded-[1.75rem]"
            >
              <div className="h-1.5 w-full" style={{ background: team.ribbon }} />

              <div className="p-2.5 pb-0 sm:p-3 sm:pb-0">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.35rem] bg-muted">
                  <Image
                    src={team.image}
                    alt={team.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className={`object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05] ${team.imageClass}`}
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-70 mix-blend-soft-light"
                    style={{ background: team.tint }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(to_top,rgba(3,10,14,0.96)_0%,rgba(3,10,14,0.72)_26%,rgba(3,10,14,0.32)_56%,transparent_80%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/35 to-transparent"
                  />

                  <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/90 backdrop-blur-md">
                      <SportIcon className="size-3" aria-hidden />
                      {team.sport}
                    </span>

                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/30 p-2 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.8)] backdrop-blur-md transition-transform duration-500 ease-out group-hover:-rotate-6 sm:size-14">
                      {team.crest}
                    </span>
                  </div>

                  <div className="absolute inset-x-5 bottom-5 sm:bottom-6">
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/70 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
                      The team I follow
                    </p>
                    <h3 className="mt-1.5 text-[2rem] font-semibold leading-[0.95] tracking-[-0.035em] text-white sm:text-[2.6rem]">
                      {team.name}
                    </h3>
                    <p className={`mt-1.5 font-serif text-xl italic sm:text-[1.4rem] ${team.nicknameClass}`}>
                      {team.nickname}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col px-5 pb-6 pt-5 sm:px-6 sm:pb-7">
                <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                  {team.description}
                </p>

                <div className="mt-auto pt-5">
                  <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border/70">
                    {team.facts.map((fact) => (
                      <div key={fact.label} className="bg-card px-3 py-2.5">
                        <dt className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-muted-foreground/80">
                          {fact.label}
                        </dt>
                        <dd className="mt-1 truncate text-[12px] font-medium text-foreground">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="pt-5">
                    <div className="flex items-center justify-between gap-4 border-t border-border/70 pt-4">
                      <a
                        href={team.creditHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-w-0 items-center gap-1.5 truncate text-[10px] text-muted-foreground transition-colors hover:text-foreground"
                        title={team.creditTitle}
                      >
                        <Camera className="size-3 shrink-0" aria-hidden />
                        <span className="truncate">{team.creditLabel}</span>
                      </a>
                      <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                        <Flag className="size-3" aria-hidden />
                        {team.code} · {team.index}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </Reveal>
    </div>
  );
}
