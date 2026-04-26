import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CategorySpotlightCard } from "@/components/marketing/category-spotlight-card";
import { PageIntro } from "@/components/marketing/page-intro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getCategoryBySlug, getServiceDisplayPrice, serviceCategories } from "@/lib/content/service-menu";
import { getServiceCategoryPageData } from "@/lib/server/clinic-data";

export async function generateStaticParams() {
  return serviceCategories.map((category) => ({ categorySlug: category.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ categorySlug: string }>;
}): Promise<Metadata> {
  const { categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);

  return {
    title: category?.name ?? "Service Category"
  };
}

export default async function ServiceCategoryPage({
  params
}: {
  params: Promise<{ categorySlug: string }>;
}) {
  const { categorySlug } = await params;
  const { category, services, relatedCategories } = await getServiceCategoryPageData(categorySlug);

  if (!category) {
    notFound();
  }

  return (
    <div className="page-shell space-y-8">
      <PageIntro
        eyebrow={category.shortDescription}
        title={category.name}
        description={category.heroDescription}
        actions={
          <>
            <Button asChild>
              <Link href={`/booking?category=${category.slug}`}>Book from this category</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/consultation">Need a consultation?</Link>
            </Button>
          </>
        }
        aside={
          <Card className="relative min-h-[220px] overflow-hidden p-0">
            <Image
              src={category.imageUrl}
              alt={category.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 320px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#593926]/50 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/75">{category.heroTitle}</p>
              <p className="mt-2 text-sm leading-6 text-white/85">{category.description}</p>
            </div>
          </Card>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[1fr_0.32fr]">
        <div className="grid gap-5">
          {services.map((service) => (
            <Card key={service.slug} className="grid gap-5 md:grid-cols-[1fr_auto]">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {service.isPromo ? <Badge>Promo</Badge> : null}
                  {service.isPackage ? <Badge>Package</Badge> : null}
                  {service.requiresConsultation ? <Badge>Consultation required</Badge> : null}
                </div>
                <h2 className="mt-4 font-heading text-[1.9rem] leading-tight text-foreground">{service.name}</h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{service.description}</p>
                {service.packages?.length ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.packages.map((item) => (
                      <Badge key={item.packageType}>
                        {item.packageType}: ₱{item.packagePrice?.toLocaleString() ?? 0}
                      </Badge>
                    ))}
                  </div>
                ) : null}
              </div>
              <div className="rounded-[26px] bg-[rgba(255,249,244,0.88)] p-5 text-left md:min-w-[220px]">
                <p className="section-eyebrow">Rate</p>
                <p className="mt-3 text-lg font-semibold text-primary">{getServiceDisplayPrice(service)}</p>
                <p className="mt-4 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {service.durationMinutes} min
                </p>
                <Button asChild className="mt-5 w-full">
                  <Link href={`/services/${category.slug}/${service.slug}`}>Open details</Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
        <div className="grid gap-5">
          <Card>
            <p className="section-eyebrow">Need help choosing?</p>
            <h3 className="mt-3 font-heading text-[1.9rem] leading-tight text-foreground">Book a guided consultation</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Use the booking flow to choose your preferred staff member, package option, and appointment schedule.
            </p>
            <Button asChild className="mt-6">
              <Link href={`/booking?category=${category.slug}`}>Start booking</Link>
            </Button>
          </Card>
          <Card>
            <p className="section-eyebrow">Related categories</p>
            <div className="mt-4 grid gap-4">
              {relatedCategories.map((item) => (
                <CategorySpotlightCard key={item.slug} category={item} href={`/services/${item.slug}`} />
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
