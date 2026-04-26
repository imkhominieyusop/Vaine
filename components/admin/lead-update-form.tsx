"use client";

import { useTransition } from "react";
import { toast } from "sonner";

import { updateLeadAction } from "@/lib/actions/admin";
import type { LeadStatus } from "@/lib/types";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select } from "../ui/select";

const statuses: LeadStatus[] = ["New Lead", "Contacted", "Booked", "No Response", "Follow-up", "Won", "Lost"];

export function LeadUpdateForm({
  leadId,
  defaultStatus,
  defaultNotes,
  defaultFollowUpDate
}: {
  leadId: string;
  defaultStatus: LeadStatus;
  defaultNotes?: string | null;
  defaultFollowUpDate?: string | null;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <form
      className="grid gap-2"
      action={(formData) => {
        startTransition(async () => {
          const response = await updateLeadAction({
            leadId,
            status: formData.get("status"),
            notes: formData.get("notes"),
            followUpDate: formData.get("followUpDate")
          });

          if (!response.success) {
            toast.error(response.error);
            return;
          }

          toast.success("Lead updated.");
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
      <Input name="followUpDate" type="date" defaultValue={defaultFollowUpDate ?? ""} />
      <Input name="notes" defaultValue={defaultNotes ?? ""} placeholder="Lead notes" />
      <Button type="submit" size="sm" disabled={isPending}>
        {isPending ? "Saving..." : "Save"}
      </Button>
    </form>
  );
}
