import { LeadCaptureForm } from "@/components/lead-capture-form";

export function GeneralInquiryForm({
  pageOrigin = "general-inquiry-section",
  sourceLabel = "Website"
}: {
  pageOrigin?: string;
  sourceLabel?: string;
}) {
  return (
    <LeadCaptureForm
      formKind="general"
      title="Ask a general question"
      description="Use this for early-stage service questions, treatment guidance, and Messenger-style inquiry alternatives before booking."
      pageOrigin={pageOrigin}
      sourceLabel={sourceLabel}
      submitLabel="Send General Inquiry"
      includeService
      includePromo
      includeDate={false}
      includeTime={false}
      stageOverride="New Inquiry"
    />
  );
}
