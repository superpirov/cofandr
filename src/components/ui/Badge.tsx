import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const variants = {
  recommended: "border-accent bg-accent text-[#2d2d2d]",
  neutral: "border-line bg-surface text-muted",
  accent: "border-accent/50 text-accent",
} as const;

export function Badge({
  children,
  variant = "neutral",
  className,
}: {
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
