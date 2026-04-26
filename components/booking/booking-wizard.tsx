"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, CheckCircle2, Clock3, CreditCard, Sparkles, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { submitBookingAction } from "@/lib/actions/public";
import { paymentMethods } from "@/lib/types";
import type { ServiceCategorySeed, ServiceSeed, StaffMember } from "@/lib/types";
import { bookingSchema, type BookingFormValues } from "@/lib/validations";
import { cn } from "@/lib/utils";
import { getServiceDisplayPrice } from "@/lib/content/service-menu";

import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Checkbox } from "../ui/checkbox";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select } from "../ui/select";
import { Textarea } from "../ui/textarea";

const steps = [
  "Category",
  "Service",
  "Package",
  "Staff",
  "Date",
  "Time",
  "Details",
  "Confirmation"
] as const;

function createTimeSlots() {
  const values: string[] = [];
  for (let hour = 9; hour < 19; hour += 1) {
    values.push(`${hour.toString().padStart(2, "0")}:00`);
    values.push(`${hour.toString().padStart(2, "0")}:30`);
  }
  return values;
}

function getFieldError(error?: string) {
  return error ? <p className="mt-2 text-xs text-rose-600">{error}</p> : null;
}

export function BookingWizard({
  categories,
  services,
  staff,
  initialValues
}: {
  categories: ServiceCategorySeed[];
  services: ServiceSeed[];
  staff: StaffMember[];
  initialValues?: {
    categorySlug?: string;
    serviceSlug?: string;
    packageType?: string | null;
  };
}) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [isPending, startTransition] = useTransition();
  const today = new Date().toISOString().split("T")[0] ?? "";
  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      categorySlug: initialValues?.categorySlug ?? categories[0]?.slug ?? "",
      serviceSlug: initialValues?.serviceSlug ?? "",
      packageType: initialValues?.packageType ?? null,
      staffId: null,
      appointmentDate: "",
      appointmentTime: "",
      fullName: "",
      phone: "",
      email: "",
      birthday: "",
      notes: "",
      paymentMethod: "GCash",
      consentAccepted: false
    }
  });

  const categorySlug = form.watch("categorySlug");
  const serviceSlug = form.watch("serviceSlug");
  const selectedService = services.find((item) => item.slug === serviceSlug) ?? null;
  const servicesInCategory = services.filter((item) => item.categorySlug === categorySlug);
  const packageOptions = selectedService?.packages ?? [];
  const timeSlots = createTimeSlots();

  useEffect(() => {
    const firstService = servicesInCategory[0];
    const currentServiceExists = servicesInCategory.some((item) => item.slug === form.getValues("serviceSlug"));

    if (!currentServiceExists) {
      form.setValue("serviceSlug", firstService?.slug ?? "");
      form.setValue("packageType", firstService?.packages?.[0]?.packageType ?? null);
    }
  }, [categorySlug, form, servicesInCategory]);

  useEffect(() => {
    if (!selectedService) {
      form.setValue("packageType", null);
      return;
    }

    const currentPackage = form.getValues("packageType");
    const hasPackage = selectedService.packages?.some((item) => item.packageType === currentPackage);
    if (!hasPackage) {
      form.setValue("packageType", selectedService.packages?.[0]?.packageType ?? null);
    }
  }, [form, selectedService]);

  async function handleNext() {
    const stepFields: Array<Array<keyof BookingFormValues>> = [
      ["categorySlug"],
      ["serviceSlug"],
      [],
      [],
      ["appointmentDate"],
      ["appointmentTime"],
      ["fullName", "phone", "email", "paymentMethod", "consentAccepted"],
      []
    ];

    const fields = stepFields[currentStep];
    const isValid = fields.length ? await form.trigger(fields) : true;

    if (!isValid) return;
    setCurrentStep((value) => Math.min(value + 1, steps.length - 1));
  }

  function handleBack() {
    setCurrentStep((value) => Math.max(value - 1, 0));
  }

  async function handleSubmit(values: BookingFormValues) {
    startTransition(async () => {
      const response = await submitBookingAction(values);

      if (!response.success) {
        toast.error(response.error);
        return;
      }

      toast.success(response.demo ? "Demo booking captured." : "Appointment request sent.");
      const params = new URLSearchParams({
        reference: response.reference ?? "",
        service: response.serviceName ?? "",
        date: values.appointmentDate,
        time: values.appointmentTime,
        staff: values.staffId ?? "No preference",
        payment: values.paymentMethod,
        demo: response.demo ? "1" : "0"
      });
      if (response.packageType) {
        params.set("package", response.packageType);
      }
      router.push(`/booking/confirmation?${params.toString()}`);
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.72fr_0.28fr]">
      <Card className="overflow-hidden p-0">
        <div className="border-b border-[color:rgba(188,164,146,0.18)] bg-[linear-gradient(135deg,_rgba(255,251,248,0.95),_rgba(244,232,223,0.88))] p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="section-eyebrow">Step {currentStep + 1} of {steps.length}</p>
              <h2 className="mt-3 font-heading text-[1.95rem] leading-tight text-foreground">{steps[currentStep]}</h2>
            </div>
            <Badge>Premium guided booking</Badge>
          </div>
          <div className="mt-6 grid gap-2 md:grid-cols-4">
            {steps.map((step, index) => (
              <div
                key={step}
                className={cn(
                  "rounded-2xl px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em]",
                  index === currentStep
                    ? "bg-primary text-primary-foreground"
                    : index < currentStep
                      ? "bg-[rgba(132,95,72,0.12)] text-primary"
                      : "bg-white/70 text-muted-foreground"
                )}
              >
                {step}
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="grid gap-6 p-6 md:p-8"
        >
          {currentStep === 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {categories.map((category) => (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() => form.setValue("categorySlug", category.slug)}
                  className={cn(
                    "rounded-[26px] border p-5 text-left transition",
                    categorySlug === category.slug
                      ? "border-primary/35 bg-[rgba(255,248,242,0.95)] shadow-soft"
                      : "border-[color:rgba(188,164,146,0.18)] bg-white/70 hover:bg-white"
                  )}
                >
                  <p className="font-heading text-2xl text-foreground">{category.name}</p>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{category.shortDescription}</p>
                </button>
              ))}
              {getFieldError(form.formState.errors.categorySlug?.message)}
            </div>
          ) : null}

          {currentStep === 1 ? (
            <div className="grid gap-4">
              {servicesInCategory.map((service) => (
                <button
                  key={service.slug}
                  type="button"
                  onClick={() => form.setValue("serviceSlug", service.slug)}
                  className={cn(
                    "rounded-[26px] border p-5 text-left transition",
                    serviceSlug === service.slug
                      ? "border-primary/35 bg-[rgba(255,248,242,0.95)] shadow-soft"
                      : "border-[color:rgba(188,164,146,0.18)] bg-white/75 hover:bg-white"
                  )}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="max-w-2xl">
                      <p className="font-heading text-2xl text-foreground">{service.name}</p>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">{service.description}</p>
                    </div>
                    <div className="rounded-2xl bg-white/80 px-4 py-3 text-right">
                      <p className="text-sm font-semibold text-primary">{getServiceDisplayPrice(service)}</p>
                      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                        {service.durationMinutes} min
                      </p>
                    </div>
                  </div>
                </button>
              ))}
              {getFieldError(form.formState.errors.serviceSlug?.message)}
            </div>
          ) : null}

          {currentStep === 2 ? (
            <div className="grid gap-4">
              {packageOptions.length ? (
                packageOptions.map((item) => (
                  <button
                    key={item.packageType}
                    type="button"
                    onClick={() => form.setValue("packageType", item.packageType)}
                    className={cn(
                      "rounded-[26px] border p-5 text-left transition",
                      form.watch("packageType") === item.packageType
                        ? "border-primary/35 bg-[rgba(255,248,242,0.95)] shadow-soft"
                        : "border-[color:rgba(188,164,146,0.18)] bg-white/75 hover:bg-white"
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="font-heading text-2xl text-foreground">{item.packageType}</p>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {item.sessionsPaid ?? 0} paid + {item.sessionsBonus ?? 0} free sessions
                        </p>
                      </div>
                      <p className="text-lg font-semibold text-primary">
                        ₱{item.packagePrice?.toLocaleString() ?? 0}
                      </p>
                    </div>
                  </button>
                ))
              ) : (
                <Card className="border-dashed">
                  <p className="font-semibold text-foreground">Single session only</p>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    This service does not currently have a package option, so we’ll continue with a standard
                    appointment.
                  </p>
                </Card>
              )}
            </div>
          ) : null}

          {currentStep === 3 ? (
            <div className="grid gap-4 md:grid-cols-2">
              <button
                type="button"
                onClick={() => form.setValue("staffId", null)}
                className={cn(
                  "rounded-[26px] border p-5 text-left transition",
                  !form.watch("staffId")
                    ? "border-primary/35 bg-[rgba(255,248,242,0.95)] shadow-soft"
                    : "border-[color:rgba(188,164,146,0.18)] bg-white/75 hover:bg-white"
                )}
              >
                <p className="font-heading text-2xl text-foreground">No preference</p>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  Let the clinic assign the best available team member for your chosen service.
                </p>
              </button>
              {staff.map((member) => (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => form.setValue("staffId", member.id)}
                  className={cn(
                    "rounded-[26px] border p-5 text-left transition",
                    form.watch("staffId") === member.id
                      ? "border-primary/35 bg-[rgba(255,248,242,0.95)] shadow-soft"
                      : "border-[color:rgba(188,164,146,0.18)] bg-white/75 hover:bg-white"
                  )}
                >
                  <p className="font-heading text-2xl text-foreground">{member.fullName}</p>
                  <p className="mt-2 text-sm font-medium text-primary">{member.title}</p>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{member.bio}</p>
                </button>
              ))}
            </div>
          ) : null}

          {currentStep === 4 ? (
            <div className="grid gap-3">
              <Label htmlFor="appointmentDate">Preferred date</Label>
              <Input id="appointmentDate" type="date" min={today} {...form.register("appointmentDate")} />
              {getFieldError(form.formState.errors.appointmentDate?.message)}
            </div>
          ) : null}

          {currentStep === 5 ? (
            <div className="grid gap-4 md:grid-cols-3">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => form.setValue("appointmentTime", slot)}
                  className={cn(
                    "rounded-2xl border px-4 py-4 text-sm font-semibold transition",
                    form.watch("appointmentTime") === slot
                      ? "border-primary/35 bg-[rgba(255,248,242,0.95)] text-primary shadow-soft"
                      : "border-[color:rgba(188,164,146,0.18)] bg-white/75 text-foreground hover:bg-white"
                  )}
                >
                  {slot}
                </button>
              ))}
              {getFieldError(form.formState.errors.appointmentTime?.message)}
            </div>
          ) : null}

          {currentStep === 6 ? (
            <div className="grid gap-5 md:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="fullName">Full name</Label>
                <Input id="fullName" {...form.register("fullName")} />
                {getFieldError(form.formState.errors.fullName?.message)}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" {...form.register("phone")} />
                {getFieldError(form.formState.errors.phone?.message)}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" {...form.register("email")} />
                {getFieldError(form.formState.errors.email?.message)}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="birthday">Birthday (optional)</Label>
                <Input id="birthday" type="date" {...form.register("birthday")} />
              </div>
              <div className="grid gap-2 md:col-span-2">
                <Label htmlFor="paymentMethod">Preferred payment method</Label>
                <Select id="paymentMethod" {...form.register("paymentMethod")}>
                  {paymentMethods.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="grid gap-2 md:col-span-2">
                <Label htmlFor="notes">Notes / concern</Label>
                <Textarea
                  id="notes"
                  placeholder="Tell us about your concern, treatment goal, or anything the team should know."
                  {...form.register("notes")}
                />
              </div>
              <div className="md:col-span-2">
                <label className="flex gap-3 rounded-2xl border border-[color:rgba(188,164,146,0.18)] bg-white/70 p-4">
                  <Checkbox {...form.register("consentAccepted")} />
                  <span className="text-sm leading-7 text-muted-foreground">
                    I consent to VAINE AESTHETICS & SPA collecting my details for booking, follow-up, and treatment
                    coordination.
                  </span>
                </label>
                {getFieldError(form.formState.errors.consentAccepted?.message)}
              </div>
            </div>
          ) : null}

          {currentStep === 7 ? (
            <div className="grid gap-4">
              <Card className="grid gap-4 bg-[rgba(255,250,246,0.95)]">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="section-eyebrow">Booking summary</p>
                    <h3 className="mt-2 font-heading text-[1.9rem] leading-tight text-foreground">
                      {selectedService?.name ?? "Service"}
                    </h3>
                  </div>
                  <CheckCircle2 className="h-10 w-10 text-primary" />
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="rounded-2xl bg-white/80 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Category</p>
                    <p className="mt-2 text-sm font-semibold text-foreground">
                      {categories.find((item) => item.slug === categorySlug)?.name}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/80 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Package</p>
                    <p className="mt-2 text-sm font-semibold text-foreground">
                      {form.watch("packageType") ?? "Single session"}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/80 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Date</p>
                    <p className="mt-2 text-sm font-semibold text-foreground">{form.watch("appointmentDate")}</p>
                  </div>
                  <div className="rounded-2xl bg-white/80 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Time</p>
                    <p className="mt-2 text-sm font-semibold text-foreground">{form.watch("appointmentTime")}</p>
                  </div>
                  <div className="rounded-2xl bg-white/80 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Client</p>
                    <p className="mt-2 text-sm font-semibold text-foreground">{form.watch("fullName")}</p>
                  </div>
                  <div className="rounded-2xl bg-white/80 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Payment</p>
                    <p className="mt-2 text-sm font-semibold text-foreground">{form.watch("paymentMethod")}</p>
                  </div>
                </div>
              </Card>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[color:rgba(188,164,146,0.18)] pt-4">
            <Button type="button" variant="secondary" onClick={handleBack} disabled={currentStep === 0 || isPending}>
              Back
            </Button>
            {currentStep < steps.length - 1 ? (
              <Button type="button" onClick={handleNext}>
                Continue
              </Button>
            ) : (
              <Button type="submit" disabled={isPending}>
                {isPending ? "Submitting..." : "Confirm booking"}
              </Button>
            )}
          </div>
        </form>
      </Card>

      <div className="grid gap-4">
        <Card className="bg-[linear-gradient(180deg,_rgba(255,253,250,0.95),_rgba(244,232,223,0.85))]">
          <p className="section-eyebrow">What to expect</p>
          <div className="mt-5 grid gap-4">
            <div className="flex gap-3">
              <Sparkles className="mt-1 h-5 w-5 text-primary" />
              <p className="text-sm leading-7 text-muted-foreground">Choose from the full 2026 Vaine menu by category.</p>
            </div>
            <div className="flex gap-3">
              <UserRound className="mt-1 h-5 w-5 text-primary" />
              <p className="text-sm leading-7 text-muted-foreground">Select a preferred staff member or let the clinic assign one.</p>
            </div>
            <div className="flex gap-3">
              <CalendarDays className="mt-1 h-5 w-5 text-primary" />
              <p className="text-sm leading-7 text-muted-foreground">Appointments are reviewed and followed up by the admin team.</p>
            </div>
            <div className="flex gap-3">
              <Clock3 className="mt-1 h-5 w-5 text-primary" />
              <p className="text-sm leading-7 text-muted-foreground">Package and promo structures are preserved for treatment planning.</p>
            </div>
            <div className="flex gap-3">
              <CreditCard className="mt-1 h-5 w-5 text-primary" />
              <p className="text-sm leading-7 text-muted-foreground">Preferred payment method is captured upfront for smoother confirmation.</p>
            </div>
          </div>
        </Card>

        {selectedService ? (
          <Card>
            <p className="section-eyebrow">Selected service</p>
            <h3 className="mt-3 font-heading text-3xl text-foreground">{selectedService.name}</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{selectedService.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Badge>{getServiceDisplayPrice(selectedService)}</Badge>
              <Badge>{selectedService.durationMinutes} min</Badge>
              {selectedService.requiresConsultation ? <Badge>Consult first</Badge> : null}
            </div>
          </Card>
        ) : null}
      </div>
    </div>
  );
}
