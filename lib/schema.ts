import { siteConfig } from "@/data/site";

export function getLocalBusinessSchema() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: siteConfig.name,
    description: siteConfig.description,
    telephone: siteConfig.phoneDisplay,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Aline Hotel, Ground Floor, San Jose District",
      addressLocality: "Pagadian City",
      addressCountry: "PH"
    },
    areaServed: "Pagadian City",
    priceRange: "₱₱",
    url: baseUrl,
    sameAs: [siteConfig.instagramHref],
    knowsAbout: [
      "aesthetic clinic Pagadian",
      "facial Pagadian",
      "laser treatment Pagadian",
      "beauty clinic Pagadian"
    ]
  };
}
