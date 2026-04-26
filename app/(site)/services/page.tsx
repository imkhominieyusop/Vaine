import Link from "next/link";
import { Search } from "lucide-react";

import { CategorySpotlightCard } from "@/components/marketing/category-spotlight-card";
import { PageIntro } from "@/components/marketing/page-intro";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getServiceDisplayPrice } from "@/lib/content/service-menu";
import { getServiceCatalog } from "@/lib/server/clinic-data";

export const metadata = {
  title: "Services"
};

export default async function ServicesPage({
  searchParams
}: {
  searchParams?: Promise<{ q?: string }>;
}) {
  const catalog = await getServiceCatalog();
  const resolvedSearchParams = (await searchParams) ?? {};
  const query = resolvedSearchParams.q?.trim().toLowerCase() ?? "";

  const filteredServices = catalog.services.filter((item) => {
    if (!query) return true;
    return (
      item.name.toLowerCase().includes(query) ||
      item.categoryName.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query)
    );
  });

  return (
    <div className="page-shell space-y-8">
      <PageIntro
        eyebrow="Services"
        title="Explore the Vaine treatment menu"
        description="Browse aesthetic, wellness, beauty, and doctor-led services with transparent pricing, category detail, and a polished booking path."
        actions={
          <>
            <Button asChild>
              <Link href="/booking">Book an Appointment</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/consultation">Request a Consultation</Link>
            </Button>
          </>
        }
        aside={
          <>
            <Card className="bg-white/70">
              <p className="section-eyebrow">What you can do here</p>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Compare categories, search the treatment menu, open detailed service pages, and move straight into
                booking.
              </p>
            </Card>
            <Card className="bg-white/70">
              <p className="section-eyebrow">Need guidance?</p>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Consultation-first services and advanced treatments can route through a gentler intake before booking.
              </p>
            </Card>
          </>
        }
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {catalog.categories.slice(0, 6).map((category) => (
          <CategorySpotlightCard key={category.slug} category={category} href={`/services/${category.slug}`} />
        ))}
      </div>

      <form>
        <div className="relative max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            name="q"
            defaultValue={query}
            placeholder="Search facials, drips, lashes, hair, doctor’s procedures..."
            className="h-12 w-full rounded-full border border-[color:rgba(188,164,146,0.22)] bg-white/80 pl-11 pr-4 text-sm outline-none ring-0"
          />
        </div>
      </form>

      <div className="flex flex-wrap gap-3">
        {catalog.categories.map((category) => (
          <Link
            key={category.slug}
            href={`/services/${category.slug}`}
            className="rounded-full border border-[color:rgba(188,164,146,0.18)] bg-white/80 px-4 py-2 text-sm font-medium text-foreground transition hover:bg-white"
          >
            {category.name}
          </Link>
        ))}
      </div>

      <div className="grid gap-8">
        {catalog.categories.map((category) => {
          const categoryServices = filteredServices.filter((item) => item.categorySlug === category.slug);

          if (!categoryServices.length) return null;

          return (
            <section key={category.slug} className="grid gap-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="section-eyebrow">{category.shortDescription}</p>
                  <h2 className="section-title mt-2">{category.name}</h2>
                </div>
                <Button asChild variant="secondary">
                  <Link href={`/services/${category.slug}`}>Open category</Link>
                </Button>
              </div>
              <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
                {categoryServices.slice(0, 6).map((service) => (
                  <Card key={service.slug} className="flex h-full flex-col justify-between">
                    <div>
                      <Badge>{service.categoryName}</Badge>
                      <h3 className="mt-4 font-heading text-[1.85rem] leading-tight text-foreground">{service.name}</h3>
                      <p className="mt-3 text-sm leading-7 text-muted-foreground">{service.description}</p>
                    </div>
                    <div className="mt-6 space-y-4">
                      <div className="flex flex-wrap gap-2">
                        <Badge>{getServiceDisplayPrice(service)}</Badge>
                        <Badge>{service.durationMinutes} min</Badge>
                        {service.packages?.length ? <Badge>{service.packages.length} package option(s)</Badge> : null}
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <Button asChild>
                          <Link href={`/services/${category.slug}/${service.slug}`}>View Details</Link>
                        </Button>
                        <Button asChild variant="secondary">
                          <Link href={`/booking?category=${category.slug}&service=${service.slug}`}>Book</Link>
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {!filteredServices.length ? (
        <EmptyState
          title="No services matched that search"
          description="Try a category name like Facial, Hair, Doctor, or Drip, or clear the search to view the full menu."
          action={
            <Button asChild variant="secondary">
              <Link href="/services">Clear search</Link>
            </Button>
          }
        />
      ) : null}
    </div>
  );
}
