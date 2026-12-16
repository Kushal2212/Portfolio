import { Marquee } from "@/components/aceternity/marquee";
import { TechIcon } from "@/components/icons/tech-icons";
import { skills } from "@/lib/content";

export function SkillsMarquee() {
  return (
    <section className="relative border-y border-border py-10">
      <div className="container-page mb-6 flex items-center justify-between gap-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Things I work with
        </p>
        <p className="hidden text-[11px] text-muted-foreground sm:block">
          In roughly the order I reach for them
        </p>
      </div>
      <Marquee className="mask-fade-x" speed="slow">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="flex shrink-0 items-center gap-2.5 rounded-full border border-border/80 bg-card/60 py-1.5 pl-1.5 pr-3.5 text-sm text-foreground"
          >
            <span className="flex size-7 items-center justify-center rounded-full bg-white ring-1 ring-black/10 shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
              <TechIcon name={skill.name} className="size-[18px]" />
            </span>
            <span className="font-medium">{skill.name}</span>
            <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
              {skill.group}
            </span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
