import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { stats } from "@/config/content";
import { cn } from "@/lib/utils";
import { typo } from "@/lib/typo";

export function SocialProof() {
  return (
    <section
      aria-label="Ключевые показатели программы"
      className="mt-14 border-y border-line sm:mt-20"
    >
      <Container>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 0.06}
              y={12}
              className={cn(
                "px-3 py-8 sm:px-6 sm:py-10",
                index % 2 === 1 && "border-l border-line",
                index < 2 && "border-b border-line lg:border-b-0",
                index > 0 && "lg:border-l lg:border-line",
              )}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-2.5">
                  <span className="font-display text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[0.9] text-accent">
                    {stat.value}
                  </span>
                  <span className="text-[11px] uppercase leading-[1.3] tracking-[0.12em] text-muted sm:text-[12px]">
                    {typo(stat.label)}
                  </span>
                </div>
                <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-dim">
                  {typo(stat.note)}
                </p>
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
