"use client";

import { useTransition } from "react";
import { toast } from "sonner";

import { updateAppointmentAction } from "@/lib/actions/admin";
import type { BookingStatus } from "@/lib/types";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select } from "../ui/select";

const statuses: BookingStatus[] = ["New", "Confirmed", "Rescheduled", "Completed", "Cancelled", "No-show"];

export function AppointmentUpdateForm({
  appointmentId,
  defaultStatus,
  defaultNotes,
  defaultDate,
  defaultTime
}: {
  appointmentId: string;
  defaultStatus: BookingStatus;
  defaultNotes?: string | null;
  defaultDate?: string;
  defaultTime?: string;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <form
      className="grid gap-2"
      action={(formData) => {
        startTransition(async () => {
          const response = await updateAppointmentAction({
            appointmentId,
            status: formData.get("status"),
            notes: formData.get("notes"),
            appointmentDate: formData.get("appointmentDate"),
            appointmentTime: formData.get("appointmentTime")
          });

          if (!response.success) {
            toast.error(response.error);
            return;
          }

          toast.success("Appointment updated.");
        });
      }}
    >
      <Select name="status" defaultValue={defaultStatus}>
        {statuses.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </Select>
      <div className="grid gap-2 sm:grid-cols-2">
        <Input name="appointmentDate" type="date" defaultValue={defaultDate} />
        <Input name="appointmentTime" type="time" defaultValue={defaultTime} />
      </div>
      <Input name="notes" defaultValue={defaultNotes ?? ""} placeholder="Admin notes" />
      <Button type="submit" size="sm" disabled={isPending}>
        {isPending ? "Saving..." : "Save"}
      </Button>
    </form>
  );
}
