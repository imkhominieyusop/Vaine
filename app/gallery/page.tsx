import type { Metadata } from "next";

import { AnimatedSection } from "@/components/animated-section";
import { BeforeAfterCard } from "@/components/before-after-card";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { brandImages, galleryItems } from "@/data/site";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Preview the visual style, treatment atmosphere, and before-and-after storytelling approach for VAINE Aesthetics & Spa in Pagadian City."
};

export default function GalleryPage() {
  return (
    <div className="container pb-24 pt-16 md:pt-20">
      <SectionHeading
        eyebrow="Gallery"
        title="A polished gallery experience for clinic visuals and before-and-after storytelling"
        description="The layout is ready for real treatment photography, clinic interiors, branded social content, and privacy-conscious progress visuals."
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {galleryItems.map((item, index) => (
          <AnimatedSection key={item.title} className={index % 2 === 0 ? "" : "md:translate-y-8"}>
            <Card className="overflow-hidden border-[#efe4de] bg-white/85 p-0">
              <img src={item.imageUrl} alt={item.imageAlt} className="h-80 w-full object-cover" />
              <div className="space-y-3 p-6">
                <h2 className="font-heading text-3xl text-foreground">{item.title}</h2>
                <p className="text-sm leading-7 text-muted-foreground">{item.description}</p>
              </div>
            </Card>
          </AnimatedSection>
        ))}
      </div>

      <div className="mt-16 grid gap-6 lg:grid-cols-2">
        <BeforeAfterCard
          title="Facial Texture Progress"
          description="A compliant layout for results storytelling that feels reassuring and premium without exaggerated claims."
          beforeImageUrl={brandImages.balayageBeforeAfter}
          afterImageUrl={brandImages.facial}
          beforeAlt="Natural glow before-and-after style image for VAINE Aesthetics"
          afterAlt="VAINE facial treatment editorial visual"
        />
        <BeforeAfterCard
          title="Rejuvenation Review"
          description="A ready-made card for patient-approved progress snapshots, treatment notes, and expectation-setting captions."
          beforeImageUrl="/images/vaine/vaine-serum-dropper.jpg"
          afterImageUrl="/images/vaine/vaine-cleanser-foam-portrait.jpg"
          beforeAlt="VAINE serum application visual"
          afterAlt="VAINE cleanser and skincare ritual visual"
        />
      </div>
    </div>
  );
}
