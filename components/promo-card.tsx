import { Clock3 } from "lucide-react";

import type { Promo } from "@/data/site";
import { ServiceBookingCTA } from "@/components/service-booking-cta";
import { Card } from "@/components/ui/card";

export function PromoCard({ promo }: { promo: Promo }) {
  return (
    <Card className="relative overflow-hidden border-[#ead8cf] bg-gradient-to-br from-white via-[#f7f2ee] to-[#efe5df]">
      <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-[#d7b192]/30 blur-2xl" />
      <div className="relative space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/80">Limited Offer</p>
            <h3 className="mt-2 font-heading text-3xl text-foreground">{promo.name}</h3>
          </div>
          <span className="rounded-full bg-[#6e544a] px-3 py-1 text-xs font-semibold text-white">Promo</span>
        </div>
        <div className="flex items-end gap-3">
          <span className="text-lg text-muted-foreground line-through">{promo.originalPrice}</span>
          <span className="font-heading text-4xl text-primary">{promo.promoPrice}</span>
        </div>
        <p className="text-sm leading-7 text-muted-foreground">{promo.highlight}</p>
        <div className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
          <Clock3 className="h-4 w-4" />
          Limited slots only
        </div>
        <ServiceBookingCTA source="promo-card" promo={promo} compact />
      </div>
    </Card>
  );
}
