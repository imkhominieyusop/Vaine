export const pipelineStages = [
  "New Lead",
  "New Inquiry",
  "Consultation Booked",
  "Appointment Confirmed",
  "Arrived / Checked In",
  "Procedure Done",
  "Follow-Up Needed",
  "Repeat Client",
  "No Show / Cancelled"
] as const;

export type PipelineStage = (typeof pipelineStages)[number];

export type ServiceCategory =
  | "Facials"
  | "SPMU"
  | "Laser"
  | "Skin Rejuvenation"
  | "Body & Slimming"
  | "Wellness"
  | "Spa & Beauty";

export type Service = {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategory;
  price: string;
  priceValue: number | null;
  promoPrice?: string | null;
  shortDescription: string;
  longDescription: string;
  benefits: string[];
  duration: string;
  downtime: string;
  featured?: boolean;
  bookingEnabled: boolean;
  ghlTag: string;
  ghlPipelineStage: PipelineStage;
};

export type Promo = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: string;
  originalPrice: string;
  promoPrice: string;
  promoPriceValue: number | null;
  shortDescription: string;
  highlight: string;
  featured?: boolean;
  bookingEnabled: boolean;
  ghlTag: string;
  ghlPipelineStage: PipelineStage;
};

export type GalleryItem = {
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
};

export type MenuRow = {
  name: string;
  price?: string;
  packagePrice?: string;
  regularPrice?: string;
  promoPrice?: string;
  femalePrice?: string;
  malePrice?: string;
  description?: string;
};

export type MenuSection = {
  title: string;
  subtitle?: string;
  columns: string[];
  rows: MenuRow[];
};

export const siteConfig = {
  name: "VAINE AESTHETICS & SPA",
  shortName: "VAINE",
  description:
    "A premium clinic and spa in Pagadian City offering facials, laser treatments, skin rejuvenation, slimming services, wellness drips, and beauty essentials in a calm, elegant setting.",
  phoneDisplay: "0910 688 1601",
  phoneHref: "tel:+639106881601",
  messengerHref: "https://www.facebook.com/Vaineaestheticsandbeautylounge/",
  smsHref:
    "sms:+639106881601?body=Hi%20VAINE%20Aesthetics%20%26%20Spa,%20I%E2%80%99d%20like%20to%20ask%20about%20your%20services%20and%20book%20an%20appointment.",
  bookingHref: "/booking",
  address: "Aline Hotel, Ground Floor, San Jose District, Pagadian City",
  fullAddress: "Aline Hotel, Ground Floor, San Jose District, Pagadian City",
  email: "vaineaesthetics63@gmail.com",
  emailNote: "Email: vaineaesthetics63@gmail.com",
  instagram: "@vaineph",
  instagramHref: "https://www.instagram.com/vaineph/",
  payments: "Cash, Credit Card, Debit Card, GCash, Maya, Bank Transfer",
  mapLabel: "Open the map for directions to Aline Hotel, Ground Floor, San Jose District, Pagadian City.",
  mapHref:
    "https://www.google.com/maps/search/?api=1&query=Aline+Hotel,+Ground+Floor,+San+Jose+District,+Pagadian+City",
  announcement: "✨ Limited Promos Available — Book Your Glow Today",
  ghl: {
    bookingUrl: "",
    webhookUrl: "",
    formEmbed: "",
    chatWidget: "https://www.facebook.com/Vaineaestheticsandbeautylounge/",
    chatWidgetScript: ""
  }
};

export const brandImages = {
  profile: "/images/vaine/vaine-team-photo.jpg",
  hero: "/images/vaine/vaine-clinic-reception-01.jpg",
  contour: "/images/vaine/vaine-treatment-room-01.jpg",
  facial: "/images/vaine/vaine-facial-treatment-editorial.jpg",
  hair: "/images/vaine/vaine-hair-salon-01.jpg",
  nails: "/images/vaine/vaine-serum-dropper.jpg",
  balayageBeforeAfter: "/images/vaine/vaine-before-after-natural-glow.jpg",
  team: "/images/vaine/vaine-team-photo.jpg",
  founder: "/images/vaine/vaine-doctor-kath.jpg"
};

export const sourceTags = [
  "Source: Website",
  "Source: Booking Page",
  "Source: Promo Page",
  "Source: Homepage CTA",
  "Source: Messenger CTA"
] as const;

export const serviceInterestTags = [
  "Interest: Facial",
  "Interest: Laser",
  "Interest: Slimming",
  "Interest: Botox",
  "Interest: Fillers",
  "Interest: IV Drip",
  "Interest: Brows",
  "Interest: Lashes",
  "Interest: Hair",
  "Interest: Spa"
] as const;

export const promoInterestTags = [
  "Promo: PRP",
  "Promo: Rejuran",
  "Promo: Lip Fillers",
  "Promo: Full Face Botox"
] as const;

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/promos", label: "Promos" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/booking", label: "Booking" }
];

export const services: Service[] = [
  {
    id: "glowing-facial",
    slug: "glowing-facial",
    name: "Glowing Facial",
    category: "Facials",
    price: "₱500",
    priceValue: 500,
    promoPrice: null,
    shortDescription: "An entry-level skin refresh for a brighter, cleaner look.",
    longDescription:
      "A gentle facial designed for clients who want a quick skin reset, smoother texture, and a fresh finish before events or regular maintenance.",
    benefits: ["Surface cleansing", "Brighter-looking skin", "Comfortable downtime"],
    duration: "45 minutes",
    downtime: "Minimal",
    bookingEnabled: true,
    ghlTag: "Interest: Facial",
    ghlPipelineStage: "Consultation Booked"
  },
  {
    id: "korean-facial",
    slug: "korean-facial",
    name: "Korean Facial",
    category: "Facials",
    price: "₱1,500",
    priceValue: 1500,
    promoPrice: null,
    shortDescription: "Hydration-focused facial for a dewy, polished glow.",
    longDescription:
      "A moisture-rich facial experience that focuses on hydration, skin prep, and a refined glass-skin finish ideal for clients wanting a polished complexion.",
    benefits: ["Hydrated feel", "Refined appearance", "Soft, radiant finish"],
    duration: "60 minutes",
    downtime: "Minimal",
    featured: true,
    bookingEnabled: true,
    ghlTag: "Interest: Facial",
    ghlPipelineStage: "Consultation Booked"
  },
  {
    id: "vaine-luxe-gold",
    slug: "vaine-luxe-gold",
    name: "Vaine Luxe Gold",
    category: "Facials",
    price: "₱1,500",
    priceValue: 1500,
    promoPrice: null,
    shortDescription: "Signature glow treatment with a soft-luxury feel.",
    longDescription:
      "A signature facial experience crafted for clients who want a more indulgent appointment with skin-focused relaxation and visible freshness after treatment.",
    benefits: ["Radiance boost", "Relaxing clinic-spa feel", "Event-ready finish"],
    duration: "60 minutes",
    downtime: "Minimal",
    bookingEnabled: true,
    ghlTag: "Interest: Facial",
    ghlPipelineStage: "Consultation Booked"
  },
  {
    id: "anti-aging-facial",
    slug: "anti-aging-facial",
    name: "Anti-Aging Facial",
    category: "Facials",
    price: "₱1,500",
    priceValue: 1500,
    promoPrice: null,
    shortDescription: "A targeted facial for smoother, refreshed-looking skin.",
    longDescription:
      "Designed to support skin that feels dull or tired, this treatment helps clients maintain a fresher look through cleansing, hydration, and skin-conditioning steps.",
    benefits: ["Smooth feel", "Refreshed appearance", "Comfortable maintenance care"],
    duration: "60 minutes",
    downtime: "Minimal",
    bookingEnabled: true,
    ghlTag: "Interest: Facial",
    ghlPipelineStage: "Consultation Booked"
  },
  {
    id: "oxydome-facial",
    slug: "oxydome-facial",
    name: "OxyDome Facial",
    category: "Facials",
    price: "₱3,000",
    priceValue: 3000,
    promoPrice: null,
    shortDescription: "Premium oxygen-focused treatment for hydration and calm.",
    longDescription:
      "An elevated facial designed to support skin comfort, hydration, and a rested appearance through a high-end facial ritual with a luxe finish.",
    benefits: ["Deep hydration feel", "Calm-looking complexion", "Premium treatment experience"],
    duration: "75 minutes",
    downtime: "Minimal",
    bookingEnabled: true,
    ghlTag: "Interest: Facial",
    ghlPipelineStage: "Consultation Booked"
  },
  {
    id: "microshading-ombre-brows",
    slug: "microshading-ombre-brows",
    name: "Microshading Ombre Brows",
    category: "SPMU",
    price: "₱3,500",
    priceValue: 3500,
    promoPrice: null,
    shortDescription: "Soft, polished brow definition with a powdered finish.",
    longDescription:
      "A semi-permanent brow enhancement that creates a fuller, more structured look while keeping the result soft and feminine.",
    benefits: ["Defined brows", "Low-maintenance beauty routine", "Soft ombre finish"],
    duration: "120 minutes",
    downtime: "Mild sensitivity possible",
    bookingEnabled: true,
    ghlTag: "Interest: Brows",
    ghlPipelineStage: "Consultation Booked"
  },
  {
    id: "winked-eyeliner",
    slug: "winked-eyeliner",
    name: "Winked Eyeliner",
    category: "SPMU",
    price: "₱3,500",
    priceValue: 3500,
    promoPrice: null,
    shortDescription: "Subtle definition for eyes that look polished every day.",
    longDescription:
      "A semi-permanent eyeliner service that adds soft definition and helps streamline daily makeup routines.",
    benefits: ["Defined lash line", "Everyday convenience", "Refined finish"],
    duration: "120 minutes",
    downtime: "Mild sensitivity possible",
    bookingEnabled: true,
    ghlTag: "Interest: Lashes",
    ghlPipelineStage: "Consultation Booked"
  },
  {
    id: "lip-blush",
    slug: "lip-blush",
    name: "Lip Blush",
    category: "SPMU",
    price: "₱3,500",
    priceValue: 3500,
    promoPrice: null,
    shortDescription: "Soft tint enhancement for a naturally refreshed lip tone.",
    longDescription:
      "A semi-permanent lip service to create a more even-looking tone and a polished finish while maintaining a natural appearance.",
    benefits: ["Balanced lip tone", "Natural-looking tint", "Fresh everyday finish"],
    duration: "120 minutes",
    downtime: "Mild sensitivity possible",
    bookingEnabled: true,
    ghlTag: "Interest: Fillers",
    ghlPipelineStage: "Consultation Booked"
  },
  {
    id: "pico-bright-laser",
    slug: "pico-bright-laser",
    name: "Pico Bright Laser",
    category: "Laser",
    price: "₱2,500",
    priceValue: 2500,
    promoPrice: null,
    shortDescription: "Laser treatment designed for brighter, clearer-looking skin.",
    longDescription:
      "A precision laser service for clients seeking a more refined complexion, clearer-looking tone, and support for overall skin clarity. Results may vary.",
    benefits: ["Brighter look", "Tone refinement", "Modern clinic treatment"],
    duration: "45 minutes",
    downtime: "Depends on skin response",
    featured: true,
    bookingEnabled: true,
    ghlTag: "Interest: Laser",
    ghlPipelineStage: "Consultation Booked"
  },
  {
    id: "carbon-laser-peel",
    slug: "carbon-laser-peel",
    name: "Carbon Laser Peel",
    category: "Laser",
    price: "₱1,500",
    priceValue: 1500,
    promoPrice: null,
    shortDescription: "A popular skin-polishing laser treatment for smoother texture.",
    longDescription:
      "A laser-assisted skin refresh often chosen by clients who want a cleaner-looking complexion and a more polished post-treatment glow.",
    benefits: ["Smoother-looking texture", "Fresh finish", "Minimal treatment time"],
    duration: "45 minutes",
    downtime: "Minimal to mild",
    bookingEnabled: true,
    ghlTag: "Interest: Laser",
    ghlPipelineStage: "Consultation Booked"
  },
  {
    id: "microneedling",
    slug: "microneedling",
    name: "Microneedling",
    category: "Skin Rejuvenation",
    price: "₱2,500",
    priceValue: 2500,
    promoPrice: null,
    shortDescription: "A rejuvenation treatment for texture and overall skin renewal.",
    longDescription:
      "Microneedling supports skin renewal and is often selected by clients who want to improve the look of texture over time in a structured treatment plan.",
    benefits: ["Texture-focused care", "Renewal support", "Professional guidance"],
    duration: "60 minutes",
    downtime: "Short recovery period",
    bookingEnabled: true,
    ghlTag: "Interest: Facial",
    ghlPipelineStage: "Consultation Booked"
  },
  {
    id: "rf-microneedling-prp",
    slug: "rf-microneedling-prp",
    name: "RF Microneedling PRP",
    category: "Skin Rejuvenation",
    price: "₱4,000",
    priceValue: 4000,
    promoPrice: null,
    shortDescription: "An advanced rejuvenation option with a more intensive approach.",
    longDescription:
      "A combination treatment designed for clients who want a more premium rejuvenation session targeting texture, firmness support, and overall refinement. Results may vary.",
    benefits: ["Advanced skin support", "Refinement-focused plan", "Premium treatment path"],
    duration: "75 minutes",
    downtime: "Short recovery period",
    featured: true,
    bookingEnabled: true,
    ghlTag: "Interest: Facial",
    ghlPipelineStage: "Consultation Booked"
  },
  {
    id: "rf-cavitation",
    slug: "rf-cavitation",
    name: "RF & Cavitation",
    category: "Body & Slimming",
    price: "₱1,500+",
    priceValue: 1500,
    promoPrice: null,
    shortDescription: "Body contour support in a non-surgical clinic setting.",
    longDescription:
      "A body-focused service for clients looking to pair contouring support with a premium spa experience and a personalized treatment plan.",
    benefits: ["Body contour support", "Non-surgical option", "Comfortable session flow"],
    duration: "60 minutes",
    downtime: "Minimal",
    featured: true,
    bookingEnabled: true,
    ghlTag: "Interest: Slimming",
    ghlPipelineStage: "Consultation Booked"
  },
  {
    id: "exilift",
    slug: "exilift",
    name: "Exilift",
    category: "Body & Slimming",
    price: "₱2,500+",
    priceValue: 2500,
    promoPrice: null,
    shortDescription: "Firming-focused treatment for clients seeking a lifted appearance.",
    longDescription:
      "A treatment designed to support a more sculpted, refined look through a customized plan based on treatment goals and areas of concern.",
    benefits: ["Firming support", "Customized plan", "Premium non-surgical care"],
    duration: "60 minutes",
    downtime: "Minimal",
    bookingEnabled: true,
    ghlTag: "Interest: Slimming",
    ghlPipelineStage: "Consultation Booked"
  },
  {
    id: "hifu",
    slug: "hifu",
    name: "HIFU",
    category: "Body & Slimming",
    price: "₱4,000+",
    priceValue: 4000,
    promoPrice: null,
    shortDescription: "High-intensity focused ultrasound for sculpting support.",
    longDescription:
      "A premium treatment option for clients exploring non-surgical support for a firmer, more defined look under professional assessment.",
    benefits: ["Sculpting support", "High-end device treatment", "Personalized assessment"],
    duration: "60 to 90 minutes",
    downtime: "Minimal to mild",
    bookingEnabled: true,
    ghlTag: "Interest: Slimming",
    ghlPipelineStage: "Consultation Booked"
  },
  {
    id: "iv-drip-services",
    slug: "iv-drip-services",
    name: "IV Drip Services",
    category: "Wellness",
    price: "₱599–₱1,900",
    priceValue: 599,
    promoPrice: null,
    shortDescription: "Wellness support with a range of drip options.",
    longDescription:
      "IV drip services are offered for clients seeking wellness-focused support in a monitored aesthetic and spa environment.",
    benefits: ["Wellness-focused options", "Range of price points", "Relaxing clinic setting"],
    duration: "45 to 60 minutes",
    downtime: "Minimal",
    bookingEnabled: true,
    ghlTag: "Interest: IV Drip",
    ghlPipelineStage: "Consultation Booked"
  },
  {
    id: "lash-lift",
    slug: "lash-lift",
    name: "Lash Lift",
    category: "Spa & Beauty",
    price: "₱350",
    priceValue: 350,
    promoPrice: null,
    shortDescription: "Soft lift and curl for a polished everyday lash look.",
    longDescription:
      "A quick beauty essential that helps lashes appear more lifted and defined without heavy makeup.",
    benefits: ["Lifted lash look", "Fast appointment", "Natural everyday beauty"],
    duration: "45 minutes",
    downtime: "Minimal",
    bookingEnabled: true,
    ghlTag: "Interest: Lashes",
    ghlPipelineStage: "Consultation Booked"
  },
  {
    id: "brow-lamination",
    slug: "brow-lamination",
    name: "Brow Lamination",
    category: "Spa & Beauty",
    price: "₱550",
    priceValue: 550,
    promoPrice: null,
    shortDescription: "Structured, groomed brows with a soft polished finish.",
    longDescription:
      "A brow styling treatment for clients who want shape, symmetry, and a fuller brushed-up appearance.",
    benefits: ["Groomed shape", "More polished brows", "Low-effort daily styling"],
    duration: "45 minutes",
    downtime: "Minimal",
    bookingEnabled: true,
    ghlTag: "Interest: Brows",
    ghlPipelineStage: "Consultation Booked"
  },
  {
    id: "waxing",
    slug: "waxing",
    name: "Waxing",
    category: "Spa & Beauty",
    price: "₱200+",
    priceValue: 200,
    promoPrice: null,
    shortDescription: "Essential grooming service delivered in a clean, comfortable setting.",
    longDescription:
      "An essential maintenance service designed for smoothness and convenience, performed with attention to comfort and hygiene.",
    benefits: ["Smooth finish", "Quick appointment", "Clean treatment environment"],
    duration: "30 to 60 minutes",
    downtime: "Minimal",
    bookingEnabled: true,
    ghlTag: "Interest: Spa",
    ghlPipelineStage: "Consultation Booked"
  },
  {
    id: "ultrformer-hifu",
    slug: "ultrformer-hifu",
    name: "Ultrformer HIFU",
    category: "Body & Slimming",
    price: "Consultation-based",
    priceValue: null,
    promoPrice: null,
    shortDescription: "Advanced HIFU option highlighted as a premium clinic service.",
    longDescription:
      "Ultrformer HIFU is positioned as one of the clinic's premium sculpting-focused technologies for clients seeking a more elevated treatment path.",
    benefits: ["Premium technology", "Tailored assessment", "High-end treatment journey"],
    duration: "60 to 90 minutes",
    downtime: "Minimal to mild",
    featured: true,
    bookingEnabled: true,
    ghlTag: "Interest: Slimming",
    ghlPipelineStage: "Consultation Booked"
  }
];

export const serviceCategories = [
  "Facials",
  "SPMU",
  "Laser",
  "Skin Rejuvenation",
  "Body & Slimming",
  "Wellness",
  "Spa & Beauty"
] as const;

export const promos: Promo[] = [
  {
    id: "prp",
    slug: "prp",
    name: "PRP",
    category: "Injectables",
    price: "₱10,000",
    originalPrice: "₱10,000",
    promoPrice: "₱5,000",
    promoPriceValue: 5000,
    shortDescription: "A value-forward rejuvenation offer built to encourage fast inquiries.",
    highlight: "Ideal for clients asking about high-value skin rejuvenation offers.",
    featured: true,
    bookingEnabled: true,
    ghlTag: "Promo: PRP",
    ghlPipelineStage: "New Lead"
  },
  {
    id: "lip-fillers",
    slug: "lip-fillers",
    name: "Lip Fillers",
    category: "Injectables",
    price: "₱15,000",
    originalPrice: "₱15,000",
    promoPrice: "₱10,000",
    promoPriceValue: 10000,
    shortDescription: "A premium enhancement offer designed to create urgency.",
    highlight: "A premium enhancement offer designed to create urgency.",
    featured: true,
    bookingEnabled: true,
    ghlTag: "Promo: Lip Fillers",
    ghlPipelineStage: "New Lead"
  },
  {
    id: "full-face-botox",
    slug: "botox",
    name: "Full Face Botox",
    category: "Injectables",
    price: "₱30,000",
    originalPrice: "₱30,000",
    promoPrice: "₱15,000",
    promoPriceValue: 15000,
    shortDescription: "A strong value anchor for premium promo traffic.",
    highlight: "One of the strongest value anchors for conversion-focused promo sections.",
    featured: true,
    bookingEnabled: true,
    ghlTag: "Promo: Full Face Botox",
    ghlPipelineStage: "New Lead"
  },
  {
    id: "hiko-threads",
    slug: "hiko-threads",
    name: "HIKO Threads",
    category: "Threads",
    price: "₱25,000",
    originalPrice: "₱25,000",
    promoPrice: "₱15,000",
    promoPriceValue: 15000,
    shortDescription: "Limited-slot advanced enhancement promo.",
    highlight: "Limited slots only for clients exploring advanced enhancement options.",
    bookingEnabled: true,
    ghlTag: "Interest: Fillers",
    ghlPipelineStage: "New Lead"
  },
  {
    id: "rejuran",
    slug: "rejuran",
    name: "Rejuran",
    category: "Injectables",
    price: "₱20,000",
    originalPrice: "₱20,000",
    promoPrice: "₱15,000",
    promoPriceValue: 15000,
    shortDescription: "High-end rejuvenation positioned as a signature promo driver.",
    highlight: "High-end rejuvenation positioned as a signature promo inquiry driver.",
    bookingEnabled: true,
    ghlTag: "Promo: Rejuran",
    ghlPipelineStage: "New Lead"
  }
];

export const testimonials = [
  {
    name: "Client from Pagadian",
    quote:
      "The clinic feels clean, calm, and premium the moment you walk in. The team explained everything clearly and made the whole experience comfortable."
  },
  {
    name: "Returning Facial Client",
    quote:
      "I booked for a facial and left feeling refreshed and well taken care of. It feels like a spa experience with the confidence of a proper aesthetic clinic."
  },
  {
    name: "Laser Inquiry Client",
    quote:
      "What I appreciated most was the personalized guidance. They helped me choose the right treatment path without pressure, and the service felt worth it."
  }
];

export const faqs = [
  {
    question: "How do I book an appointment?",
    answer:
      "You can use the booking page to access the GoHighLevel-ready booking section, request a schedule through the form, or send a message using the quick chat CTA."
  },
  {
    question: "Do you accept promo inquiries?",
    answer:
      "Yes. Promo inquiries are welcome, and availability may depend on current schedules and limited treatment slots."
  },
  {
    question: "How do I know which service is right for me?",
    answer:
      "If you are unsure, start with a message or booking note. The clinic can guide you toward the most suitable option based on your goals and current skin or body concerns."
  },
  {
    question: "Are results guaranteed?",
    answer:
      "No. Treatments are personalized and results may vary depending on your skin, treatment plan, and aftercare."
  },
  {
    question: "What should I expect after treatment?",
    answer:
      "Downtime depends on the service. Some treatments involve little to no downtime, while others may require short recovery. Details are shared during consultation."
  }
];

export const galleryItems: GalleryItem[] = [
  {
    title: "Facial Glow Sessions",
    description: "Bright, polished skin-prep moments captured in a calm clinic-spa setting.",
    imageUrl: brandImages.facial,
    imageAlt: "Client receiving a facial treatment in VAINE's soft-luxury aesthetic style"
  },
  {
    title: "Laser Treatment Suites",
    description: "Modern treatment spaces designed for comfort, privacy, and a premium client journey.",
    imageUrl: brandImages.contour,
    imageAlt: "Minimal treatment room suited to VAINE's clinic and spa branding"
  },
  {
    title: "Skincare Ritual Details",
    description: "Close-up skincare visuals that reinforce a polished, high-end treatment experience.",
    imageUrl: brandImages.nails,
    imageAlt: "Close-up serum and skincare styling with a clean premium finish"
  },
  {
    title: "Before & After Review Spaces",
    description: "Thoughtful consultation moments focused on goals, progress, and realistic outcomes.",
    imageUrl: brandImages.balayageBeforeAfter,
    imageAlt: "Natural before-and-after glow image suitable for treatment result storytelling"
  }
];

export const trustPoints = [
  "Trusted by clients in Pagadian City",
  "Hygiene-focused treatment environment",
  "Certified and personalized care",
  "Premium clinic and spa atmosphere"
];

export const bookingSteps = [
  { step: "01", title: "Choose Service", description: "Select the treatment or promo you are most interested in." },
  { step: "02", title: "Select Schedule", description: "Pick your preferred date and time based on available slots." },
  { step: "03", title: "Confirm Booking", description: "Submit your details and wait for appointment confirmation." }
];

export const menuSections: MenuSection[] = [
  {
    title: "Facial Services",
    columns: ["Service", "Price", "Package (4+1)"],
    rows: [
      { name: "Glowing Facial", price: "₱500", packagePrice: "—" },
      { name: "Korean Facial", price: "₱1,500", packagePrice: "₱6,000" },
      { name: "Vaine Luxe Gold", price: "₱1,500", packagePrice: "₱6,000" },
      { name: "Charcoal Facial", price: "₱1,500", packagePrice: "₱6,000" },
      { name: "Anti-Acne Facial", price: "₱1,500", packagePrice: "₱6,000" },
      { name: "Anti-Aging Facial", price: "₱1,500", packagePrice: "₱6,000" },
      { name: "Vaine’s Facial Peel", price: "₱1,100", packagePrice: "₱4,400" },
      { name: "Oxydome Facial", price: "₱3,000", packagePrice: "₱12,000" },
      { name: "Melasma Treatment", price: "₱2,500", packagePrice: "₱10,000" }
    ]
  },
  {
    title: "SPMU",
    columns: ["Service", "Price"],
    rows: [
      { name: "Microshading Ombre Brows", price: "₱3,500" },
      { name: "Winked Eyeliner", price: "₱3,500" },
      { name: "BB Glow Glass Skin Treatment", price: "₱3,000" },
      { name: "BB Blush", price: "₱3,000" },
      { name: "Lip Blush", price: "₱3,500" }
    ]
  },
  {
    title: "SPMU Packages",
    columns: ["Package", "Price"],
    rows: [
      { name: "BB Glow Glass Skin Treatment + BB Blush", price: "₱5,000" },
      { name: "Lip Blush + Microshading Ombre Brows + Winked Eyeliner", price: "₱6,000" },
      { name: "Microshading Ombre Brows + Winked Eyeliner", price: "₱9,000" }
    ]
  },
  {
    title: "Soprano Diode",
    columns: ["Area", "Price", "Package (4+1)"],
    rows: [
      { name: "Upper Lip", price: "₱1,500", packagePrice: "₱6,000" },
      { name: "Beard", price: "₱1,500", packagePrice: "₱6,000" },
      { name: "Underarm", price: "₱2,000", packagePrice: "₱8,000" },
      { name: "Bikini", price: "₱2,500", packagePrice: "₱10,000" },
      { name: "Brazilian", price: "₱3,000", packagePrice: "₱12,000" },
      { name: "Full Arms", price: "₱3,500", packagePrice: "₱14,000" },
      { name: "Half Legs", price: "₱3,500", packagePrice: "₱14,000" },
      { name: "Full Legs", price: "₱4,500", packagePrice: "₱18,000" }
    ]
  },
  {
    title: "Skin Rejuvenation",
    columns: ["Service", "Price", "Package (4+1)"],
    rows: [
      { name: "Microneedling", price: "₱2,500", packagePrice: "₱10,000" },
      { name: "RF Microneedling PRP", price: "₱4,000", packagePrice: "₱16,000" },
      { name: "Facial Treatment", price: "₱5,000", packagePrice: "₱20,000" }
    ]
  },
  {
    title: "Ultraformer HIFU",
    columns: ["Area", "Price"],
    rows: [
      { name: "Face", price: "₱4,000" },
      { name: "Arms", price: "₱8,000" },
      { name: "Tummy", price: "₱10,000" },
      { name: "Thighs", price: "₱10,000" }
    ]
  },
  {
    title: "Exilift",
    columns: ["Area", "Price", "Package (3+1)"],
    rows: [
      { name: "Face", price: "₱2,500", packagePrice: "₱10,000" },
      { name: "Arms", price: "₱3,000", packagePrice: "₱12,000" },
      { name: "Tummy", price: "₱3,000", packagePrice: "₱12,000" },
      { name: "Thighs", price: "₱3,000", packagePrice: "₱12,000" }
    ]
  },
  {
    title: "RF & Cavitation",
    columns: ["Area", "Price", "Package (3+1)"],
    rows: [
      { name: "Face", price: "₱1,500", packagePrice: "₱4,500" },
      { name: "Arms", price: "₱2,000", packagePrice: "₱6,000" },
      { name: "Tummy", price: "₱2,000", packagePrice: "₱6,000" },
      { name: "Thighs", price: "₱2,000", packagePrice: "₱6,000" }
    ]
  },
  {
    title: "Pico Bright Laser",
    columns: ["Area", "Price", "Package (4+1)"],
    rows: [
      { name: "Face", price: "₱2,500", packagePrice: "₱10,000" },
      { name: "Underarm", price: "₱2,500", packagePrice: "₱10,000" },
      { name: "Nape", price: "₱2,000", packagePrice: "₱8,000" },
      { name: "Elbow", price: "₱2,000", packagePrice: "₱8,000" },
      { name: "Knee", price: "₱2,500", packagePrice: "₱10,000" },
      { name: "Bikini Inner", price: "₱2,000", packagePrice: "₱8,000" },
      { name: "Thigh", price: "₱2,500", packagePrice: "₱10,000" },
      { name: "Butt", price: "₱3,000", packagePrice: "₱12,000" }
    ]
  },
  {
    title: "Other Services",
    columns: ["Service", "Price"],
    rows: [
      { name: "Warts Removal", price: "Starts at ₱1,500" },
      { name: "Syringoma Removal", price: "Starts at ₱1,500" },
      { name: "Skin Tags Removal", price: "Starts at ₱1,500" },
      { name: "Tattoo Removal", price: "Starts at ₱1,000" }
    ]
  },
  {
    title: "Carbon Laser Facial Peel",
    columns: ["Area", "Price", "Package (4+1)"],
    rows: [
      { name: "Face", price: "₱1,500", packagePrice: "₱6,000" },
      { name: "Underarm", price: "₱1,500", packagePrice: "₱6,000" },
      { name: "Nape", price: "₱1,500", packagePrice: "₱6,000" },
      { name: "Elbow", price: "₱1,300", packagePrice: "₱5,200" },
      { name: "Knee", price: "₱1,500", packagePrice: "₱6,000" },
      { name: "Bikini Inner", price: "₱1,800", packagePrice: "₱7,200" },
      { name: "Thigh", price: "₱2,000", packagePrice: "₱8,000" },
      { name: "Butt", price: "₱2,500", packagePrice: "₱10,000" }
    ]
  },
  {
    title: "Hand & Foot Care",
    columns: ["Service", "Price"],
    rows: [
      { name: "Manicure", price: "₱120" },
      { name: "Pedicure", price: "₱150" },
      { name: "Hand Spa", price: "₱300" },
      { name: "Foot Spa", price: "₱350" },
      { name: "Hand Paraffin", price: "₱300" },
      { name: "Foot Paraffin", price: "₱350" }
    ]
  },
  {
    title: "Japan Nail Extension",
    columns: ["Service", "Price"],
    rows: [
      { name: "Plain", price: "₱800" },
      { name: "Basic", price: "₱900" },
      { name: "Advance", price: "₱1,200" }
    ]
  },
  {
    title: "Japan Nail Extension Add-ons",
    columns: ["Add-on", "Price"],
    rows: [
      { name: "Foot Massage", price: "₱150" },
      { name: "Hand Massage", price: "₱150" },
      { name: "Orly Polish", price: "₱150" },
      { name: "Gel Polish", price: "₱500" },
      { name: "Gel Polish Removal", price: "₱120" },
      { name: "Nail Extension Removal", price: "₱250" }
    ]
  },
  {
    title: "Lash",
    columns: ["Service", "Price"],
    rows: [
      { name: "Lash Lift", price: "₱350" },
      { name: "Lash Lift w/ Tint", price: "₱500" }
    ]
  },
  {
    title: "Extensions",
    columns: ["Service", "Price"],
    rows: [
      { name: "Classic", price: "₱800" },
      { name: "Volume", price: "₱1,500" },
      { name: "Wispy", price: "₱1,200" }
    ]
  },
  {
    title: "Brows",
    columns: ["Service", "Price"],
    rows: [
      { name: "Brow Shaping", price: "₱100" },
      { name: "Brow Threading", price: "₱200" },
      { name: "Brow Tinting", price: "₱200" },
      { name: "Brow Lamination", price: "₱550" }
    ]
  },
  {
    title: "Waxing",
    columns: ["Service", "Female", "Male"],
    rows: [
      { name: "Upper Lip", femalePrice: "₱200", malePrice: "₱300" },
      { name: "Beard", femalePrice: "₱300", malePrice: "₱400" },
      { name: "Underarm", femalePrice: "₱300", malePrice: "₱500" },
      { name: "Half Arms", femalePrice: "₱400", malePrice: "₱500" },
      { name: "Half Legs", femalePrice: "₱500", malePrice: "₱600" },
      { name: "Full Legs", femalePrice: "₱700", malePrice: "₱800" },
      { name: "Bikini", femalePrice: "₱600", malePrice: "₱700" },
      { name: "Brazilian", femalePrice: "₱700", malePrice: "₱800" }
    ]
  },
  {
    title: "Waxing Add-ons",
    columns: ["Add-on", "Price"],
    rows: [
      { name: "Underarm Whitening", price: "₱200" },
      { name: "Brazilian Whitening", price: "₱200" }
    ]
  },
  {
    title: "Massage & Wellness",
    columns: ["Service", "Price"],
    rows: [
      { name: "Swedish Massage", price: "₱350" },
      { name: "Thai Massage", price: "₱500" },
      { name: "Hot Stone Massage", price: "₱600" },
      { name: "Ventosa", price: "₱600" },
      { name: "Foot Reflexology", price: "₱200" },
      { name: "Back Massage", price: "₱200" },
      { name: "Body Scrub", price: "₱700" },
      { name: "Body Bleaching", price: "₱1,000" },
      { name: "Back Facial", price: "₱1,000" },
      { name: "Vajacial", price: "₱1,000" },
      { name: "Ear Candling", price: "₱150" }
    ]
  },
  {
    title: "Massage & Wellness Add-ons",
    columns: ["Add-on", "Price"],
    rows: [
      { name: "Hot Pack", price: "₱200" },
      { name: "Facial Relaxing Mask", price: "₱200" }
    ]
  },
  {
    title: "Hair Services",
    columns: ["Service", "Price"],
    rows: [
      { name: "Haircut", price: "₱250" },
      { name: "Shampoo", price: "₱300" },
      { name: "Blowdry", price: "₱200" },
      { name: "Iron", price: "₱300" },
      { name: "Curl", price: "₱300" }
    ]
  },
  {
    title: "Regular Rebond",
    columns: ["Service", "Price"],
    rows: [
      { name: "Regular Rebond", price: "₱2,000" },
      { name: "w/ Color", price: "₱3,000" },
      { name: "w/ Brazilian", price: "₱3,500" },
      { name: "w/ Botox", price: "₱4,000" },
      { name: "w/ Color + Brazilian", price: "₱4,500" },
      { name: "w/ Color + Botox", price: "₱5,000" }
    ]
  },
  {
    title: "L’Oréal Xtenso Oleosape / Loreal Xtenso Rebond",
    columns: ["Service", "Price"],
    rows: [
      { name: "L’Oréal Xtenso Rebond", price: "₱4,000" },
      { name: "w/ Color", price: "₱5,000" },
      { name: "w/ Brazilian", price: "₱5,500" },
      { name: "w/ Botox", price: "₱6,000" },
      { name: "w/ Color + Brazilian", price: "₱6,500" },
      { name: "w/ Color + Botox", price: "₱7,000" }
    ]
  },
  {
    title: "Freelance Services",
    columns: ["Service", "Price"],
    rows: [{ name: "Hair and Makeup", price: "₱1,500" }]
  },
  {
    title: "Color and Foils",
    columns: ["Service", "Price"],
    rows: [
      { name: "Color", price: "₱1,000" },
      { name: "L’Oréal", price: "₱1,500" },
      { name: "Matrix", price: "₱2,000" },
      { name: "INOA", price: "₱2,500" },
      { name: "Balayage", price: "₱4,000–₱5,000" },
      { name: "Full Bleach Vivids", price: "₱5,000–₱7,000" },
      { name: "Foilayage", price: "₱3,500" },
      { name: "Peek-a-Boo", price: "₱4,000" },
      { name: "Traditional Highlights", price: "₱3,000" }
    ]
  },
  {
    title: "Hair Treatments",
    columns: ["Service", "Price"],
    rows: [
      { name: "Brazilian Blowout", price: "₱1,500" },
      { name: "Botox", price: "₱2,000" },
      { name: "Reborn", price: "₱1,000" },
      { name: "Hairspa", price: "₱1,000" },
      { name: "Japanese Scalp Treatment", price: "₱3,000" }
    ]
  },
  {
    title: "Protein Straight Bond",
    columns: ["Length", "Price"],
    rows: [
      { name: "Short", price: "₱3,000–₱4,000" },
      { name: "Medium", price: "₱4,500–₱5,500" },
      { name: "Long", price: "₱6,000–₱7,000" },
      { name: "Extra Long", price: "₱8,000 up" }
    ]
  },
  {
    title: "Perming",
    columns: ["Service", "Price"],
    rows: [
      { name: "Korean Airperm", price: "₱4,000" },
      { name: "Traditional Perm", price: "₱3,000" }
    ]
  },
  {
    title: "Drip Services",
    columns: ["Service", "Per Session", "Package (4+1)"],
    rows: [
      { name: "Hayami Drip", price: "₱1,500", packagePrice: "₱6,000" },
      { name: "Korean Beauty Drip", price: "₱1,000", packagePrice: "₱4,000" },
      { name: "Glutanex w/ Premium Snow White", price: "₱1,900", packagePrice: "₱7,600" },
      { name: "Cinderella Drip", price: "₱1,500", packagePrice: "₱6,000" },
      { name: "Fountain of Youth", price: "₱1,100", packagePrice: "₱4,400" },
      { name: "Signature Drip", price: "₱1,200", packagePrice: "₱4,800" },
      { name: "Korean Slimming Drip", price: "₱1,200", packagePrice: "₱4,800" },
      { name: "Korean Premium IV Push", price: "₱899", packagePrice: "₱3,600" },
      { name: "Gluta Glow IV Push", price: "₱599", packagePrice: "₱2,400" }
    ]
  },
  {
    title: "Drip Services Package (10+2)",
    columns: ["Service", "Package (10+2)"],
    rows: [
      { name: "Hayami Drip", price: "₱15,000" },
      { name: "Korean Beauty Drip", price: "₱10,000" },
      { name: "Glutanex w/ Premium Snow White", price: "₱19,000" },
      { name: "Cinderella Drip", price: "₱15,000" },
      { name: "Fountain of Youth", price: "₱11,000" },
      { name: "Signature Drip", price: "₱12,000" },
      { name: "Korean Slimming Drip", price: "₱12,000" },
      { name: "Korean Premium IV Push", price: "₱8,990" },
      { name: "Gluta Glow IV Push", price: "₱5,990" }
    ]
  }
];

export const dripDescriptions: MenuRow[] = [
  { name: "Hayami Drip", description: "All-in-one Gluta Drip for glowing skin, slimming, detox, and stress relief — total wellness in every drop." },
  { name: "Korean Beauty Drip", description: "Infused with powerful antioxidants and Korean glutathione for poreless, youthful, and glowing skin." },
  { name: "Glutanex w/ Premium Snow White", description: "Cocktail of the best whitening, anti-aging, and immuno boosters, added with a high dosage of glutathione." },
  { name: "Cinderella Drip", description: "Cocktail of the best whitening, anti-aging, and immuno boosters, added with a high dosage of glutathione." },
  { name: "Fountain of Youth", description: "An anti-aging IV infusion therapy that will help protect your skin from UV damage, wrinkles, toxins, and dryness." },
  { name: "Signature Drip", description: "The fast whitening injection that boosts collagen production and helps retain the elasticity of the skin." },
  { name: "Korean Slimming Drip", description: "The effective weight loss IV, as used in leading Korean clinics." },
  { name: "Korean Premium IV Push", description: "A concentrated beauty and wellness boost delivered fast and effectively." },
  { name: "Gluta Glow IV Push", description: "Enriched with whitening + anti-aging agents for more radiant skin, double power dose." }
];

export const doctorPromoSections: MenuSection[] = [
  {
    title: "Doctor’s Procedure Promo List",
    columns: ["Service", "Regular Price", "Promo Price"],
    rows: [
      { name: "Skin Rejuve + Exosomes", regularPrice: "₱15,000", promoPrice: "₱8,000" },
      { name: "Hiko Threads + Alartox", regularPrice: "₱25,000", promoPrice: "₱15,000" },
      { name: "Sweatox + Diode", regularPrice: "₱22,000", promoPrice: "₱10,000" },
      { name: "PRP", regularPrice: "₱10,000", promoPrice: "₱5,000" },
      { name: "PRP + Exosomes", regularPrice: "₱20,000", promoPrice: "₱8,000" },
      { name: "Lip Fillers", regularPrice: "₱15,000", promoPrice: "₱10,000" },
      { name: "Chin Fillers", regularPrice: "₱10,000", promoPrice: "₱8,000" },
      { name: "Traptox", regularPrice: "₱20,000", promoPrice: "₱15,000" },
      { name: "Rejuran", regularPrice: "₱30,000", promoPrice: "₱15,000" },
      { name: "Full Face Botox", regularPrice: "₱30,000", promoPrice: "₱15,000" },
      { name: "Spider Veins", regularPrice: "₱2,500", promoPrice: "₱2,000" },
      { name: "Jaxtox + HIFU", regularPrice: "₱25,000", promoPrice: "₱15,000" },
      { name: "Barbie Arms + Mesolipo", regularPrice: "₱25,000", promoPrice: "₱15,000" },
      { name: "Barbie Legs + Mesolipo", regularPrice: "₱30,000", promoPrice: "₱15,000" }
    ]
  },
  {
    title: "Vaine Slim / Skinpen / Bi-Dens / Exo-Skin",
    columns: ["Service", "Regular Price", "Promo Price"],
    rows: [
      { name: "Vaine Slim 3-Month Plan with FREE RF & Emsculpt Every Shot", regularPrice: "₱200,000", promoPrice: "₱100,000" },
      { name: "Vaine Slim 1 Shot", regularPrice: "—", promoPrice: "₱10,000" },
      { name: "Skinpen Package (3+3)", regularPrice: "₱60,000", promoPrice: "₱30,000" },
      { name: "Skinpen 1 Session", regularPrice: "—", promoPrice: "₱10,000" },
      { name: "Bi-Dens 3 Sessions", regularPrice: "₱105,000", promoPrice: "₱75,000" },
      { name: "Bi-Dens 1 Session", regularPrice: "—", promoPrice: "₱35,000" },
      { name: "Restructurer 1 Session", regularPrice: "₱15,000", promoPrice: "₱10,000" },
      { name: "Restructurer Add-on w/ Skinpen", regularPrice: "—", promoPrice: "₱2,000" },
      { name: "Exo-Skin 3 Sessions", regularPrice: "₱105,000", promoPrice: "₱75,000" },
      { name: "Exo-Skin Add-on w/ Skinpen", regularPrice: "—", promoPrice: "₱2,000" },
      { name: "Exo-Skin + PRP", regularPrice: "₱15,000", promoPrice: "₱12,000" }
    ]
  },
  {
    title: "Additional Treatments",
    columns: ["Service", "Regular Price", "Promo Price"],
    rows: [
      { name: "Face Nade + Firming", regularPrice: "₱20,000", promoPrice: "₱15,000" },
      { name: "Face Nade", regularPrice: "—", promoPrice: "₱10,000" },
      { name: "Firming", regularPrice: "—", promoPrice: "₱10,000" },
      { name: "ME Line Prep + ID", regularPrice: "₱16,000", promoPrice: "₱10,000" },
      { name: "Prep", regularPrice: "—", promoPrice: "₱8,000" },
      { name: "ID", regularPrice: "—", promoPrice: "₱8,000" },
      { name: "DNA PEPT-HA", regularPrice: "₱8,000", promoPrice: "₱5,000" }
    ]
  }
];

export const allServiceOptions = Array.from(
  new Set([
    ...services.map((service) => service.name),
    ...menuSections.flatMap((section) => section.rows.map((row) => row.name)),
    ...doctorPromoSections.flatMap((section) => section.rows.map((row) => row.name))
  ])
).sort((a, b) => a.localeCompare(b));
