import { LeadCaptureForm } from "@/components/lead-capture-form";

export function BookingForm() {
  return (
    <LeadCaptureForm
      formKind="booking"
      title="Booking Request Form"
      description="Structured for GoHighLevel forms, webhooks, and follow-up automations with source and service tagging."
      pageOrigin="booking-form"
      sourceLabel="Booking Page"
      submitLabel="Confirm Appointment"
      includeService
      includePromo
      includeDate
      includeTime
      stageOverride="Consultation Booked"
    />
  );
}
