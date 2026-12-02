import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { finalCta } from "@/config/content";
import { cn } from "@/lib/utils";
import { typo } from "@/lib/typo";

export function FinalCTA() {
  return (
    <section className="pb-20 pt-4 sm:pb-24 lg:pb-32">
      <Container>
        <Reveal>
          <div className="theme-yellow relative overflow-hidden rounded-[28px] bg-yellow px-6 py-16 text-center text-ink sm:px-10 sm:py-20 lg:py-24">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(237,113,29,0.18),transparent_60%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-16 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(45,45,45,0.35),transparent)]"
            />
            <div aria-hidden="true" className="noise absolute inset-0" />

            <div className="relative">
              <p className="eyebrow justify-center">{typo(finalCta.eyebrow)}</p>
              <h2 className="h-section mx-auto mt-6 max-w-[760px]">
                {finalCta.title.map((line, index) => (
                  <span
                    key={line}
                    className={cn(
                      "block",
                      index === finalCta.accentIndex && "text-accent",
                    )}
                  >
                    {typo(line)}
                  </span>
                ))}
              </h2>
              <p className="mx-auto mt-6 max-w-[480px] text-[15px] leading-relaxed text-muted sm:text-base">
                {typo(finalCta.description)}
              </p>
              <div className="mt-9 flex justify-center">
                <Button href="#pricing" size="lg">
                  {finalCta.cta}
                  <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
