import type { Metadata } from "next";
import { HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";

import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { brandImages, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn more about VAINE Aesthetics & Spa, a premium aesthetic clinic and spa in Pagadian City focused on elegant care and real treatment options."
};

export default function AboutPage() {
  return (
    <div className="container pb-24 pt-16 md:pt-20">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <SectionHeading
          eyebrow="About VAINE"
          title="A clinic and spa experience designed to feel calm, premium, and personal"
          description="VAINE Aesthetics & Spa blends modern aesthetic care with the comfort and softness of a luxury spa. The result is a space that feels polished, trustworthy, and worth booking."
        />
        <Card className="overflow-hidden border-[#ead8cf] bg-white/85 p-0">
          <div className="relative min-h-[420px]">
            <img src={brandImages.founder} alt="Dr. Kath of VAINE Aesthetics & Spa" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#593926]/70 via-[#593926]/10 to-transparent" />
            <div className="absolute left-6 top-6 rounded-full bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Founder Feature
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6">
              <div className="rounded-[2rem] border border-white/50 bg-white/78 p-6 backdrop-blur-md">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary/80">Meet VAINE</p>
                <p className="mt-3 font-heading text-3xl text-foreground">A polished clinic-spa presence led with warmth and confidence.</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {[
          {
            icon: Sparkles,
            title: "Soft Luxury",
            text: "A feminine, polished visual language that feels elevated without looking sterile or intimidating."
          },
          {
            icon: ShieldCheck,
            title: "Professional Trust",
            text: "Service presentation, hygiene cues, and consultation language are built to reassure first-time and returning clients."
          },
          {
            icon: HeartHandshake,
            title: "Personalized Care",
            text: "Clients are guided with warmth and clarity so they can book confidently and understand what to expect."
          }
        ].map((item) => (
          <AnimatedSection key={item.title}>
            <Card className="border-[#efe4de] bg-white/85">
              <item.icon className="h-10 w-10 text-primary" />
              <h2 className="mt-6 font-heading text-3xl text-foreground">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p>
            </Card>
          </AnimatedSection>
        ))}
      </div>

      <div className="mt-16 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Card className="overflow-hidden border-[#ead8cf] bg-white/85 p-0">
          <img
            src={brandImages.team}
            alt="VAINE Aesthetics & Spa team portrait"
            className="h-[420px] w-full object-cover"
          />
        </Card>
        <Card className="border-[#ead8cf] bg-[#f5efea]">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-primary/80">Our Team</p>
          <h2 className="mt-3 font-heading text-4xl text-foreground">A real clinic team clients can trust in Pagadian City.</h2>
          <div className="mt-4 space-y-4 text-sm leading-7 text-muted-foreground">
            <p>
              These real brand portraits help the website feel more credible, grounded, and welcoming from the first scroll.
            </p>
            <p>
              Instead of stock visuals, visitors now see the people, personality, and premium atmosphere behind VAINE Aesthetics & Spa.
            </p>
            <p className="font-semibold text-primary">{siteConfig.address}</p>
          </div>
        </Card>
      </div>

      <Card className="mt-16 border-[#ead8cf] bg-[#f5efea]">
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-primary/80">What Makes The Brand Work</p>
            <h2 className="mt-3 font-heading text-4xl text-foreground">Premium enough to feel aspirational, clear enough to convert.</h2>
          </div>
          <div className="space-y-4 text-sm leading-7 text-muted-foreground">
            <p>
              The website balances emotional appeal with real service clarity. Visitors see pricing, promos, trust
              cues, and booking actions quickly.
            </p>
            <p>
              This helps position VAINE as a high-end aesthetic clinic Pagadian clients can trust for facials, laser
              treatment inquiries, beauty services, and wellness support.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
