import { Check } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { benefits } from "@/config/content";
import { cn } from "@/lib/utils";
import { typo } from "@/lib/typo";

export function Benefits() {
  const [featured, ...rest] = benefits.items;

  return (
    <section id="benefits" className="relative py-20 sm:py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-px w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/25 to-transparent"
      />
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={benefits.eyebrow}
            title={benefits.title}
            description={benefits.description}
            className="max-w-[1000px]"
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          <Reveal delay={0.05} className="min-w-0 sm:col-span-2 lg:col-span-3 lg:row-span-2">
            <article className="theme-blue flex h-full flex-col justify-between rounded-[20px] bg-blue p-5 sm:p-9">
              <div>
                <span className="eyebrow">{featured.detail}</span>
                <h3 className="mt-6 max-w-[460px] font-display text-[clamp(1.1rem,2vw,1.75rem)] leading-[1.06]">
                  {typo(featured.title)}
                </h3>
                <p className="mt-5 max-w-[440px] text-sm leading-relaxed text-muted sm:text-[15px]">
                  {typo(featured.text)}
                </p>
              </div>
              <div className="mt-10 flex items-center gap-3 text-[13px] text-accent">
                <span className="h-px w-10 bg-accent/50" />
                Каждый шаг ведёт к следующему
              </div>
            </article>
          </Reveal>

          {rest.map((item, index) => (
            <Reveal
              key={item.title}
              delay={0.08 + index * 0.05}
              className={cn(
                "min-w-0 sm:col-span-1 lg:col-span-3",
                index < 2 && "lg:col-span-3",
              )}
            >
              <article className="group flex h-full items-start gap-4 rounded-[20px] border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent/60 sm:p-7">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-blue text-yellow">
                  <Check className="size-3.5" strokeWidth={2.4} />
                </span>
                <div>
                  <h3 className="font-sans text-[15px] font-medium normal-case tracking-[-0.01em]">
                    {typo(item.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {typo(item.text)}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
