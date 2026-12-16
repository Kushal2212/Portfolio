import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronDown,
  Clock,
  Code2,
  Compass,
  FileCheck2,
  Globe2,
  Handshake,
  Mail,
  MapPin,
  MessagesSquare,
  PackageCheck,
  Rocket,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { getSettings } from "@/lib/settings";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, cn } from "@/lib/utils";
import type { ArtPreset } from "@/components/ui/glass-folder-cards";
import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceFolders, type FolderService } from "@/components/services/service-folders";
import { WorkStack, type WorkItem } from "@/components/services/work-stack";
import { Reveal } from "@/components/aceternity/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Websites, web apps, APIs and AI features built end to end by Kushal Dahal, a full-stack engineer in Nepal. Clear scope, a fixed quote for the agreed work and a clean handover.",
  path: "/services",
  imageTitle: "Services",
});

export const revalidate = 600;

type Service = {
  title: string;
  label: string;
  art: ArtPreset;
  description: string;
  outcomes: string[];
  bestFor: string;
  timeline: string;
};

const featuredService: Service = {
  title: "Websites & landing pages",
  label: "Websites",
  art: "ice",
  description:
    "A clear, fast site that explains what you do and makes the next step obvious. Built to be edited, not rebuilt every quarter.",
  outcomes: [
    "Strategy, sitemap and copy direction",
    "Responsive design and build",
    "SEO-ready pages and analytics",
    "Deploy, handover and a short support window",
  ],
  bestFor: "Small businesses, independent studios and product launches",
  timeline: "2–4 weeks",
};

const services: Service[] = [
  {
    title: "Full-stack web apps",
    label: "Web apps",
    art: "tide",
    description:
      "Internal tools and customer-facing products that turn a messy workflow into something people can actually use.",
    outcomes: [
      "Product flows and interface design",
      "Auth, roles and data models",
      "Third-party integrations",
      "Staging, deployment and handover",
    ],
    bestFor: "Teams replacing spreadsheets, or founders shipping a first version",
    timeline: "4–8 weeks",
  },
  {
    title: "APIs & backend systems",
    label: "APIs",
    art: "mist",
    description:
      "The unglamorous part done well: clean data models, reliable endpoints and integrations that do not need babysitting.",
    outcomes: [
      "API and schema design",
      "Auth, validation and rate limits",
      "Docs and working examples",
      "Monitoring and deployment",
    ],
    bestFor: "Products that need a dependable backend under the interface",
    timeline: "2–5 weeks",
  },
  {
    title: "AI & automation",
    label: "AI tools",
    art: "aqua",
    description:
      "Practical machine-learning features, not demos. Upload, infer, review, and keep a human in the loop where it matters.",
    outcomes: [
      "Use-case and model review",
      "Upload and inference flow",
      "Evaluation and sensible fallbacks",
      "Review screens for real-world use",
    ],
    bestFor: "Agriculture, content and internal operations",
    timeline: "3–6 weeks",
  },
  {
    title: "Performance, SEO & care",
    label: "Performance",
    art: "lagoon",
    description:
      "Make the site you already have faster, easier to find and easier to use — then keep it that way with a small monthly block.",
    outcomes: [
      "Performance and accessibility audit",
      "Core Web Vitals fixes",
      "SEO and metadata cleanup",
      "A one-off pass or ongoing care",
    ],
    bestFor: "Existing sites that deserve a second life",
    timeline: "3–5 days or monthly",
  },
];

const folderServices: FolderService[] = [featuredService, ...services].map((service) => ({
  title: service.title,
  label: service.label,
  meta: service.timeline,
  description: service.description,
  bestFor: service.bestFor,
  outcomes: service.outcomes,
  art: service.art,
  featured: service.title === featuredService.title,
}));

const steps = [
  {
    title: "Brief",
    icon: MessagesSquare,
    body: "A short call and a few sharp questions. We agree on the problem, the audience and what success looks like.",
  },
  {
    title: "Shape",
    icon: Compass,
    body: "I turn the brief into a sitemap, a scope and a fixed quote for that scope. You know exactly what is being built before work starts.",
  },
  {
    title: "Build",
    icon: Code2,
    body: "Design and code in the open, with a staging link and a short progress note each week. No black box.",
  },
  {
    title: "Launch",
    icon: Rocket,
    body: "Testing, deployment and handover. You get the code, the docs and a short support window after go-live.",
  },
];

const principles = [
  {
    title: "One point of contact",
    icon: UserRound,
    body: "You talk to the person doing the work, from the first call to the final deploy.",
  },
  {
    title: "Scope before invoices",
    icon: FileCheck2,
    body: "A written scope, a fixed quote for that scope and a timeline before anything starts. No hourly surprises.",
  },
  {
    title: "Built to hand over",
    icon: PackageCheck,
    body: "Code, content and documentation are yours. No proprietary page builder and no lock-in.",
  },
  {
    title: "Fast and accessible by default",
    icon: ShieldCheck,
    body: "Performance, keyboard access and mobile behaviour are part of the build, not an extra phase.",
  },
];

const engagements = [
  {
    title: "Project",
    badge: "Most common",
    description:
      "A defined outcome with an agreed scope and a fixed quote — from first sketch to launch.",
    includes: [
      "Discovery and written scope",
      "Design, build and launch",
      "Testing and handover",
    ],
    bestFor: "A new site, a rebuild, or a first version of an app",
    meta: "Quoted per project",
  },
  {
    title: "Sprint",
    badge: "1–2 weeks",
    description:
      "A focused block of time inside your existing product, aimed at one specific problem.",
    includes: [
      "A prioritised shortlist",
      "Daily progress notes",
      "Shipped, tested changes",
    ],
    bestFor: "A stubborn bug, a new feature, or a stalled redesign",
    meta: "Rate agreed in writing",
  },
  {
    title: "Care",
    badge: "Monthly",
    description:
      "A small monthly block for fixes, improvements and the ideas that arrive after launch.",
    includes: [
      "Priority fixes and small features",
      "Monthly planning note",
      "No long contract",
    ],
    bestFor: "Teams without a full-time developer",
    meta: "Monthly, no long contract",
  },
];

const work: WorkItem[] = [
  {
    title: "Cardamom leaf disease detector",
    kind: "AI · Agriculture",
    description:
      "A small AI tool that reads a leaf photo and flags likely disease for farmers in Sankhuwasabha.",
    tags: ["Python", "Flask", "OpenCV"],
    theme: "field",
    image:
      "https://res.cloudinary.com/lpigzpvn/image/upload/v1793886430/portfolio/screenshot-from-2026-11-05-19-20-06-c6045537.webp",
  },
  {
    title: "A.one Brain Construction",
    kind: "Client work",
    description:
      "A production website for a construction company, built at AvyantaTech — projects, gallery and enquiries with content the team can update.",
    tags: ["React", "Express", "MongoDB"],
    theme: "night",
    image:
      "https://res.cloudinary.com/lpigzpvn/image/upload/v1793889697/portfolio/screenshot-from-2026-11-05-19-19-49-e7029dab.webp",
  },
];

const faqs = [
  {
    question: "What does a project cost?",
    answer:
      "Every project is quoted after a short call. You get a written scope and a fixed quote for that scope before anything starts, so there are no hourly surprises. If your budget has a ceiling, tell me early — I will be honest about whether it is a fit.",
  },
  {
    question: "How long will it take?",
    answer:
      "A landing page usually takes 2–4 weeks. A web app is closer to 4–8 weeks, depending on scope and how quickly we can review work. I will give you a timeline before we start and flag anything that moves it.",
  },
  {
    question: "Can you work with an existing site or codebase?",
    answer:
      "Yes. I start with a short audit, then quote the fixes or features that matter most. If the code is fragile, I will say so before adding to it.",
  },
  {
    question: "What do you need from me?",
    answer:
      "A clear goal, a decision maker, and whatever content or assets you already have. If you do not have copy or a design, we can sort that out together.",
  },
  {
    question: "Do you offer ongoing support?",
    answer:
      "Yes. After launch, you can book a monthly care block for fixes, small features and updates. There is no long contract, and you can pause it whenever you need.",
  },
  {
    question: "How do we start?",
    answer:
      "Send a note through the contact page or email me directly. Tell me what you are building, roughly when you need it, and any budget range you have in mind. I usually reply within one or two working days.",
  },
];

const quickFacts = [
  { icon: Globe2, label: "Remote-friendly, async by default" },
  { icon: Clock, label: "Usually replies in 1–2 working days" },
  { icon: FileCheck2, label: "Fixed scope before work starts" },
  { icon: MapPin, label: "Nepal · UTC+5:45" },
];

function contactHref(subject: string) {
  return `/contact?subject=${encodeURIComponent(subject)}`;
}

function serviceSchema(settings: Awaited<ReturnType<typeof getSettings>>) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${settings.fullName} — Services`,
    description:
      "Websites, web apps, APIs and AI features built end to end. Clear scope, a fixed quote for the agreed work and a clean handover.",
    url: absoluteUrl("/services"),
    email: `mailto:${settings.email}`,
    areaServed: "Worldwide",
    provider: {
      "@type": "Person",
      name: settings.fullName,
      jobTitle: settings.title,
      url: absoluteUrl("/"),
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: [featuredService, ...services].map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
        },
      })),
    },
  };
}

function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export default async function ServicesPage() {
  const settings = await getSettings();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema(settings)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema()) }}
      />

      <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(55%_70%_at_60%_0%,color-mix(in_oklab,var(--aqua)_10%,transparent),transparent_70%)]"
        />

        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                <span className="h-px w-8 bg-brand" /> Services
              </div>

              <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.04] tracking-[-0.04em] sm:text-6xl">
                Websites &amp; web apps,
                <br />
                built <span className="font-serif font-normal">end to end</span>.
              </h1>

              <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-muted-foreground">
                I&apos;m {settings.fullName.split(" ")[0]}, a full-stack engineer in Nepal. I help
                small teams and independent businesses turn an idea — or a messy spreadsheet — into
                a fast, useful product they can run themselves.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button asChild size="lg" variant="brand">
                  <Link href={contactHref("Project enquiry")}>
                    Start a project <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
                <Link
                  href="#services"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-aqua/45 hover:text-brand"
                >
                  See what I offer <ArrowRight className="size-4" />
                </Link>
              </div>

              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                No pitch decks · just a conversation
              </p>
            </div>

            <Reveal delay={0.08} className="relative">
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.25rem] bg-[radial-gradient(70%_70%_at_50%_50%,color-mix(in_oklab,var(--brand-strong)_40%,transparent),transparent_75%)] blur-2xl"
              />
              <Card className="overflow-hidden rounded-[1.6rem]">
                <div className="border-b border-border p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      Open to select projects
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground">
                      {new Date().getFullYear()}
                    </span>
                  </div>
                  <p className="mt-5 text-xl leading-snug tracking-tight">
                    One person, from the first sketch to the final deploy.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    You work directly with the person writing the code. No account managers, no
                    hand-off gap.
                  </p>
                </div>

                <div className="grid grid-cols-2 divide-x divide-border border-b border-border">
                  <div className="p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      Typical build
                    </p>
                    <p className="mt-1.5 text-lg font-semibold tracking-tight">2–8 weeks</p>
                  </div>
                  <div className="p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      Based in
                    </p>
                    <p className="mt-1.5 text-lg font-semibold tracking-tight">Nepal</p>
                    <p className="text-[11px] text-muted-foreground">UTC+5:45</p>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Working with
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {["Next.js", "React", "TypeScript", "Node.js", "Python", "Tailwind"].map(
                      (tool) => (
                        <Badge key={tool} variant="outline" className="bg-background/60">
                          {tool}
                        </Badge>
                      ),
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 border-t border-border bg-surface/50 px-6 py-4">
                  <span className="logo-mark flex size-9 items-center justify-center rounded-full">
                    <span className="logo-mark-text text-[12px] font-bold leading-none tracking-[-0.04em]">
                      KD
                    </span>
                  </span>
                  <div>
                    <p className="text-sm font-semibold tracking-tight">{settings.fullName}</p>
                    <p className="text-[11px] text-muted-foreground">{settings.title}</p>
                  </div>
                  <BadgeCheck className="ml-auto size-4 text-brand" aria-hidden />
                </div>
              </Card>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="mt-14 border-t border-border pt-6">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-center gap-2 text-xs text-muted-foreground"
                >
                  <fact.icon className="size-3.5 shrink-0 text-brand" aria-hidden />
                  {fact.label}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="services" className="scroll-mt-28 border-t border-border py-20 md:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="What I do"
            title={
              <>
                Ways I can <span className="font-serif font-normal">help</span>.
              </>
            }
            description="Start with the outcome you need. Open a folder to see what is inside — then tell me which one sounds like your project."
          />

          <ServiceFolders services={folderServices} />

          <Reveal delay={0.05} className="mt-6">
            <div className="grid gap-6 rounded-2xl bg-[#08293a] p-6 text-white ring-1 ring-white/10 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/70">
                  Every build includes
                </p>
                <p className="mt-3 max-w-sm font-serif text-2xl leading-snug text-white/90">
                  The goal is a site you can run without me.
                </p>
                <p className="mt-3 font-mono text-[8px] uppercase tracking-[0.16em] text-white/70">
                  No templates · no hand-off gaps
                </p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {[
                  "A written scope and a fixed quote",
                  "Responsive design, not a template",
                  "Accessible, semantic markup",
                  "A handover you can actually use",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-aqua/15 text-aqua">
                      <Check className="size-2.5" aria-hidden />
                    </span>
                    <span className="text-xs leading-relaxed text-white/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-t border-border">
        <div className="container-page">
          <SectionHeading
            eyebrow="Process"
            title={
              <>
                From first message to <span className="font-serif font-normal">launch</span>.
              </>
            }
            description="A small, predictable process. You always know what is happening, what is next, and what it costs."
          />

          <div className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.06} className="h-full">
                <div className="flex h-full flex-col border-t border-border pt-5">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl leading-none text-muted-foreground">
                      0{index + 1}
                    </span>
                    <step.icon className="size-4 text-brand" aria-hidden />
                  </div>
                  <h3 className="mt-6 text-base font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-12">
            <div className="flex flex-col gap-2 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center">
              <Handshake className="size-4 shrink-0 text-brand" aria-hidden />
              <p>
                <span className="font-medium text-foreground">No black box.</span> A shared board, a
                staging link and a short note each week — so there are no surprises at handover.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-t border-border">
        <div className="container-page grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <SectionHeading
            eyebrow="How I work"
            title={
              <>
                Good work, without the{" "}
                <span className="font-serif font-normal">agency overhead</span>.
              </>
            }
            description="A small, direct way of working — built around clear decisions and code you can keep using after the project ends."
            className="lg:sticky lg:top-28"
          />

          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {principles.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 0.06} className="h-full">
                <div className="flex h-full flex-col border-t border-border pt-5">
                  <principle.icon className="size-4 text-brand" aria-hidden />
                  <h3 className="mt-5 text-sm font-semibold tracking-tight">{principle.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {principle.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-border">
        <div className="container-page">
          <SectionHeading
            eyebrow="Recent work"
            title={
              <>
                A few things I&apos;ve <span className="font-serif font-normal">built</span>.
              </>
            }
            description="Small products and client builds, mostly made to solve a specific problem."
            action={
              <Button asChild variant="outline" className="rounded-full">
                <Link href="/about">
                  The longer story <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            }
          />

          <WorkStack items={work} />
        </div>
      </section>

      <section className="section-pad border-t border-border">
        <div className="container-page">
          <SectionHeading
            eyebrow="Engagements"
            title={
              <>
                Ways to <span className="font-serif font-normal">work together</span>.
              </>
            }
            description="Every engagement is quoted after a short call. You get a written scope, a fixed quote for that scope and a timeline before any work begins."
          />

          <div className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-0">
            {engagements.map((engagement, index) => (
              <Reveal key={engagement.title} delay={index * 0.06} className="h-full">
                <div
                  className={cn(
                    "flex h-full flex-col border-t border-border pt-6",
                    index > 0 && "lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0",
                    index < engagements.length - 1 && "lg:pr-8",
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-semibold tracking-tight">{engagement.title}</h3>
                    <Badge variant={index === 0 ? "brand" : "outline"}>{engagement.badge}</Badge>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {engagement.description}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {engagement.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-foreground/80"
                      >
                        <Check className="mt-0.5 size-3.5 shrink-0 text-brand" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-[11px] leading-relaxed text-muted-foreground">
                    <span className="font-medium text-foreground/70">Best for:</span>{" "}
                    {engagement.bestFor}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/70 pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                      {engagement.meta}
                    </span>
                    <Link
                      href={contactHref(`${engagement.title} engagement`)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-brand transition-colors hover:text-brand/80"
                    >
                      Ask about it <ArrowUpRight className="size-3.5" aria-hidden />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.08} className="mt-12">
            <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Not sure what you need?</span>{" "}
                Describe the problem and I will suggest the smallest useful next step.
              </p>
              <Link
                href={contactHref("Help me scope a project")}
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand link-underline"
              >
                Ask me to scope it <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-t border-border">
        <div className="container-page grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="FAQ"
              title={
                <>
                  Questions, <span className="font-serif font-normal">answered</span>.
                </>
              }
              description="The things people ask before we start. If yours is not here, send it over."
            />
            <Link
              href={contactHref("Question about services")}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand link-underline"
            >
              Ask a different question <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>

          <div className="border-t border-border">
            {faqs.map((faq, index) => (
              <Reveal key={faq.question} delay={index * 0.03}>
                <details className="group border-b border-border py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-medium [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <ChevronDown
                      className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-180"
                      aria-hidden
                    />
                  </summary>
                  <p className="mt-3 max-w-2xl pr-6 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-page">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-7 sm:p-10 lg:p-14">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-28 size-80 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--aqua)_16%,transparent),transparent_70%)]"
              />
              <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    <span className="h-px w-8 bg-brand" /> Start here
                  </div>
                  <h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl">
                    Have something{" "}
                    <span className="font-serif font-normal">in mind</span>?
                  </h2>
                  <p className="mt-4 max-w-lg text-[0.98rem] leading-relaxed text-muted-foreground">
                    Tell me what you are building, what is getting in the way, and when you would
                    like it live. I will reply with an honest answer and a next step.
                  </p>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <Button asChild size="lg" variant="brand">
                      <Link href={contactHref("Project enquiry")}>
                        Start a project <ArrowUpRight className="size-4" />
                      </Link>
                    </Button>
                    <Button asChild size="lg" variant="outline">
                      <a href={`mailto:${settings.email}`}>
                        <Mail className="size-4" /> Email me
                      </a>
                    </Button>
                  </div>
                </div>

                <div className="rounded-2xl border border-border bg-background/60 p-5 backdrop-blur-sm">
                  <div className="space-y-3.5 text-xs text-muted-foreground">
                    <p className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 size-3.5 shrink-0 text-brand" aria-hidden />
                      {settings.location}
                    </p>
                    <p className="flex items-start gap-2.5">
                      <Clock className="mt-0.5 size-3.5 shrink-0 text-brand" aria-hidden />
                      Usually replies in 1–2 working days
                    </p>
                    <p className="flex items-start gap-2.5">
                      <Globe2 className="mt-0.5 size-3.5 shrink-0 text-brand" aria-hidden />
                      Remote-friendly · UTC+5:45
                    </p>
                  </div>
                  <div className="mt-5 border-t border-border pt-4">
                    <a
                      href={`mailto:${settings.email}`}
                      className="break-all text-sm font-medium text-foreground transition-colors hover:text-brand"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
