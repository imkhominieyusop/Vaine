import type { ReactNode } from "react";

import { Card } from "@/components/ui/card";

export function CtaBanner({
  eyebrow,
  title,
  description,
  actions
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions: ReactNode;
}) {
  return (
    <Card className="overflow-hidden bg-[linear-gradient(135deg,rgba(89,57,38,0.98),rgba(151,109,89,0.92))] text-white">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div className="space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-white/70">{eyebrow}</p>
          <h2 className="font-heading text-3xl leading-tight text-white">{title}</h2>
          <p className="max-w-2xl text-sm leading-7 text-white/78">{description}</p>
        </div>
        <div className="flex flex-wrap gap-3">{actions}</div>
      </div>
    </Card>
  );
}
