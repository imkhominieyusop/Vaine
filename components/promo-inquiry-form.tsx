import { LeadCaptureForm } from "@/components/lead-capture-form";

export function PromoInquiryForm({
  promoName,
  pageOrigin = "promo-page",
  sourceLabel = "Promo Page"
}: {
  promoName?: string;
  pageOrigin?: string;
  sourceLabel?: string;
}) {
  return (
    <LeadCaptureForm
      formKind="promo"
      title="Ask about promo availability"
      description="This form is structured for GHL new-lead capture, promo tagging, and follow-up automation routing."
      pageOrigin={pageOrigin}
      sourceLabel={sourceLabel}
      promoName={promoName}
      submitLabel="Submit Promo Inquiry"
      includeService
      includePromo
      includeDate={false}
      includeTime={false}
      stageOverride="New Lead"
    />
  );
}
