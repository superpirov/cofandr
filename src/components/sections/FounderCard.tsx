import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";
import type { Founder } from "@/config/site";
import { basePath } from "@/lib/basePath";
import { cn } from "@/lib/utils";

function hasPhoto(src: string) {
  return existsSync(path.join(process.cwd(), "public", src.replace(/^\//, "")));
}

/**
 * Основатель: вырезанное фото на тёмном фоне и жёлтая плашка с именем.
 * Пока файла нет — показывается монограмма, а не выдуманное лицо.
 */
export function FounderCard({
  founder,
  priority = false,
  className,
}: {
  founder: Founder;
  priority?: boolean;
  className?: string;
}) {
  const photo = hasPhoto(founder.photo);
  const src = `${basePath}${founder.photo}`;

  return (
    <figure className={cn("relative flex min-w-0 flex-col", className)}>
      <div className="relative aspect-[3/4] w-full overflow-hidden">
        {photo ? (
          <Image
            src={src}
            alt={`${founder.name} — ${founder.role}`}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 320px, 45vw"
            className="object-contain object-bottom"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className="font-display text-[clamp(3rem,7vw,5rem)] leading-none text-accent"
            >
              {founder.monogram}
            </span>
            <span className="font-sans text-[9px] uppercase tracking-[0.24em] text-dim">
              Основатель
            </span>
          </div>
        )}
      </div>

      <figcaption className="relative z-10 -mt-5 rounded-[6px] bg-yellow px-4 py-3 text-ink shadow-[0_16px_36px_-24px_rgba(0,0,0,0.9)] sm:-mt-6 sm:px-5">
        <p className="font-sans text-[13px] font-medium leading-tight sm:text-sm">
          {founder.name}
        </p>
        <p className="mt-1 font-sans text-[9px] uppercase leading-snug tracking-[0.14em] text-ink/70">
          {founder.role}
        </p>
      </figcaption>
    </figure>
  );
}
