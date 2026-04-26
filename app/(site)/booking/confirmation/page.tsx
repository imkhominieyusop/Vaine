import Link from "next/link";
import { CalendarCheck2, PhoneCall } from "lucide-react";

import { PageIntro } from "@/components/marketing/page-intro";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/lib/content/site";
import { formatDateTime } from "@/lib/format";

export const metadata = {
  title: "Booking Confirmation"
};

export default async function BookingConfirmationPage({
  searchParams
}: {
  searchParams: Promise<{
    reference?: string;
    service?: string;
    date?: string;
    time?: string;
    staff?: string;
    payment?: string;
    package?: string;
    demo?: string;
  }>;
}) {
  const params = await searchParams;

  return (
    <div className="page-shell space-y-8">
      <PageIntro
        eyebrow={params.demo === "1" ? "Demo booking" : "Booking submitted"}
        title="Your appointment request is in"
        description="The clinic team can now review your request, confirm availability, and follow up using the details you submitted."
        aside={
          <Card className="flex min-h-[220px] items-center justify-center bg-[linear-gradient(135deg,rgba(255,251,248,0.95),rgba(244,232,223,0.84))]">
            <CalendarCheck2 className="h-16 w-16 text-primary" />
          </Card>
        }
      />

      <Card className="mx-auto max-w-5xl bg-[linear-gradient(180deg,_rgba(255,251,248,0.95),_rgba(244,232,223,0.84))]">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[28px] bg-white/80 p-6">
            <p className="section-eyebrow">Reference</p>
            <p className="mt-3 text-2xl font-semibold text-foreground">{params.reference ?? "Pending reference"}</p>
          </div>
          <div className="rounded-[28px] bg-white/80 p-6">
            <p className="section-eyebrow">Selected service</p>
            <p className="mt-3 text-2xl font-semibold text-foreground">{params.service ?? "Service request"}</p>
            {params.package ? <p className="mt-2 text-sm text-muted-foreground">Package: {params.package}</p> : null}
          </div>
          <div className="rounded-[28px] bg-white/80 p-6">
            <p className="section-eyebrow">Requested schedule</p>
            <p className="mt-3 text-2xl font-semibold text-foreground">
              {params.date && params.time ? formatDateTime(params.date, params.time) : "To be confirmed"}
            </p>
          </div>
          <div className="rounded-[28px] bg-white/80 p-6">
            <p className="section-eyebrow">Preference</p>
            <p className="mt-3 text-2xl font-semibold text-foreground">{params.staff ?? "No preference"}</p>
            <p className="mt-2 text-sm text-muted-foreground">Payment: {params.payment ?? "GCash"}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/services">Browse more services</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/consultation">Request consultation</Link>
          </Button>
          <Button asChild variant="secondary">
            <a href={siteConfig.phoneHref}>
              <PhoneCall className="h-4 w-4" />
              Call the clinic
            </a>
          </Button>
        </div>
      </Card>
    </div>
  );
}
