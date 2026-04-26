import { type PipelineStage, promos, services, siteConfig } from "@/data/site";

export type FormKind = "general" | "booking" | "promo" | "contact";

export const ghlPlaceholders = {
  bookingUrl: siteConfig.ghl.bookingUrl,
  webhookUrl: siteConfig.ghl.webhookUrl,
  formEmbed: siteConfig.ghl.formEmbed,
  chatWidget: siteConfig.ghl.chatWidget,
  chatWidgetScript: siteConfig.ghl.chatWidgetScript
};

export function isPlaceholder(value: string) {
  return !value || (value.includes("{{") && value.includes("}}"));
}

export function getDefaultPipelineStage(kind: FormKind): PipelineStage {
  switch (kind) {
    case "booking":
      return "Consultation Booked";
    case "promo":
      return "New Lead";
    case "contact":
    case "general":
    default:
      return "New Inquiry";
  }
}

export function getDefaultSourceTag(pageOrigin: string) {
  if (pageOrigin.toLowerCase().includes("booking")) return "Source: Booking Page";
  if (pageOrigin.toLowerCase().includes("promo")) return "Source: Promo Page";
  if (pageOrigin.toLowerCase().includes("home")) return "Source: Homepage CTA";
  if (pageOrigin.toLowerCase().includes("messenger") || pageOrigin.toLowerCase().includes("chat")) {
    return "Source: Messenger CTA";
  }

  return "Source: Website";
}

export function getServiceTag(serviceName?: string) {
  if (!serviceName) return "";
  return services.find((service) => service.name === serviceName || service.slug === serviceName)?.ghlTag ?? "";
}

export function getPromoTag(promoName?: string) {
  if (!promoName) return "";
  return promos.find((promo) => promo.name === promoName || promo.slug === promoName)?.ghlTag ?? "";
}

export function getUtmParams(searchParams: URLSearchParams) {
  return {
    source: searchParams.get("utm_source") ?? "website",
    medium: searchParams.get("utm_medium") ?? "organic",
    campaign: searchParams.get("utm_campaign") ?? "vaine-site"
  };
}
