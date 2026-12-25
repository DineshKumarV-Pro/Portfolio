import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
}

/**
 * Original geometric wordmark for Dinesh Kumar's portfolio.
 * Proportioned to match the optical height (~17px) and visual weight
 * of the header brand slot without reusing any third-party logo.
 */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 select-none font-sans text-[18px] font-semibold leading-none tracking-[-0.045em] text-white",
        className
      )}
    >
      <span>Dinesh</span>
    </span>
  );
}
