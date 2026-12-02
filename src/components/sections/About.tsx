import { Check } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { FounderCard } from "@/components/sections/FounderCard";
import { site } from "@/config/site";
import { about } from "@/config/content";
import { typo } from "@/lib/typo";

export function About() {
  return (
    <section id="about" className="border-t border-line py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <Reveal className="relative min-w-0">
            <div className="grid grid-cols-2 gap-3 lg:sticky lg:top-28">
              {site.founders.map((founder) => (
                <FounderCard key={founder.name} founder={founder} />
              ))}
            </div>
          </Reveal>

          <div className="min-w-0">
            <Reveal>
              <SectionHeading eyebrow={about.eyebrow} title={about.title} titleClassName="text-[clamp(1.25rem,3.4vw,2.75rem)]" />
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-7 text-[13px] uppercase tracking-[0.14em] text-accent">
                {typo(about.positioning)}
              </p>

              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted sm:text-base">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{typo(paragraph)}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-9 rounded-[20px] border border-line bg-surface p-6 sm:p-7">
                <h3 className="font-sans text-[11px] font-semibold normal-case tracking-[0.18em] text-dim">
                  Подтверждённые достижения
                </h3>
                <ul className="mt-5 space-y-3">
                  {about.achievements.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-muted">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-blue text-yellow">
                        <Check className="size-3" strokeWidth={2.4} />
                      </span>
                      {typo(item)}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <blockquote className="mt-10 border-l-2 border-accent pl-6">
                <p className="font-sans text-[clamp(1.15rem,2vw,1.5rem)] font-medium leading-[1.4] text-fg">
                  «{typo(about.quote)}»
                </p>
              </blockquote>
            </Reveal>

            <Reveal delay={0.26}>
              <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
                {about.principles.map((item) => (
                  <div key={item.title}>
                    <dt className="text-[13px] font-medium">{typo(item.title)}</dt>
                    <dd className="mt-1.5 text-[13px] leading-relaxed text-dim">
                      {typo(item.text)}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
