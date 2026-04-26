import type { Metadata } from "next";
import Link from "next/link";

import { ClinicLeadForm } from "@/components/forms/clinic-lead-form";
import { CtaBanner } from "@/components/marketing/cta-banner";
import { PageIntro } from "@/components/marketing/page-intro";
import { ServiceSpotlightCard } from "@/components/marketing/service-spotlight-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { promoPageHighlights } from "@/lib/content/site";
import { getServiceCatalog } from "@/lib/server/clinic-data";

export const metadata: Metadata = {
  title: "Promos",
  description:
    "Explore premium promo offers from VAINE AESTHETICS & SPA with direct paths to booking and consultation."
};

export default async function PromosPage() {
  const catalog = await getServiceCatalog();
  const promoServices = catalog.services.filter((service) => service.isPromo).slice(0, 6);

  return (
    <div className="page-shell space-y-8">
      <PageIntro
        eyebrow="Promo Landing Page"
        title="Elegant offers designed to convert without looking noisy"
        description="A premium landing page for social campaigns, ad traffic, and returning clients who want to view featured rates and move straight into booking."
        actions={
          <>
            <Button asChild>
              <Link href="/booking">Book a promo treatment</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/consultation">Request a consultation</Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        {promoPageHighlights.map((item) => (
          <Card key={item}>
            <p className="text-sm leading-7 text-muted-foreground">{item}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {promoServices.map((service) => (
          <ServiceSpotlightCard
            key={service.slug}
            service={service}
            href={`/services/${service.categorySlug}/${service.slug}`}
          />
        ))}
      </div>

      <CtaBanner
        eyebrow="Limited Offers"
        title="Need help choosing the right promo?"
        description="Some offers are ideal for direct booking, while others are better paired with a quick consultation to confirm suitability."
        actions={
          <>
            <Button asChild size="lg" className="bg-white text-primary hover:bg-[#f8f1ec]">
              <Link href="/booking">Book promo slot</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              <Link href="/consultation">Consult first</Link>
            </Button>
          </>
        }
      />

      <ClinicLeadForm title="Ask about a promo or package" source="Promo Landing Page" />
    </div>
  );
}
