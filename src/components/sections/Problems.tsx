import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { problems } from "@/config/content";
import { typo } from "@/lib/typo";

export function Problems() {
  return (
    <section id="problems" className="py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal className="min-w-0">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow={problems.eyebrow}
                title={problems.title}
                description={problems.description}
              />
            </div>
          </Reveal>

          <div className="grid min-w-0 gap-4 sm:grid-cols-2">
            {problems.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <div className="theme-yellow group h-full rounded-[16px] bg-yellow p-6 text-ink transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-40px_rgba(0,0,0,0.9)] sm:p-7">
                  <span className="font-display text-3xl leading-none text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-8 font-sans text-[17px] font-medium normal-case leading-snug tracking-[-0.01em]">
                    {typo(item.title)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {typo(item.text)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
