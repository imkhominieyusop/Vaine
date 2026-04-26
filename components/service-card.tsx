import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { Service } from "@/data/site";
import { ServiceBookingCTA } from "@/components/service-booking-cta";
import { Card } from "@/components/ui/card";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Card className="group flex h-full flex-col justify-between gap-6 border-[#efe4de] bg-white/85">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-[#f2ebe7] px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            {service.category}
          </span>
          <span className="text-sm font-semibold text-primary">{service.price}</span>
        </div>
        <div className="space-y-2">
          <h3 className="font-heading text-2xl text-foreground">{service.name}</h3>
          <p className="text-sm leading-7 text-muted-foreground">{service.shortDescription}</p>
        </div>
      </div>
      <div className="space-y-4">
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition group-hover:gap-3"
        >
          View Details
          <ArrowRight className="h-4 w-4" />
        </Link>
        <ServiceBookingCTA source="service-card" service={service} compact />
      </div>
    </Card>
  );
}
