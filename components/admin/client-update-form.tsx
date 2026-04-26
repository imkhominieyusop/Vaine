"use client";

import { useTransition } from "react";
import { toast } from "sonner";

import { updateClientAction } from "@/lib/actions/admin";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";

export function ClientUpdateForm({
  clientId,
  defaultNotes,
  defaultTags,
  defaultNextAppointment
}: {
  clientId: string;
  defaultNotes?: string | null;
  defaultTags?: string[];
  defaultNextAppointment?: string | null;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <form
      className="grid gap-3"
      action={(formData) => {
        startTransition(async () => {
          const response = await updateClientAction({
            clientId,
            notes: formData.get("notes"),
            tags: formData.get("tags"),
            nextAppointment: formData.get("nextAppointment")
          });

          if (!response.success) {
            toast.error(response.error);
            return;
          }

          toast.success("Client updated.");
        });
      }}
    >
      <Textarea name="notes" defaultValue={defaultNotes ?? ""} placeholder="Internal notes" />
      <Input name="tags" defaultValue={defaultTags?.join(", ") ?? ""} placeholder="VIP, Facial, Repeat Client" />
      <Input name="nextAppointment" type="date" defaultValue={defaultNextAppointment ?? ""} />
      <Button type="submit" size="sm" disabled={isPending}>
        {isPending ? "Saving..." : "Save client"}
      </Button>
    </form>
  );
}
