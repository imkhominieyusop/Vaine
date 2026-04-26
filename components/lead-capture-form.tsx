"use client";

import { Suspense, useMemo, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

import { allServiceOptions, promos, siteConfig, type PipelineStage } from "@/data/site";
import { getDefaultPipelineStage, getDefaultSourceTag, getPromoTag, getServiceTag, getUtmParams, isPlaceholder, type FormKind } from "@/lib/ghl";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type LeadCaptureFormProps = {
  formKind: FormKind;
  title: string;
  description: string;
  pageOrigin: string;
  sourceLabel: string;
  submitLabel: string;
  serviceName?: string;
  promoName?: string;
  includeService?: boolean;
  includePromo?: boolean;
  includeDate?: boolean;
  includeTime?: boolean;
  showEmailOptional?: boolean;
  stageOverride?: PipelineStage;
};

type Status = "idle" | "loading" | "success" | "error";

export function LeadCaptureForm({
  ...props
}: LeadCaptureFormProps) {
  return (
    <Suspense
      fallback={
        <Card className="border-[#ead8cf] bg-white/90 p-7 sm:p-8">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-primary/80">Lead Capture</p>
            <p className="text-sm leading-7 text-muted-foreground">Preparing inquiry form...</p>
          </div>
        </Card>
      }
    >
      <LeadCaptureFormInner {...props} />
    </Suspense>
  );
}

function LeadCaptureFormInner({
  formKind,
  title,
  description,
  pageOrigin,
  sourceLabel,
  submitLabel,
  serviceName,
  promoName,
  includeService = true,
  includePromo = false,
  includeDate = false,
  includeTime = false,
  showEmailOptional = true,
  stageOverride
}: LeadCaptureFormProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const initialService = searchParams.get("service_interest") || serviceName || "";
  const initialPromo = searchParams.get("promo_interest") || promoName || "";

  const hiddenValues = useMemo(() => {
    const utms = getUtmParams(new URLSearchParams(searchParams.toString()));
    return {
      source: searchParams.get("source") || sourceLabel,
      medium: utms.medium,
      campaign: searchParams.get("campaign") || utms.campaign,
      service_interest: initialService,
      promo_interest: initialPromo,
      page_origin: searchParams.get("page_origin") || pageOrigin,
      landing_page: pathname,
      pipeline_stage: stageOverride || getDefaultPipelineStage(formKind),
      source_tag: getDefaultSourceTag(pageOrigin)
    };
  }, [formKind, initialPromo, initialService, pageOrigin, pathname, searchParams, sourceLabel, stageOverride]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const fullName = `${formData.get("fullName") ?? ""}`.trim();
    const mobile = `${formData.get("mobile") ?? ""}`.trim();
    const selectedService = `${formData.get("selectedService") ?? initialService}`.trim();
    const selectedPromo = `${formData.get("selectedPromo") ?? initialPromo}`.trim();

    if (!fullName || !mobile) {
      setStatus("error");
      setErrorMessage("Please complete the required name and mobile number fields.");
      return;
    }

    try {
      const payload = {
        formKind,
        fullName,
        mobile,
        email: formData.get("email") || "",
        selectedService,
        selectedPromo,
        preferredDate: formData.get("preferredDate") || "",
        preferredTime: formData.get("preferredTime") || "",
        message: formData.get("message") || "",
        source: hiddenValues.source,
        medium: hiddenValues.medium,
        campaign: hiddenValues.campaign,
        service_interest: selectedService,
        promo_interest: selectedPromo,
        page_origin: hiddenValues.page_origin,
        landing_page: hiddenValues.landing_page,
        pipeline_stage: hiddenValues.pipeline_stage,
        source_tag: hiddenValues.source_tag,
        service_tag: getServiceTag(selectedService),
        promo_tag: getPromoTag(selectedPromo)
      };

      if (!isPlaceholder(siteConfig.ghl.webhookUrl)) {
        await fetch(siteConfig.ghl.webhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        });
      } else {
        const subject =
          formKind === "booking"
            ? `Booking Request - ${fullName}`
            : formKind === "promo"
              ? `Promo Inquiry - ${selectedPromo || fullName}`
              : `Website Inquiry - ${fullName}`;

        const lines = [
          `Name: ${fullName}`,
          `Mobile: ${mobile}`,
          `Email: ${payload.email || "Not provided"}`,
          `Service: ${selectedService || "Not specified"}`,
          `Promo: ${selectedPromo || "Not specified"}`,
          `Preferred Date: ${payload.preferredDate || "Not specified"}`,
          `Preferred Time: ${payload.preferredTime || "Not specified"}`,
          `Message: ${payload.message || "None"}`,
          `Source: ${payload.source}`,
          `Campaign: ${payload.campaign}`,
          `Page Origin: ${payload.page_origin}`,
          `Pipeline Stage: ${payload.pipeline_stage}`
        ];

        window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
          lines.join("\n")
        )}`;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong while preparing your inquiry. Please try again or use chat.");
    }
  }

  return (
    <Card className="border-[#ead8cf] bg-white/90 p-7 sm:p-8">
      <div className="mb-6 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-primary/80">Lead Capture</p>
        <h3 className="font-heading text-3xl text-foreground">{title}</h3>
        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid gap-5 md:grid-cols-2">
          <label className="space-y-2 text-sm font-medium text-foreground">
            Full Name
            <input
              type="text"
              name="fullName"
              required
              placeholder="Your full name"
              className="h-12 w-full rounded-2xl border border-[#dfd2cb] bg-[#fcfaf9] px-4 text-sm outline-none transition focus:border-primary"
            />
          </label>
          <label className="space-y-2 text-sm font-medium text-foreground">
            Mobile Number
            <input
              type="tel"
              name="mobile"
              required
              placeholder="0910 000 0000"
              className="h-12 w-full rounded-2xl border border-[#dfd2cb] bg-[#fcfaf9] px-4 text-sm outline-none transition focus:border-primary"
            />
          </label>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <label className="space-y-2 text-sm font-medium text-foreground">
            Email {showEmailOptional ? <span className="text-muted-foreground">(optional)</span> : null}
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              className="h-12 w-full rounded-2xl border border-[#dfd2cb] bg-[#fcfaf9] px-4 text-sm outline-none transition focus:border-primary"
            />
          </label>

          {includeService ? (
            <label className="space-y-2 text-sm font-medium text-foreground">
              Selected Service
              <select
                name="selectedService"
                defaultValue={initialService}
                className="h-12 w-full rounded-2xl border border-[#dfd2cb] bg-[#fcfaf9] px-4 text-sm outline-none transition focus:border-primary"
              >
                <option value="">Choose a service</option>
                {allServiceOptions.map((serviceName) => (
                  <option key={serviceName} value={serviceName}>
                    {serviceName}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <div />
          )}
        </div>

        {includePromo ? (
          <label className="space-y-2 text-sm font-medium text-foreground">
            Selected Promo
            <select
              name="selectedPromo"
              defaultValue={initialPromo}
              className="h-12 w-full rounded-2xl border border-[#dfd2cb] bg-[#fcfaf9] px-4 text-sm outline-none transition focus:border-primary"
            >
              <option value="">Choose a promo</option>
              {promos.map((promo) => (
                <option key={promo.id} value={promo.name}>
                  {promo.name}
                </option>
              ))}
            </select>
          </label>
        ) : null}

        {includeDate || includeTime ? (
          <div className="grid gap-5 md:grid-cols-2">
            {includeDate ? (
              <label className="space-y-2 text-sm font-medium text-foreground">
                Preferred Date
                <input
                  type="date"
                  name="preferredDate"
                  className="h-12 w-full rounded-2xl border border-[#dfd2cb] bg-[#fcfaf9] px-4 text-sm outline-none transition focus:border-primary"
                />
              </label>
            ) : (
              <div />
            )}

            {includeTime ? (
              <label className="space-y-2 text-sm font-medium text-foreground">
                Preferred Time
                <select
                  name="preferredTime"
                  className="h-12 w-full rounded-2xl border border-[#dfd2cb] bg-[#fcfaf9] px-4 text-sm outline-none transition focus:border-primary"
                  defaultValue=""
                >
                  <option value="">Select a time</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:30 AM">11:30 AM</option>
                  <option value="1:00 PM">1:00 PM</option>
                  <option value="2:30 PM">2:30 PM</option>
                  <option value="4:00 PM">4:00 PM</option>
                  <option value="5:30 PM">5:30 PM</option>
                </select>
              </label>
            ) : null}
          </div>
        ) : null}

        <label className="space-y-2 text-sm font-medium text-foreground">
          Notes / Message
          <textarea
            name="message"
            rows={4}
            placeholder="Share your preferred service, concern, promo interest, or appointment request."
            className="w-full rounded-2xl border border-[#dfd2cb] bg-[#fcfaf9] px-4 py-3 text-sm outline-none transition focus:border-primary"
          />
        </label>

        <input type="hidden" name="source" value={hiddenValues.source} />
        <input type="hidden" name="medium" value={hiddenValues.medium} />
        <input type="hidden" name="campaign" value={hiddenValues.campaign} />
        <input type="hidden" name="service_interest" value={hiddenValues.service_interest} />
        <input type="hidden" name="page_origin" value={hiddenValues.page_origin} />
        <input type="hidden" name="landing_page" value={hiddenValues.landing_page} />
        <input type="hidden" name="pipeline_stage" value={hiddenValues.pipeline_stage} />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-6 text-muted-foreground">
            Hidden source, campaign, and page metadata are included for GHL tagging, workflows, and pipeline routing.
          </p>
          <Button type="submit" size="lg" disabled={status === "loading"}>
            {status === "loading" ? "Sending..." : submitLabel}
          </Button>
        </div>

        {status === "success" ? (
          <div className="rounded-3xl bg-[#f5efea] p-5 text-sm leading-7 text-[#6e544a]">
            Your message details are ready to send to the clinic for follow-up and confirmation.
          </div>
        ) : null}

        {status === "error" ? (
          <div className="rounded-3xl bg-[#fbefed] p-5 text-sm leading-7 text-[#8a4d38]">{errorMessage}</div>
        ) : null}
      </form>
    </Card>
  );
}
