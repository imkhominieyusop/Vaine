import Link from "next/link";

import { BookingWizard } from "@/components/booking/booking-wizard";
import { PageIntro } from "@/components/marketing/page-intro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { bookingHighlights } from "@/lib/content/site";
import { getServiceCatalog, getStaffList } from "@/lib/server/clinic-data";

export const metadata = {
  title: "Booking"
};

export default async function BookingPage({
  searchParams
}: {
  searchParams?: Promise<{ category?: string; service?: string; package?: string }>;
}) {
  const [{ categories, services }, { staff, isDemo }] = await Promise.all([getServiceCatalog(), getStaffList()]);
  const params = (await searchParams) ?? {};

  return (
    <div className="page-shell space-y-8">
      <PageIntro
        eyebrow="Booking"
        title="Book your appointment in guided steps"
        description="Select your category, treatment, package, preferred staff, schedule, and client details in one polished mobile-first flow."
        actions={
          <>
            <Button asChild>
              <Link href="/services">Browse services first</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/consultation">Prefer a consultation?</Link>
            </Button>
          </>
        }
        aside={
          <Card className="bg-white/72">
            <p className="section-eyebrow">Booking notes</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {isDemo ? <Badge>Supabase-free demo mode enabled</Badge> : null}
              {params.category ? <Badge>Category preselected</Badge> : null}
              {params.service ? <Badge>Service preselected</Badge> : null}
            </div>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              Perfect for direct bookings, service detail pages, and promo funnels that need a smoother conversion path.
            </p>
          </Card>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        {bookingHighlights.map((item) => (
          <Card key={item}>
            <p className="text-sm leading-7 text-muted-foreground">{item}</p>
          </Card>
        ))}
      </div>

      <BookingWizard
        categories={categories}
        services={services}
        staff={staff}
        initialValues={{
          categorySlug: params.category,
          serviceSlug: params.service,
          packageType: params.package ? decodeURIComponent(params.package) : null
        }}
      />
    </div>
  );
}
