import { Quote } from "lucide-react";

import { Card } from "@/components/ui/card";

export function TestimonialCard({
  name,
  quote,
  treatment
}: {
  name: string;
  quote: string;
  treatment?: string;
}) {
  return (
    <Card className="border-[#efe4de] bg-white/85">
      <div className="space-y-5">
        <Quote className="h-8 w-8 text-primary/70" />
        <p className="text-sm leading-7 text-muted-foreground">{quote}</p>
        <div className="space-y-1">
          <p className="text-sm font-semibold text-foreground">{name}</p>
          {treatment ? <p className="text-xs uppercase tracking-[0.18em] text-primary/80">{treatment}</p> : null}
        </div>
      </div>
    </Card>
  );
}
