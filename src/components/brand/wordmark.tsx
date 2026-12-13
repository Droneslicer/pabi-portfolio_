import { brand } from "@/config/brand";
import { cn } from "@/lib/cn";

export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-display leading-none tracking-[0.28em] uppercase",
        className
      )}
    >
      {brand.name}
      <sup className="ml-1 align-super font-sans text-[0.38em] tracking-normal">
        {brand.mark}
      </sup>
    </span>
  );
}
