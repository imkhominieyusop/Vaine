import { Card } from "@/components/ui/card";

export function BeforeAfterCard({
  title,
  description,
  beforeImageUrl,
  afterImageUrl,
  beforeAlt,
  afterAlt
}: {
  title: string;
  description: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
  beforeAlt?: string;
  afterAlt?: string;
}) {
  return (
    <Card className="overflow-hidden border-[#efe4de] bg-white/85 p-0">
      <div className="grid gap-0 md:grid-cols-2">
        <div className="relative min-h-64 overflow-hidden bg-gradient-to-br from-[#d8c0b1] to-[#f7f1ed]">
          {beforeImageUrl ? (
            <img src={beforeImageUrl} alt={beforeAlt || `${title} before`} className="h-full w-full object-cover" />
          ) : null}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#593926]/70 to-transparent p-6">
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-white">Before</span>
          </div>
        </div>
        <div className="relative min-h-64 overflow-hidden bg-gradient-to-br from-[#f9f5f2] to-[#cdb3a1]">
          {afterImageUrl ? (
            <img src={afterImageUrl} alt={afterAlt || `${title} after`} className="h-full w-full object-cover" />
          ) : null}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#593926]/70 to-transparent p-6">
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-white">After</span>
          </div>
        </div>
      </div>
      <div className="space-y-3 p-6">
        <h3 className="font-heading text-2xl text-foreground">{title}</h3>
        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
        <p className="text-xs uppercase tracking-[0.22em] text-primary/80">Results may vary</p>
      </div>
    </Card>
  );
}
