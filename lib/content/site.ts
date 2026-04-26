import type { BusinessHours, GalleryPlaceholder, TestimonialPlaceholder } from "@/lib/types";

export const siteConfig = {
  appName: "Vaine Management System",
  businessName: "VAINE AESTHETICS & SPA",
  alternateBusinessName: "Vaine Aesthetics & Spa",
  headline: "Where Beauty Meets Confidence",
  subheadline:
    "Premium aesthetic, wellness, and spa treatments designed to help you look and feel your best.",
  email: "vaineaesthetics63@gmail.com",
  phoneDisplay: "0910 688 1601",
  phoneHref: "tel:+639106881601",
  instagramHandle: "@vaineph",
  instagramHref: "https://www.instagram.com/vaineph/",
  location: "Aline Hotel, Ground Floor, San Jose District, Pagadian City",
  mapHref:
    "https://www.google.com/maps/search/?api=1&query=Aline+Hotel,+Ground+Floor,+San+Jose+District,+Pagadian+City",
  bookingLabel: "Book an Appointment",
  managementLabel: "Vaine Management System",
  paymentMethods: ["Cash", "Credit Card", "Debit Card", "GCash", "Maya", "Bank Transfer"],
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
} as const;

export const marketingNavigation = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/promos", label: "Promos" },
  { href: "/consultation", label: "Consultation" },
  { href: "/booking", label: "Booking" },
  { href: "/contact", label: "Contact" }
] as const;

export const adminNavigation = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/appointments", label: "Appointments" },
  { href: "/admin/clients", label: "Clients" },
  { href: "/admin/leads", label: "Leads" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/staff", label: "Staff" },
  { href: "/admin/treatment-records", label: "Treatment Records" },
  { href: "/admin/pos", label: "POS" },
  { href: "/admin/inventory", label: "Inventory" },
  { href: "/admin/reports", label: "Reports" },
  { href: "/admin/settings", label: "Settings" }
] as const;

export const whyChooseVaine = [
  "A softly luxurious clinic setting designed to feel calm, private, and reassuring from arrival to aftercare.",
  "A broad treatment menu that balances aesthetic care, wellness support, spa rituals, and doctor-led procedures.",
  "A guided digital booking journey that makes choosing a service, package, staff member, and schedule feel effortless.",
  "A production-ready management workflow behind the scenes for follow-up, treatment records, POS, and inventory."
];

export const featuredPromoHighlights = [
  {
    title: "Doctor-Led Procedures",
    description: "Consultation-first treatments for injectables, skin renewal, and contour support in a polished care journey.",
    cta: "/services/doctors-procedure"
  },
  {
    title: "Signature Wellness Drips",
    description: "Glow, hydration, and recovery-focused drip packages designed for repeat visits and wellness upkeep.",
    cta: "/services/drip-services"
  },
  {
    title: "Facial Rituals",
    description: "Glow-focused facial treatments curated for regular maintenance, brightening support, and event-ready prep.",
    cta: "/services/facial-services"
  }
] as const;

export const homepageFeaturedCategorySlugs = [
  "facial-services",
  "soprano-diode",
  "skin-rejuvenation",
  "drip-services",
  "doctors-procedure",
  "hair-services"
] as const;

export const homepageTreatmentCategorySlugs = [
  "facial-services",
  "skin-rejuvenation",
  "drip-services",
  "massage-and-wellness",
  "hair-services",
  "brows"
] as const;

export const businessHours: BusinessHours[] = [
  { day: "Monday", hours: "8:00 AM - 7:00 PM" },
  { day: "Tuesday", hours: "8:00 AM - 7:00 PM" },
  { day: "Wednesday", hours: "8:00 AM - 7:00 PM" },
  { day: "Thursday", hours: "8:00 AM - 7:00 PM" },
  { day: "Friday", hours: "8:00 AM - 7:00 PM" },
  { day: "Saturday", hours: "8:00 AM - 7:00 PM" },
  { day: "Sunday", hours: "8:00 AM - 7:00 PM" }
];

export const testimonials: TestimonialPlaceholder[] = [
  {
    id: "t1",
    name: "Clinic Guest",
    treatment: "Skin Ritual",
    quote: "The space feels polished and calming, and the team made the whole visit feel easy from consultation to treatment."
  },
  {
    id: "t2",
    name: "Returning Client",
    treatment: "Beauty Maintenance",
    quote: "Everything feels thoughtfully prepared. Booking is straightforward, the service menu is clear, and the clinic experience feels premium."
  },
  {
    id: "t3",
    name: "Wellness Client",
    treatment: "IV Drip Visit",
    quote: "I loved how organized the follow-up felt. It gave me confidence that the clinic is managing care properly, not just taking bookings."
  }
];

export const galleryPlaceholders: GalleryPlaceholder[] = [
  {
    id: "g1",
    title: "Natural Glow Progress",
    subtitle: "Before and after placeholder",
    category: "Skin Rejuvenation",
    imageUrl: "/images/vaine/vaine-before-after-natural-glow.jpg"
  },
  {
    id: "g2",
    title: "Hydrating Facial Finish",
    subtitle: "Facial ritual placeholder",
    category: "Facial Services",
    imageUrl: "/images/vaine/vaine-facial-treatment-editorial.jpg"
  },
  {
    id: "g3",
    title: "Wellness Drip Lounge",
    subtitle: "Clinic environment placeholder",
    category: "Drip Services",
    imageUrl: "/images/vaine/vaine-iv-drip-lounge.jpg"
  },
  {
    id: "g4",
    title: "Reception and Arrival",
    subtitle: "Clinic atmosphere placeholder",
    category: "Clinic Interior",
    imageUrl: "/images/vaine/vaine-clinic-reception-02.jpg"
  },
  {
    id: "g5",
    title: "Hair Styling Sessions",
    subtitle: "Hair treatment placeholder",
    category: "Hair Services",
    imageUrl: "/images/vaine/vaine-hair-salon-01.jpg"
  }
];

export const bookingHighlights = [
  "Choose by category, exact treatment, package, preferred staff member, and appointment slot.",
  "Capture treatment goals, payment preference, and consent in one clean mobile-first flow.",
  "Keep front-desk scheduling organized with production-ready client, lead, and appointment handling."
];

export const contactHighlights = [
  "Phone, email, Instagram, and clinic location stay visible across the site so clients can always reach the team quickly.",
  "Inquiries can be captured directly into the management workflow for follow-up and booking assistance.",
  "Current payment methods supported: Cash, Credit Card, Debit Card, GCash, Maya, and Bank Transfer."
];

export const consultationHighlights = [
  "Ideal for first-time clients who need help choosing the right treatment or package.",
  "A polished intake pathway that lets the clinic understand your goals, concerns, and preferences before treatment.",
  "Works beautifully for doctor-led procedures, skin plans, advanced treatments, and multi-service visits."
];

export const promoPageHighlights = [
  "Current offers are presented with elegant, conversion-friendly cards for social traffic and ad landing flows.",
  "Each promo can route directly into booking or a guided consultation for more complex treatments.",
  "The same premium tone carries through from promo discovery to inquiry capture and confirmation."
];
