"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { submitLeadAction } from "@/lib/actions/public";
import { leadSchema, type LeadFormValues } from "@/lib/validations";

import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

export function ClinicLeadForm({
  title,
  source,
  defaultService
}: {
  title: string;
  source: string;
  defaultService?: string;
}) {
  const [isPending, startTransition] = useTransition();
  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      serviceInterest: defaultService ?? "",
      notes: "",
      source
    }
  });

  async function onSubmit(values: LeadFormValues) {
    startTransition(async () => {
      const response = await submitLeadAction(values);

      if (!response.success) {
        toast.error(response.error);
        return;
      }

      toast.success(response.demo ? "Demo inquiry captured." : "Inquiry sent to the clinic team.");
      form.reset({
        fullName: "",
        phone: "",
        email: "",
        serviceInterest: defaultService ?? "",
        notes: "",
        source
      });
    });
  }

  const errors = form.formState.errors;

  return (
    <Card>
      <p className="section-eyebrow">Lead form</p>
      <h3 className="mt-3 font-heading text-[1.95rem] leading-tight text-foreground">{title}</h3>
      <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="lead-full-name">Full name</Label>
          <Input id="lead-full-name" {...form.register("fullName")} />
          {errors.fullName?.message ? <p className="text-xs text-rose-600">{errors.fullName.message}</p> : null}
        </div>
        <div className="grid gap-2 md:grid-cols-2 md:gap-4">
          <div className="grid gap-2">
            <Label htmlFor="lead-phone">Phone</Label>
            <Input id="lead-phone" {...form.register("phone")} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="lead-email">Email</Label>
            <Input id="lead-email" type="email" {...form.register("email")} />
            {errors.email?.message ? <p className="text-xs text-rose-600">{errors.email.message}</p> : null}
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="lead-service">Service interest</Label>
          <Input id="lead-service" {...form.register("serviceInterest")} />
          {errors.serviceInterest?.message ? (
            <p className="text-xs text-rose-600">{errors.serviceInterest.message}</p>
          ) : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="lead-notes">Notes / concern</Label>
          <Textarea id="lead-notes" {...form.register("notes")} />
        </div>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Sending..." : "Send inquiry"}
        </Button>
      </form>
    </Card>
  );
}
