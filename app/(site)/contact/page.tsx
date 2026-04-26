import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, PhoneCall, WalletCards } from "lucide-react";

import { ClinicLeadForm } from "@/components/forms/clinic-lead-form";
import { PageIntro } from "@/components/marketing/page-intro";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { businessHours, contactHighlights, siteConfig } from "@/lib/content/site";

export const metadata = {
  title: "Contact"
};

export default function ContactPage() {
  return (
    <div className="page-shell space-y-8">
      <PageIntro
        eyebrow="Contact"
        title="Connect with VAINE AESTHETICS & SPA"
        description="Reach out for service selection, booking support, consultations, treatment questions, or aftercare follow-up."
        actions={
          <>
            <Button asChild>
              <Link href="/booking">Book an Appointment</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/consultation">Start consultation</Link>
            </Button>
          </>
        }
        aside={
          <Card className="relative min-h-[220px] overflow-hidden p-0">
            <Image
              src="/images/vaine/vaine-clinic-reception-03.jpg"
              alt="VAINE clinic reception interior"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 320px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#593926]/55 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/75">Visit us</p>
              <p className="mt-2 text-sm leading-6 text-white/85">{siteConfig.location}</p>
              <a href={siteConfig.mapHref} target="_blank" rel="noreferrer" className="mt-4 inline-flex text-sm font-semibold text-white">
                Open location
              </a>
            </div>
          </Card>
        }
      />

      <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="grid gap-5">
          <Card>
            <div className="grid gap-5">
              <div className="flex gap-3">
                <MapPin className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="font-semibold text-foreground">Location</p>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{siteConfig.location}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <PhoneCall className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="font-semibold text-foreground">Phone</p>
                  <a href={siteConfig.phoneHref} className="mt-2 block text-sm text-muted-foreground">
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="font-semibold text-foreground">Email</p>
                  <a href={`mailto:${siteConfig.email}`} className="mt-2 block text-sm text-muted-foreground">
                    {siteConfig.email}
                  </a>
                </div>
              </div>
              <div className="flex gap-3">
                <WalletCards className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="font-semibold text-foreground">Payments</p>
                  <p className="mt-2 text-sm text-muted-foreground">{siteConfig.paymentMethods.join(", ")}</p>
                </div>
              </div>
            </div>
          </Card>
          <Card>
            <p className="section-eyebrow">Clinic notes</p>
            <div className="mt-4 grid gap-3">
              {contactHighlights.map((item) => (
                <div key={item} className="rounded-2xl bg-white/80 p-4 text-sm leading-7 text-muted-foreground">
                  {item}
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <p className="section-eyebrow">Hours</p>
            <div className="mt-4 grid gap-3">
              {businessHours.map((item) => (
                <div key={item.day} className="flex items-center justify-between gap-4 text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">{item.day}</span>
                  <span>{item.hours}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {siteConfig.paymentMethods.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>
          </Card>
        </div>

        <ClinicLeadForm title="Send a booking or treatment inquiry" source="Contact Page" />
      </div>
    </div>
  );
}
