import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function PageIntro({
  eyebrow,
  title,
  description,
  actions,
  aside,
  align = "left",
  className
}: {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: ReactNode;
  aside?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <section
      className={cn(
        "grid gap-6 rounded-[2rem] border border-white/70 bg-[linear-gradient(135deg,rgba(255,255,255,0.78),rgba(247,239,235,0.9))] p-6 shadow-soft backdrop-blur md:p-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end",
        align === "center" && "lg:grid-cols-1",
        className
      )}
    >
      <div className={cn("space-y-4", align === "center" && "mx-auto max-w-3xl text-center")}>
        {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
        <div className="space-y-3">
          <h1 className="page-title max-w-3xl text-balance">{title}</h1>
          <p className="page-copy max-w-2xl">{description}</p>
        </div>
        {actions ? (
          <div className={cn("flex flex-wrap gap-3", align === "center" && "justify-center")}>{actions}</div>
        ) : null}
      </div>
      {aside ? <div className={cn("grid gap-3", align === "center" && "mx-auto max-w-3xl")}>{aside}</div> : null}
    </section>
  );
}
