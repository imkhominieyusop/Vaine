"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { saveTreatmentRecordAction } from "@/lib/actions/admin";
import type { DemoTreatmentRecord, ServiceSeed, StaffMember } from "@/lib/types";
import type { ClientRecord } from "@/lib/server/clinic-data";
import { treatmentRecordSchema } from "@/lib/validations";

import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select } from "../ui/select";
import { Textarea } from "../ui/textarea";

export function TreatmentRecordForm({
  clients,
  services,
  staff,
  initialRecord
}: {
  clients: ClientRecord[];
  services: ServiceSeed[];
  staff: StaffMember[];
  initialRecord?: DemoTreatmentRecord;
}) {
  const [isPending, startTransition] = useTransition();
  const form = useForm({
    resolver: zodResolver(treatmentRecordSchema),
    defaultValues: {
      id: initialRecord?.id ?? "",
      clientId: initialRecord?.clientId ?? clients[0]?.id ?? "",
      serviceId: services.find((item) => item.name === initialRecord?.serviceName)?.slug ?? services[0]?.slug ?? "",
      staffId: initialRecord?.staffId ?? staff[0]?.id ?? "",
      treatmentDate: initialRecord?.treatmentDate ?? "2026-04-24",
      beforeNotes: initialRecord?.beforeNotes ?? "",
      afterNotes: initialRecord?.afterNotes ?? "",
      productsUsed: initialRecord?.productsUsed.join(", ") ?? "",
      recommendations: initialRecord?.recommendations ?? "",
      followUpDate: initialRecord?.followUpDate ?? ""
    }
  });

  return (
    <Card>
      <p className="section-eyebrow">{initialRecord ? "Edit record" : "New treatment record"}</p>
      <h3 className="mt-3 font-heading text-4xl text-foreground">
        {initialRecord ? initialRecord.clientName : "Document a treatment"}
      </h3>
      <form
        onSubmit={form.handleSubmit((values) => {
          startTransition(async () => {
            const response = await saveTreatmentRecordAction(values);

            if (!response.success) {
              toast.error(response.error);
              return;
            }

            toast.success("Treatment record saved.");
          });
        })}
        className="mt-6 grid gap-4 md:grid-cols-2"
      >
        <div className="grid gap-2">
          <Label>Client</Label>
          <Select {...form.register("clientId")}>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.fullName}
              </option>
            ))}
          </Select>
        </div>
        <div className="grid gap-2">
          <Label>Service</Label>
          <Select {...form.register("serviceId")}>
            {services.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.name}
              </option>
            ))}
          </Select>
        </div>
        <div className="grid gap-2">
          <Label>Staff</Label>
          <Select {...form.register("staffId")}>
            {staff.map((member) => (
              <option key={member.id} value={member.id}>
                {member.fullName}
              </option>
            ))}
          </Select>
        </div>
        <div className="grid gap-2">
          <Label>Treatment date</Label>
          <Input type="date" {...form.register("treatmentDate")} />
        </div>
        <div className="grid gap-2 md:col-span-2">
          <Label>Before notes</Label>
          <Textarea {...form.register("beforeNotes")} />
        </div>
        <div className="grid gap-2 md:col-span-2">
          <Label>After notes</Label>
          <Textarea {...form.register("afterNotes")} />
        </div>
        <div className="grid gap-2 md:col-span-2">
          <Label>Products used</Label>
          <Input {...form.register("productsUsed")} placeholder="Gentle cleanser, cooling gel, hydrating serum" />
        </div>
        <div className="grid gap-2 md:col-span-2">
          <Label>Recommendations</Label>
          <Textarea {...form.register("recommendations")} />
        </div>
        <div className="grid gap-2">
          <Label>Follow-up date</Label>
          <Input type="date" {...form.register("followUpDate")} />
        </div>
        <div className="grid gap-2">
          <Label>Image placeholders</Label>
          <Input placeholder="Before/after upload integration placeholder" disabled />
        </div>
        <Button type="submit" disabled={isPending} className="md:col-span-2">
          {isPending ? "Saving..." : "Save treatment record"}
        </Button>
      </form>
    </Card>
  );
}
