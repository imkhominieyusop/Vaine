import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-[color:rgba(182,159,141,0.25)] bg-[rgba(255,250,246,0.9)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary",
        className
      )}
      {...props}
    />
  );
}
