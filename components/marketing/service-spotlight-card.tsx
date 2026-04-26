import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getServiceDisplayPrice } from "@/lib/content/service-menu";
import type { ServiceSeed } from "@/lib/types";

export function ServiceSpotlightCard({
  service,
  href
}: {
  service: ServiceSeed;
  href: string;
}) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden p-0">
      <div className="relative h-52 overflow-hidden bg-[linear-gradient(135deg,rgba(215,177,146,0.26),rgba(195,182,178,0.45))]">
        {service.imageUrl ? (
          <Image
            src={service.imageUrl}
            alt={service.name}
            fill
            className="object-cover transition duration-500 group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-[#593926]/35 via-transparent to-transparent" />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-6 p-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{service.categoryName}</Badge>
            {service.isPromo ? <Badge>Promo</Badge> : null}
            {service.requiresConsultation ? <Badge>Consultation</Badge> : null}
          </div>
          <div className="space-y-2">
            <h3 className="font-heading text-[1.9rem] leading-tight text-foreground">{service.name}</h3>
            <p className="text-sm leading-7 text-muted-foreground">{service.description}</p>
          </div>
        </div>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <span className="font-semibold text-primary">{getServiceDisplayPrice(service)}</span>
            <span className="text-muted-foreground">{service.durationMinutes} min</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href={href}>View treatment</Link>
            </Button>
            <Link
              href={href}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
            >
              Learn more
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}
