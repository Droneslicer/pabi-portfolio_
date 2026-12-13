import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type LabelProps = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

export function Label({ as: Tag = "p", className, children }: LabelProps) {
  return (
    <Tag
      className={cn(
        "text-grey font-mono text-[0.6875rem] tracking-[0.22em] uppercase",
        className
      )}
    >
      {children}
    </Tag>
  );
}
