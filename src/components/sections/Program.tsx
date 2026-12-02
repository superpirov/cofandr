import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { program } from "@/config/program";
import { typo } from "@/lib/typo";

export function Program() {
  return (
    <section id="program" className="py-20 sm:py-24 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={program.eyebrow}
            title={program.title}
            description={program.description}
          />
        </Reveal>

        <div className="mt-10 lg:mt-12">
          <Reveal delay={0.1}>
            <Accordion
              defaultOpenId={program.modules[0].number}
              items={program.modules.map((module) => ({
                id: module.number,
                trigger: (
                  <span className="flex items-center gap-4 sm:gap-8">
                    <span className="w-16 shrink-0 font-display text-xl text-accent sm:w-[88px] sm:text-3xl">
                      {module.number}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-sans text-lg font-medium normal-case tracking-[-0.015em] sm:text-2xl">
                        {typo(module.title)}
                      </span>
                      <span className="mt-1.5 block font-sans text-[11px] uppercase leading-[1.4] tracking-[0.14em] text-dim">
                        Практический модуль
                      </span>
                    </span>
                  </span>
                ),
                content: (
                  <div className="sm:pl-[120px]">
                    <p className="max-w-[520px] text-sm leading-relaxed text-muted">
                      {typo(module.summary)}
                    </p>
                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {module.lessons.map((lesson) => (
                        <li
                          key={typo(lesson)}
                          className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[7px] h-px w-3 shrink-0 bg-accent/60"
                          />
                          {typo(lesson)}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 rounded-[14px] border border-line bg-surface p-5">
                      <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-dim">
                        Результат модуля
                      </p>
                      <p className="mt-2 text-[13px] leading-relaxed text-fg/90">
                        {typo(module.outcome)}
                      </p>
                    </div>
                  </div>
                ),
              }))}
            />
            <div className="mt-4 rounded-[20px] border border-line bg-surface p-6 sm:p-7">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-dim">
                Дополнительно
              </p>
              <p className="mt-3 font-sans text-[15px] font-medium normal-case">
                {typo(program.bonus.title)}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {typo(program.bonus.text)}
              </p>
            </div>
            <div className="mt-8">
              <Button href="#pricing" variant="accent" className="w-full sm:w-auto">
                Выбрать тариф
                <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
