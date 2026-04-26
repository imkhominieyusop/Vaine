import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { ServiceCategorySeed } from "@/lib/types";

export function CategorySpotlightCard({
  category,
  eyebrow,
  href
}: {
  category: ServiceCategorySeed;
  eyebrow?: string;
  href: string;
}) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden p-0">
      <div className="relative h-48 overflow-hidden bg-[linear-gradient(135deg,rgba(215,177,146,0.24),rgba(144,131,127,0.3))]">
        <Image
          src={category.imageUrl}
          alt={category.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#593926]/30 via-transparent to-transparent" />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-6 p-6">
        <div className="space-y-3">
          {eyebrow ? <p className="section-eyebrow">{eyebrow}</p> : null}
          <div className="space-y-2">
            <h3 className="font-heading text-[1.8rem] leading-tight text-foreground">{category.name}</h3>
            <p className="text-sm leading-7 text-muted-foreground">{category.shortDescription}</p>
          </div>
        </div>
        <Button asChild variant="secondary" className="w-fit">
          <Link href={href}>Explore category</Link>
        </Button>
      </div>
    </Card>
  );
}
