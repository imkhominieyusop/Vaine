"use server";

import { revalidatePath } from "next/cache";

import { createLeadInquiry, createBooking } from "@/lib/server/clinic-data";
import { bookingSchema, leadSchema } from "@/lib/validations";

export async function submitBookingAction(input: unknown) {
  const result = bookingSchema.safeParse(input);

  if (!result.success) {
    return {
      success: false,
      error: result.error.issues[0]?.message ?? "Please review the booking form."
    };
  }

  const booking = await createBooking(result.data);

  revalidatePath("/admin");
  revalidatePath("/admin/appointments");
  revalidatePath("/admin/clients");
  revalidatePath("/admin/leads");

  return {
    success: true,
    demo: booking.demo,
    reference: booking.reference,
    appointmentId: booking.appointmentId,
    serviceName: booking.serviceName,
    packageType: booking.packageType
  };
}

export async function submitLeadAction(input: unknown) {
  const result = leadSchema.safeParse(input);

  if (!result.success) {
    return {
      success: false,
      error: result.error.issues[0]?.message ?? "Please review the inquiry form."
    };
  }

  const lead = await createLeadInquiry({
    ...result.data,
    email: result.data.email || null
  });

  revalidatePath("/admin/leads");

  return {
    success: true,
    demo: lead.demo,
    leadId: lead.leadId
  };
}
