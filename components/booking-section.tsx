import { GhlBookingEmbed } from "@/components/ghl-booking-embed";
import { LeadCaptureForm } from "@/components/lead-capture-form";

export function BookingSection({
  pageOrigin = "booking-page",
  sourceLabel = "Booking Page"
}: {
  pageOrigin?: string;
  sourceLabel?: string;
}) {
  return (
    <div className="grid gap-8">
      <GhlBookingEmbed />
      <LeadCaptureForm
        formKind="booking"
        title="Prefer a booking request form?"
        description="Use this booking request form if you want the team to review your service, date, and preferred time before confirmation."
        pageOrigin={pageOrigin}
        sourceLabel={sourceLabel}
        submitLabel="Confirm Appointment"
        includeService
        includePromo
        includeDate
        includeTime
        stageOverride="Consultation Booked"
      />
    </div>
  );
}
