import * as React from "react";

import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-[color:rgba(188,164,146,0.2)] bg-white/85 p-6 shadow-soft backdrop-blur-sm",
        className
      )}
      {...props}
    />
  );
}
