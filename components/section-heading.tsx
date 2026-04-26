import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl space-y-4", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary/80">{eyebrow}</p>
      ) : null}
      <div className="space-y-3">
        <h2 className="font-heading text-2xl leading-tight text-foreground md:text-3xl">{title}</h2>
        {description ? <p className="text-sm leading-7 text-muted-foreground md:text-base">{description}</p> : null}
      </div>
    </div>
  );
}
