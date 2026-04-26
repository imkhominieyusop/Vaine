"use client";

import { useState } from "react";
import { CalendarDays, ExternalLink } from "lucide-react";

import { siteConfig } from "@/data/site";
import { isPlaceholder } from "@/lib/ghl";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type GhlBookingEmbedProps = {
  title?: string;
  description?: string;
  bookingUrl?: string;
};

export function GhlBookingEmbed({
  title = "Book through our calendar",
  description = "Use the booking request form below, or continue with a direct inquiry through phone, email, or Instagram.",
  bookingUrl = siteConfig.ghl.bookingUrl
}: GhlBookingEmbedProps) {
  const [loaded, setLoaded] = useState(false);
  const hasEmbed = !isPlaceholder(bookingUrl);

  return (
    <Card className="overflow-hidden border-[#ead8cf] bg-white/90 p-0">
      <div className="border-b border-[#efe4de] px-7 py-6">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-primary/80">GHL Booking</p>
        <h3 className="mt-3 font-heading text-3xl text-foreground">{title}</h3>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">{description}</p>
      </div>

      {hasEmbed ? (
        <div className="relative">
          {!loaded ? (
            <div className="absolute inset-0 z-10 flex min-h-[680px] items-center justify-center bg-[#fcfaf9]">
              <div className="space-y-4 text-center">
                <div className="mx-auto h-12 w-12 animate-pulse rounded-full bg-[#ead8cf]" />
                <p className="text-sm text-muted-foreground">Loading booking calendar...</p>
              </div>
            </div>
          ) : null}
          {/* Paste the GHL calendar embed URL or embed-ready page into this iframe source. */}
          <iframe
            src={bookingUrl}
            title="GoHighLevel booking calendar"
            className="min-h-[680px] w-full"
            onLoad={() => setLoaded(true)}
          />
        </div>
      ) : (
        <div className="space-y-5 p-7">
          <div className="rounded-3xl bg-[#f6efea] p-6">
            <p className="text-sm leading-7 text-muted-foreground">
              Online calendar booking will appear here once connected. For now, you can send your preferred schedule
              directly and the clinic can confirm your appointment manually.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href={siteConfig.messengerHref}>
                <CalendarDays className="h-4 w-4" />
                Message to Book
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href={`mailto:${siteConfig.email}?subject=Appointment%20Request`}>
                <ExternalLink className="h-4 w-4" />
                Email the Clinic
              </a>
            </Button>
          </div>
        </div>
      )}

      <div className="border-t border-[#efe4de] bg-[#fcfaf9] px-7 py-5 text-xs leading-6 text-muted-foreground">
        A direct inquiry fallback remains available if embedded booking is not connected.
      </div>
    </Card>
  );
}
