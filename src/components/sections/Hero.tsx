import { ArrowDown, ArrowUpRight, ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { FounderCard } from "@/components/sections/FounderCard";
import { HeroTitle } from "@/components/sections/HeroTitle";
import { hero } from "@/config/content";
import { site } from "@/config/site";
import { typo } from "@/lib/typo";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-[104px] sm:pt-[120px] lg:pt-[132px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[30%] left-1/2 size-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(237,113,29,0.12),transparent_62%)]"
      />

      <Container className="relative">
        <Reveal>
          <p className="eyebrow flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center">
            <span aria-hidden="true" className="hidden h-px w-8 bg-accent/70 sm:block" />
            {typo(hero.eyebrow)}
          </p>
        </Reveal>

        <div className="mt-8">
          <HeroTitle lines={hero.title} />
        </div>

        <div className="mt-10 grid gap-12 lg:mt-4 lg:grid-cols-[0.92fr_1.08fr] lg:items-end lg:gap-10">
          <div className="min-w-0 lg:pb-10">
            <Reveal delay={0.15}>
              <div className="flex items-end gap-4 sm:gap-5">
                <span className="font-display text-[clamp(4.5rem,10vw,8.5rem)] leading-[0.76] text-accent">
                  {hero.stat.value}
                </span>
                <span className="pb-1 font-display text-[clamp(1.1rem,2.3vw,1.9rem)] leading-[1.02] text-accent">
                  {hero.stat.label.map((word) => (
                    <span key={word} className="block whitespace-nowrap">
                      {word}
                    </span>
                  ))}
                </span>
              </div>
              <p className="mt-4 text-[11px] uppercase tracking-[0.24em] text-dim">
                {typo(hero.stat.note)}
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <p className="mt-6 max-w-[520px] text-[15px] leading-relaxed text-muted sm:text-base lg:mt-7">
                {typo(hero.subtitle)}
              </p>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="#pricing" size="lg" className="w-full sm:w-auto">
                  {hero.primaryCta}
                  <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Button>
                <Button
                  href="#program"
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {hero.secondaryCta}
                  <ArrowDown className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.4}>
              <p className="mt-8 text-[12px] leading-relaxed text-dim">
                {hero.meta.map((item) => typo(item)).join(" · ")}
              </p>
              <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-dim">
                <ShieldCheck
                  className="mt-px size-3.5 shrink-0 text-accent"
                  strokeWidth={1.6}
                />
                {typo(hero.paymentNote)}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.18} y={16} className="min-w-0">
            <div className="mx-auto grid max-w-[460px] grid-cols-2 items-end gap-3 sm:max-w-[520px] sm:gap-5 lg:max-w-none">
              {site.founders.map((founder, index) => (
                <FounderCard
                  key={founder.name}
                  founder={founder}
                  priority={index === 0}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
