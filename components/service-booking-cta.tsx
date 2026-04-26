import Link from "next/link";
import { CalendarDays, MessageCircle } from "lucide-react";

import type { Promo, Service } from "@/data/site";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";

type Props = {
  source: string;
  service?: Service;
  promo?: Promo;
  compact?: boolean;
};

export function ServiceBookingCTA({ source, service, promo, compact = false }: Props) {
  const label = service ? service.name : promo ? promo.name : "your visit";
  const params = new URLSearchParams({
    source,
    page_origin: source,
    service_interest: service?.name ?? "",
    promo_interest: promo?.name ?? "",
    pipeline_stage: service?.ghlPipelineStage ?? promo?.ghlPipelineStage ?? "New Inquiry"
  });

  return (
    <div className={`flex ${compact ? "flex-col" : "flex-col sm:flex-row"} gap-3`}>
      <Button asChild size={compact ? "default" : "lg"} className="w-full sm:w-auto">
        <Link href={`/booking?${params.toString()}`}>
          <CalendarDays className="h-4 w-4" />
          {service ? "Book This Service" : promo ? "Claim This Promo" : "Book Appointment"}
        </Link>
      </Button>
      <Button asChild variant="secondary" size={compact ? "default" : "lg"} className="w-full sm:w-auto">
        <a href={siteConfig.messengerHref}>
          <MessageCircle className="h-4 w-4" />
          {service ? "Ask About This Service" : promo ? "Ask About Offer" : `Chat About ${label}`}
        </a>
      </Button>
    </div>
  );
}
