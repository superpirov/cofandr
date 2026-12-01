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
 * Карточка основателя. Фото подхватывается из /public/images/founders/,
 * пока файла нет — показывается монограмма, а не выдуманное лицо.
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
    <figure
      className={cn(
        "overflow-hidden rounded-[20px] border border-line bg-surface text-fg",
        className,
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#f3efe0]">
        {photo ? (
          <Image
            src={src}
            alt={`${founder.name} — ${founder.role}`}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 280px, 45vw"
            /* Фото на белом фоне: multiply убирает белый прямоугольник. */
            className="object-cover object-top mix-blend-multiply"
          />
        ) : (
          <div className="relative flex h-full flex-col items-center justify-center gap-3">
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

      <figcaption className="px-4 pb-4 pt-3">
        <p className="font-sans text-[13px] font-semibold leading-tight">
          {founder.name}
        </p>
        <p className="mt-1 font-sans text-[10px] uppercase leading-relaxed tracking-[0.12em] text-dim">
          {founder.role}
        </p>
      </figcaption>
    </figure>
  );
}
