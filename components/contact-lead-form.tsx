import { LeadCaptureForm } from "@/components/lead-capture-form";

export function ContactLeadForm({
  pageOrigin = "contact-page",
  sourceLabel = "Contact Page"
}: {
  pageOrigin?: string;
  sourceLabel?: string;
}) {
  return (
    <LeadCaptureForm
      formKind="contact"
      title="Send a contact inquiry"
      description="Built for GHL native forms, webhook-based lead capture, or Make.com/Zapier handoff later."
      pageOrigin={pageOrigin}
      sourceLabel={sourceLabel}
      submitLabel="Send Inquiry"
      includeService
      includePromo={false}
      includeDate={false}
      includeTime={false}
    />
  );
}
