import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarHeart, Clock3, Sparkles } from "lucide-react";

import { CategorySpotlightCard } from "@/components/marketing/category-spotlight-card";
import { CtaBanner } from "@/components/marketing/cta-banner";
import { PageIntro } from "@/components/marketing/page-intro";
import { ServiceSpotlightCard } from "@/components/marketing/service-spotlight-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getServiceBySlug, serviceMenu } from "@/lib/content/service-menu";
import { getServiceDetailPageData } from "@/lib/server/clinic-data";

export async function generateStaticParams() {
  return serviceMenu.map((service) => ({
    categorySlug: service.categorySlug,
    serviceSlug: service.slug
  }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ categorySlug: string; serviceSlug: string }>;
}): Promise<Metadata> {
  const { serviceSlug } = await params;
  const service = getServiceBySlug(serviceSlug);

  return {
    title: service?.name ?? "Service Details"
  };
}

export default async function ServiceDetailPage({
  params
}: {
  params: Promise<{ categorySlug: string; serviceSlug: string }>;
}) {
  const { categorySlug, serviceSlug } = await params;
  const { category, service, relatedServices, relatedCategories } = await getServiceDetailPageData(categorySlug, serviceSlug);

  if (!category || !service) {
    notFound();
  }

  return (
    <div className="page-shell space-y-8">
      <PageIntro
        eyebrow={category.name}
        title={service.name}
        description={service.description}
        actions={
          <>
            <Button asChild>
              <Link href={`/booking?category=${category.slug}&service=${service.slug}`}>Book this service</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/consultation">Request consultation</Link>
            </Button>
          </>
        }
        aside={
          <Card className="relative min-h-[260px] overflow-hidden p-0">
            <Image
              src={service.imageUrl ?? category.imageUrl}
              alt={service.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 320px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#593926]/55 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/75">{category.heroTitle}</p>
              <p className="mt-2 text-sm leading-6 text-white/85">{category.shortDescription}</p>
            </div>
          </Card>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[1fr_0.38fr]">
        <div className="grid gap-5">
          <Card className="bg-[linear-gradient(180deg,rgba(255,252,250,0.95),rgba(244,232,223,0.82))]">
            <div className="flex flex-wrap gap-2">
              <Badge>{service.categoryName}</Badge>
              <Badge>{service.durationMinutes} min</Badge>
              {service.isPromo ? <Badge>Promo rate available</Badge> : null}
              {service.requiresConsultation ? <Badge>Consultation advised</Badge> : null}
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-[1.5rem] bg-white/80 p-5">
                <p className="section-eyebrow">Treatment overview</p>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {service.description} This page can support treatment education, pricing clarity, and booking intent
                  without overwhelming the client.
                </p>
              </div>
              <div className="rounded-[1.5rem] bg-white/80 p-5">
                <p className="section-eyebrow">Best for</p>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Clients exploring {category.name.toLowerCase()}, those comparing options inside this category, and
                  anyone who wants a clearer next step before booking.
                </p>
              </div>
              <div className="rounded-[1.5rem] bg-white/80 p-5">
                <p className="section-eyebrow">Care note</p>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Treatment suitability, exact plan, and add-ons may vary after staff assessment, especially for
                  advanced or consultation-led services.
                </p>
              </div>
              <div className="rounded-[1.5rem] bg-white/80 p-5">
                <p className="section-eyebrow">Booking note</p>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Use the guided booking flow to reserve a preferred time, share your concern, and add package or staff
                  preferences in one step.
                </p>
              </div>
            </div>
          </Card>

          {service.packages?.length ? (
            <Card>
              <p className="section-eyebrow">Package Options</p>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {service.packages.map((item) => (
                  <div key={item.packageType} className="rounded-[1.5rem] bg-white/75 p-5">
                    <p className="font-heading text-2xl text-foreground">{item.packageType}</p>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">
                      {item.description ?? `${item.sessionsPaid ?? 0} paid sessions with ${item.sessionsBonus ?? 0} free sessions.`}
                    </p>
                    <p className="mt-4 text-sm font-semibold text-primary">₱{item.packagePrice?.toLocaleString() ?? 0}</p>
                    <Button asChild variant="secondary" className="mt-4">
                      <Link
                        href={`/booking?category=${category.slug}&service=${service.slug}&package=${encodeURIComponent(item.packageType)}`}
                      >
                        Choose this package
                      </Link>
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          ) : null}

          {relatedServices.length ? (
            <section className="space-y-5">
              <div className="space-y-2">
                <p className="section-eyebrow">Related Services</p>
                <h2 className="section-title">More options in this category</h2>
              </div>
              <div className="grid gap-5 lg:grid-cols-3">
                {relatedServices.map((item) => (
                  <ServiceSpotlightCard
                    key={item.slug}
                    service={item}
                    href={`/services/${category.slug}/${item.slug}`}
                  />
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <div className="grid gap-5">
          <Card>
            <p className="section-eyebrow">At a glance</p>
            <div className="mt-5 grid gap-4">
              <div className="flex items-start gap-3 rounded-[1.5rem] bg-white/70 p-4">
                <Sparkles className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Premium presentation</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    Elegant detail page structured for real clients, not just a service list.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-[1.5rem] bg-white/70 p-4">
                <Clock3 className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Estimated duration</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{service.durationMinutes} minutes</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-[1.5rem] bg-white/70 p-4">
                <CalendarHeart className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Next step</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    Book directly or begin with a consultation for a more tailored recommendation.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button asChild className="w-full">
                <Link href={`/booking?category=${category.slug}&service=${service.slug}`}>Book now</Link>
              </Button>
              <Button asChild variant="secondary" className="w-full">
                <Link href={`/services/${category.slug}`}>Back to category</Link>
              </Button>
            </div>
          </Card>

          <Card>
            <p className="section-eyebrow">Other Categories</p>
            <div className="mt-4 grid gap-4">
              {relatedCategories.map((item) => (
                <CategorySpotlightCard key={item.slug} category={item} href={`/services/${item.slug}`} />
              ))}
            </div>
          </Card>
        </div>
      </div>

      <CtaBanner
        eyebrow="Ready To Book"
        title="Turn interest into a guided appointment request"
        description="The booking flow keeps the premium feel intact while capturing the details your clinic team needs."
        actions={
          <>
            <Button asChild size="lg" className="bg-white text-primary hover:bg-[#f8f1ec]">
              <Link href={`/booking?category=${category.slug}&service=${service.slug}`}>Book this service</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              <Link href="/contact">Contact the clinic</Link>
            </Button>
          </>
        }
      />
    </div>
  );
}
