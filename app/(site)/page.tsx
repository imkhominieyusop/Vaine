import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarHeart, MapPin, PhoneCall, Sparkles } from "lucide-react";

import { BeforeAfterCard } from "@/components/before-after-card";
import { CtaBanner } from "@/components/marketing/cta-banner";
import { CategorySpotlightCard } from "@/components/marketing/category-spotlight-card";
import { ServiceSpotlightCard } from "@/components/marketing/service-spotlight-card";
import { SectionHeading } from "@/components/section-heading";
import { TestimonialCard } from "@/components/testimonial-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  businessHours,
  featuredPromoHighlights,
  galleryPlaceholders,
  homepageFeaturedCategorySlugs,
  homepageTreatmentCategorySlugs,
  siteConfig,
  testimonials,
  whyChooseVaine
} from "@/lib/content/site";
import { getServiceCatalog } from "@/lib/server/clinic-data";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Premium aesthetic, wellness, and spa treatments at VAINE AESTHETICS & SPA in Pagadian City, with elegant booking and consultation flows."
};

export default async function HomePage() {
  const catalog = await getServiceCatalog();
  const featuredCategories = homepageFeaturedCategorySlugs.flatMap((slug) => {
    const category = catalog.categories.find((item) => item.slug === slug);
    return category ? [category] : [];
  });
  const treatmentCategories = homepageTreatmentCategorySlugs.flatMap((slug) => {
    const category = catalog.categories.find((item) => item.slug === slug);
    return category ? [category] : [];
  });
  const promoServices = catalog.services.filter((service) => service.isPromo).slice(0, 3);

  return (
    <div className="page-shell space-y-16">
      <section className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] lg:items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary shadow-soft">
            <Sparkles className="h-3.5 w-3.5" />
            Pagadian City Premium Clinic
          </div>
          <div className="space-y-5">
            <h1 className="font-heading text-4xl leading-tight text-foreground text-balance md:text-5xl">
              {siteConfig.headline}
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-muted-foreground md:text-base">
              {siteConfig.subheadline}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/booking">{siteConfig.bookingLabel}</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/services">View Services</Link>
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="bg-white/72">
              <p className="section-eyebrow">Care focus</p>
              <p className="mt-3 text-sm font-semibold text-foreground">Aesthetic, wellness, and spa treatments</p>
            </Card>
            <Card className="bg-white/72">
              <p className="section-eyebrow">Location</p>
              <p className="mt-3 text-sm font-semibold text-foreground">Aline Hotel, Ground Floor</p>
            </Card>
            <Card className="bg-white/72">
              <p className="section-eyebrow">Experience</p>
              <p className="mt-3 text-sm font-semibold text-foreground">Elegant, calm, and consultation-led</p>
            </Card>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="relative min-h-[320px] overflow-hidden p-0 sm:row-span-2">
            <Image
              src="/images/vaine/vaine-clinic-reception-01.jpg"
              alt="VAINE AESTHETICS & SPA reception interior"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#593926]/60 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 space-y-2 p-6 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/75">VAINE Experience</p>
              <p className="font-heading text-3xl leading-none">Soft luxury, clear care, thoughtful follow-up</p>
            </div>
          </Card>
          <Card className="relative min-h-[152px] overflow-hidden p-0">
            <Image
              src="/images/vaine/vaine-iv-drip-lounge.jpg"
              alt="Wellness drip lounge treatment at VAINE"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#593926]/50 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-sm font-semibold">Doctor-led procedures and guided consultations</p>
            </div>
          </Card>
          <Card className="bg-[linear-gradient(135deg,rgba(255,251,248,0.9),rgba(231,213,201,0.8))]">
            <p className="section-eyebrow">Contact</p>
            <div className="mt-4 grid gap-3 text-sm">
              <a href={siteConfig.phoneHref} className="inline-flex items-center gap-2 font-semibold text-foreground">
                <PhoneCall className="h-4 w-4 text-primary" />
                {siteConfig.phoneDisplay}
              </a>
              <a
                href={siteConfig.mapHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-start gap-2 text-muted-foreground"
              >
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" />
                <span>{siteConfig.location}</span>
              </a>
            </div>
          </Card>
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading
          eyebrow="Featured Services"
          title="Signature treatments clients can discover quickly"
          description="A curated entry point into Vaine’s most-requested aesthetic, wellness, and beauty services."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featuredCategories.map((category) => (
            <CategorySpotlightCard key={category.slug} category={category} href={`/services/${category.slug}`} />
          ))}
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="bg-[linear-gradient(145deg,rgba(255,251,248,0.95),rgba(242,233,228,0.88))]">
          <SectionHeading
            eyebrow="Why Choose Vaine"
            title="A premium clinic presence without the pressure"
            description="Every touchpoint is designed to feel reassuring, polished, and easy to navigate on mobile or desktop."
          />
        </Card>
        <div className="grid gap-4 md:grid-cols-2">
          {whyChooseVaine.map((item) => (
            <Card key={item} className="bg-white/72">
              <p className="text-sm leading-7 text-muted-foreground">{item}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading
          eyebrow="Promotions"
          title="Polished offers designed to convert with confidence"
          description="Highlight limited-time offers while still keeping the experience elegant and clinically reassuring."
        />
        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="grid gap-5 md:grid-cols-2">
            {promoServices.map((service) => (
              <ServiceSpotlightCard
                key={service.slug}
                service={service}
                href={`/services/${service.categorySlug}/${service.slug}`}
              />
            ))}
          </div>
          <Card className="flex flex-col justify-between bg-[linear-gradient(180deg,rgba(255,250,246,0.96),rgba(242,231,223,0.9))]">
            <div className="space-y-4">
              {featuredPromoHighlights.map((item) => (
                <div key={item.title} className="rounded-[1.5rem] border border-white/80 bg-white/75 p-5">
                  <p className="font-heading text-2xl text-foreground">{item.title}</p>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.description}</p>
                  <Link href={item.cta} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Explore offer
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
            <Button asChild variant="secondary" className="mt-6 w-fit">
              <Link href="/promos">View promo landing page</Link>
            </Button>
          </Card>
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading
          eyebrow="Treatment Categories"
          title="Browse the treatment menu by care goal"
          description="Clients can move naturally from facial and skin care into wellness, beauty maintenance, and consultation-led services."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {treatmentCategories.map((category) => (
            <CategorySpotlightCard
              key={category.slug}
              category={category}
              eyebrow={category.heroTitle}
              href={`/services/${category.slug}`}
            />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading
          eyebrow="Before & After"
          title="Gallery placeholder for future transformation stories"
          description="A soft visual section ready for verified before-and-after imagery, treatment showcases, and result highlights."
        />
        <div className="grid gap-5 lg:grid-cols-2">
          {galleryPlaceholders.slice(0, 4).map((item) => (
            <BeforeAfterCard
              key={item.id}
              title={item.title}
              description={`${item.subtitle}. Replace with verified treatment imagery when available.`}
              beforeImageUrl={item.imageUrl}
              afterImageUrl={item.imageUrl}
            />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading
          eyebrow="Testimonials"
          title="Client stories placeholder ready for future social proof"
          description="The layout is prepared for polished testimonials, review snapshots, and treatment-specific feedback."
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((item) => (
            <TestimonialCard key={item.id} name={item.name} treatment={item.treatment} quote={item.quote} />
          ))}
        </div>
      </section>

      <section>
        <CtaBanner
          eyebrow="Booking CTA"
          title="Ready to plan your visit with Vaine?"
          description="Move straight into booking, or start with a consultation if you’d like guidance on the most suitable treatment or package."
          actions={
            <>
              <Button asChild size="lg" className="bg-white text-primary hover:bg-[#f8f1ec]">
                <Link href="/booking">Book an Appointment</Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
                <Link href="/consultation">
                  <CalendarHeart className="h-4 w-4" />
                  Start Consultation
                </Link>
              </Button>
            </>
          }
        />
      </section>

      <section className="space-y-6">
        <SectionHeading
          eyebrow="Contact Details"
          title="Everything clients need before they visit"
          description="Clear contact details, hours, and payment information keep the public website practical as well as beautiful."
        />
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <Card>
            <div className="grid gap-5">
              <div>
                <p className="section-eyebrow">Location</p>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{siteConfig.location}</p>
              </div>
              <div>
                <p className="section-eyebrow">Phone and email</p>
                <div className="mt-3 grid gap-2 text-sm">
                  <a href={siteConfig.phoneHref} className="font-semibold text-foreground">
                    {siteConfig.phoneDisplay}
                  </a>
                  <a href={`mailto:${siteConfig.email}`} className="text-muted-foreground">
                    {siteConfig.email}
                  </a>
                  <a href={siteConfig.instagramHref} target="_blank" rel="noreferrer" className="text-muted-foreground">
                    {siteConfig.instagramHandle}
                  </a>
                </div>
              </div>
            </div>
          </Card>
          <Card>
            <div className="grid gap-3">
              {businessHours.map((item) => (
                <div key={item.day} className="flex items-center justify-between gap-4 rounded-2xl bg-white/75 px-4 py-3 text-sm">
                  <span className="font-semibold text-foreground">{item.day}</span>
                  <span className="text-muted-foreground">{item.hours}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {siteConfig.paymentMethods.map((method) => (
                <Badge key={method}>{method}</Badge>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
