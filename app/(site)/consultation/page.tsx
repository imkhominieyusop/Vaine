import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { ClinicLeadForm } from "@/components/forms/clinic-lead-form";
import { CtaBanner } from "@/components/marketing/cta-banner";
import { PageIntro } from "@/components/marketing/page-intro";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { consultationHighlights } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Consultation",
  description:
    "Start a consultation with VAINE AESTHETICS & SPA to get guidance on the right treatment, package, or doctor-led procedure."
};

export default function ConsultationPage() {
  return (
    <div className="page-shell space-y-8">
      <PageIntro
        eyebrow="Consultation Landing Page"
        title="Start with guidance before you commit to treatment"
        description="Perfect for first-time clients, advanced aesthetic plans, and anyone who wants the Vaine team to recommend the most suitable next step."
        actions={
          <>
            <Button asChild>
              <Link href="/booking">Book directly instead</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/services">View services</Link>
            </Button>
          </>
        }
        aside={
          <Card className="relative min-h-[260px] overflow-hidden p-0">
            <Image
              src="/images/vaine/vaine-treatment-room-02.jpg"
              alt="Private treatment room at VAINE"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 320px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#593926]/60 via-[#593926]/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/75">Why consultation works</p>
              <div className="mt-4 grid gap-3">
                {consultationHighlights.map((item) => (
                  <div key={item} className="flex gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 text-white" />
                    <p className="text-sm leading-6 text-white/85">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        }
      />

      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="grid gap-4">
          {consultationHighlights.map((item) => (
            <Card key={item}>
              <p className="text-sm leading-7 text-muted-foreground">{item}</p>
            </Card>
          ))}
        </div>
        <ClinicLeadForm title="Request a consultation" source="Consultation Landing Page" />
      </div>

      <CtaBanner
        eyebrow="Next Step"
        title="Prefer to secure a slot right away?"
        description="If you already know the treatment you want, the direct booking flow is ready with service, package, staff, and schedule selection."
        actions={
          <Button asChild size="lg" className="bg-white text-primary hover:bg-[#f8f1ec]">
            <Link href="/booking">Book an Appointment</Link>
          </Button>
        }
      />
    </div>
  );
}
