import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { typo } from "@/lib/typo";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  titleClassName,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="eyebrow flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-6 bg-accent/70" />
          {typo(eyebrow)}
        </p>
      ) : null}
      <Tag className={cn("h-section text-fg", titleClassName)}>
        {typeof title === "string" ? typo(title) : title}
      </Tag>
      {description ? (
        <p
          className={cn(
            "max-w-[600px] text-[15px] leading-relaxed text-muted sm:text-base",
            align === "center" && "mx-auto",
          )}
        >
          {typo(description)}
        </p>
      ) : null}
    </div>
  );
}
