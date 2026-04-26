import type { ServiceCategoryName, ServiceCategorySeed, ServicePackageSeed, ServiceSeed } from "@/lib/types";

function toSlug(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const categoryDefinitions: Array<Omit<ServiceCategorySeed, "sortOrder">> = [
  {
    name: "Facial Services",
    slug: "facial-services",
    shortDescription: "Glow-boosting facial care for maintenance, hydration, and targeted skin support.",
    description:
      "A curated lineup of facial treatments designed for cleansing, brightening, acne care, anti-aging support, and premium glow maintenance.",
    heroTitle: "Refined Facial Rituals",
    heroDescription:
      "From quick skin refreshers to premium facial packages, this category supports glow, comfort, and visible freshness.",
    imageUrl: "/images/vaine/vaine-facial-treatment-editorial.jpg"
  },
  {
    name: "SPMU",
    slug: "spmu",
    shortDescription: "Semi-permanent beauty services for brows, eyes, lips, and skin-enhancing treatments.",
    description:
      "Semi-permanent makeup and beauty enhancement services for brows, eyeliner, lip tint, and skin-finish treatments.",
    heroTitle: "Soft Definition, Long-Lasting Finish",
    heroDescription:
      "SPMU services at Vaine are built around polished enhancement and tailored beauty plans for brows, lips, and eyes.",
    imageUrl: "/images/vaine/vaine-facial-treatment-closeup.jpg"
  },
  {
    name: "Soprano Diode",
    slug: "soprano-diode",
    shortDescription: "Hair-reduction sessions for face and body zones with package pricing.",
    description:
      "Laser hair-reduction services for small, medium, and larger treatment zones, with repeat-session bundles available.",
    heroTitle: "Smooth Skin Planning",
    heroDescription:
      "Choose from targeted diode laser sessions or value-driven packages across face and body treatment areas.",
    imageUrl: "/images/vaine/vaine-laser-treatment-room.jpg"
  },
  {
    name: "Skin Rejuvenation",
    slug: "skin-rejuvenation",
    shortDescription: "Advanced skin renewal treatments for texture, tone, and clinical rejuvenation plans.",
    description:
      "Microneedling, RF microneedling, and facial treatment options for clients seeking more advanced skin support.",
    heroTitle: "Clinical Skin Renewal",
    heroDescription:
      "For clients who want a more intensive skin plan, these treatments are structured around texture, tone, and rejuvenation goals.",
    imageUrl: "/images/vaine/vaine-treatment-room-01.jpg"
  },
  {
    name: "Ultraformer HIFU",
    slug: "ultraformer-hifu",
    shortDescription: "Focused ultrasound services for face and body contour support.",
    description:
      "Face and body HIFU options intended for tightening-focused and contour-support treatment plans.",
    heroTitle: "Lift and Contour Support",
    heroDescription:
      "Ultraformer HIFU services support face and body treatment plans where firmness and contour are the main goals.",
    imageUrl: "/images/vaine/vaine-treatment-room-02.jpg"
  },
  {
    name: "Exilift",
    slug: "exilift",
    shortDescription: "Non-invasive contouring sessions with bundled pricing options.",
    description:
      "Exilift treatments for face, arms, tummy, and thighs with multi-session packages available.",
    heroTitle: "Soft Sculpting Sessions",
    heroDescription:
      "Exilift plans can be booked as standalone sessions or packages depending on the treatment area and goal.",
    imageUrl: "/images/vaine/vaine-treatment-room-01.jpg"
  },
  {
    name: "RF & Cavitation",
    slug: "rf-cavitation",
    shortDescription: "Body and facial contour treatments with value package pricing.",
    description:
      "Radiofrequency and cavitation services focused on contour support for face and body zones.",
    heroTitle: "Contour Packages",
    heroDescription:
      "This category combines RF and cavitation services with simple package structures for repeat visits.",
    imageUrl: "/images/vaine/vaine-before-after-natural-glow.jpg"
  },
  {
    name: "Pico Bright Laser",
    slug: "pico-bright-laser",
    shortDescription: "Laser brightening sessions for targeted face and body areas.",
    description:
      "Pico brightening services for common areas such as face, underarm, knee, elbow, and more.",
    heroTitle: "Targeted Brightening",
    heroDescription:
      "Choose a single area or map out a repeat-session plan with bundled Pico Bright laser pricing.",
    imageUrl: "/images/vaine/vaine-serum-dropper.jpg"
  },
  {
    name: "Other Services",
    slug: "other-services",
    shortDescription: "Small-procedure services priced from a starting rate.",
    description:
      "Starting-price services for skin concerns and removal-focused procedures that may depend on scope and area.",
    heroTitle: "Consult-Based Small Procedures",
    heroDescription:
      "These services begin at a base rate and are best confirmed after a quick consultation on the treatment area.",
    imageUrl: "/images/vaine/vaine-treatment-room-02.jpg"
  },
  {
    name: "Carbon Laser Facial Peel",
    slug: "carbon-laser-facial-peel",
    shortDescription: "Carbon peel options across face and multiple body zones.",
    description:
      "Carbon laser facial peel services priced by area, with package options for repeat glow sessions.",
    heroTitle: "Polished Brightening Sessions",
    heroDescription:
      "Face and body carbon peel services help structure a clear treatment plan with single-session and package pricing.",
    imageUrl: "/images/vaine/vaine-cleanser-foam-portrait.jpg"
  },
  {
    name: "Hand & Foot Care",
    slug: "hand-and-foot-care",
    shortDescription: "Classic manicure, pedicure, spa, and paraffin essentials.",
    description:
      "Nail care essentials including manicure, pedicure, hand and foot spa, and paraffin treatments.",
    heroTitle: "Clean, Relaxing Nail Care",
    heroDescription:
      "A simple category for regular hand and foot maintenance with spa add-ons that feel polished and accessible.",
    imageUrl: "/images/vaine/vaine-spa-relaxation-candles.jpg"
  },
  {
    name: "Japan Nail Extension",
    slug: "japan-nail-extension",
    shortDescription: "Tiered extension packages plus nail add-ons.",
    description:
      "Japan nail extension tiers and practical add-ons for polish, massage, and removal services.",
    heroTitle: "Structured Nail Styling",
    heroDescription:
      "Pick a nail extension tier, then build the appointment with removal, polish, or massage add-ons.",
    imageUrl: "/images/vaine/vaine-body-cream-texture.jpg"
  },
  {
    name: "Lash",
    slug: "lash",
    shortDescription: "Simple lash-lift options for polished everyday definition.",
    description:
      "Lash-lift services for clients who want a low-maintenance but lifted and defined eye look.",
    heroTitle: "Lifted, Effortless Lashes",
    heroDescription:
      "Choose a classic lash lift or add tint for more visible definition in a quick beauty service.",
    imageUrl: "/images/vaine/vaine-before-after-natural-glow.jpg"
  },
  {
    name: "Extensions",
    slug: "extensions",
    shortDescription: "Classic, volume, and wispy lash extension styles.",
    description:
      "Lash extension sets in classic, volume, and wispy styles for different levels of fullness and drama.",
    heroTitle: "Customized Lash Styles",
    heroDescription:
      "From soft daily wear to fuller styling, this category helps clients choose the right lash set for their look.",
    imageUrl: "/images/vaine/vaine-before-after-natural-glow.jpg"
  },
  {
    name: "Brows",
    slug: "brows",
    shortDescription: "Brow shaping, threading, tinting, and lamination.",
    description:
      "Brow grooming and shaping services designed for cleaner lines, tint, and fuller-looking definition.",
    heroTitle: "Refined Brow Detailing",
    heroDescription:
      "Quick brow services can stand alone or pair well with lash and facial appointments for a complete beauty visit.",
    imageUrl: "/images/vaine/vaine-before-after-natural-glow.jpg"
  },
  {
    name: "Waxing",
    slug: "waxing",
    shortDescription: "Gender-based waxing rates across face and body areas.",
    description:
      "Waxing services with female and male pricing, plus whitening add-ons for select intimate zones.",
    heroTitle: "Face and Body Waxing",
    heroDescription:
      "Pricing is designed to flex by treatment area and gender, with add-ons available for whitening support.",
    imageUrl: "/images/vaine/vaine-body-cream-texture.jpg"
  },
  {
    name: "Massage & Wellness",
    slug: "massage-and-wellness",
    shortDescription: "Massage, body care, and wellness add-ons for relaxation and recovery.",
    description:
      "Massage services, reflexology, body treatments, and add-on wellness upgrades in one category.",
    heroTitle: "Relaxation and Recovery",
    heroDescription:
      "This category combines classic massage services with body care treatments and low-friction wellness add-ons.",
    imageUrl: "/images/vaine/vaine-spa-relaxation-candles.jpg"
  },
  {
    name: "Hair Services",
    slug: "hair-services",
    shortDescription: "Essential salon services for cut, wash, styling, and finish work.",
    description:
      "Haircut, shampoo, blowdry, iron, and curl services for styling-focused salon appointments.",
    heroTitle: "Everyday Hair Essentials",
    heroDescription:
      "For quick salon visits and styling support, this category covers the practical essentials clients book most often.",
    imageUrl: "/images/vaine/vaine-hair-salon-01.jpg"
  },
  {
    name: "Regular Rebond",
    slug: "regular-rebond",
    shortDescription: "Straightening packages with color, Brazilian, and Botox upgrade paths.",
    description:
      "Regular rebond options with progressively upgraded combinations for color, Brazilian treatment, and Botox.",
    heroTitle: "Straightening Packages",
    heroDescription:
      "This category makes it easy to choose a rebond option based on whether color and treatment upgrades are included.",
    imageUrl: "/images/vaine/vaine-hair-salon-02.jpg"
  },
  {
    name: "L’Oréal Xtenso Rebond",
    slug: "loreal-xtenso-rebond",
    shortDescription: "Premium L’Oréal straightening packages with treatment add-ons.",
    description:
      "L’Oréal Xtenso rebond services with tiered upgrade paths for color, Brazilian treatment, and Botox.",
    heroTitle: "Premium Straightening Care",
    heroDescription:
      "For clients looking for a premium rebonding route, these packages combine Xtenso with other salon services.",
    imageUrl: "/images/vaine/vaine-hair-salon-03.jpg"
  },
  {
    name: "Freelance Services",
    slug: "freelance-services",
    shortDescription: "On-demand beauty support for hair and makeup.",
    description:
      "Freelance-ready beauty services for hair and makeup appointments, events, and special occasions.",
    heroTitle: "Event Beauty Essentials",
    heroDescription:
      "Simple, straightforward service pricing for clients who want professional hair and makeup support.",
    imageUrl: "/images/vaine/vaine-hair-salon-04.jpg"
  },
  {
    name: "Color and Foils",
    slug: "color-and-foils",
    shortDescription: "Single-process, premium color, balayage, and highlight services.",
    description:
      "Hair color services ranging from base color to premium brands, balayage, bleach work, and foiling.",
    heroTitle: "Dimensional Color Plans",
    heroDescription:
      "This category supports both straightforward color appointments and more advanced transformation work with range pricing.",
    imageUrl: "/images/vaine/vaine-hair-salon-03.jpg"
  },
  {
    name: "Hair Treatments",
    slug: "hair-treatments",
    shortDescription: "Brazilian, Botox, scalp, and repair-focused salon treatments.",
    description:
      "Hair repair and smoothing treatments for moisture, softness, shine, and scalp-focused support.",
    heroTitle: "Repair, Smooth, Restore",
    heroDescription:
      "Use this category for treatment-led salon visits focused on shine, manageability, and deeper hair care.",
    imageUrl: "/images/vaine/vaine-hair-salon-02.jpg"
  },
  {
    name: "Protein Straight Bond",
    slug: "protein-straight-bond",
    shortDescription: "Hair-length-based straightening prices with range support.",
    description:
      "Protein straight bond services priced by hair length, including range pricing and starting-price support for extra-long hair.",
    heroTitle: "Length-Based Straightening",
    heroDescription:
      "Clients can choose a straight bond plan based on hair length, with transparent range pricing for longer hair.",
    imageUrl: "/images/vaine/vaine-hair-salon-01.jpg"
  },
  {
    name: "Perming",
    slug: "perming",
    shortDescription: "Modern and traditional perm options for texture-focused styling.",
    description:
      "Perming services for clients choosing either Korean airperm styling or traditional perm structure.",
    heroTitle: "Texture and Movement",
    heroDescription:
      "A compact category for clients booking shape, bounce, and movement through contemporary or classic perming.",
    imageUrl: "/images/vaine/vaine-hair-salon-04.jpg"
  },
  {
    name: "Drip Services",
    slug: "drip-services",
    shortDescription: "IV drips and IV push wellness services with single and package pricing.",
    description:
      "Wellness drip services with clear package options, category-leading descriptions, and strong repeat-visit potential.",
    heroTitle: "Beauty and Wellness Drips",
    heroDescription:
      "Choose a single drip or build a wellness plan around 4+1 and 10+2 package structures for repeat visits.",
    imageUrl: "/images/vaine/vaine-iv-drip-lounge.jpg"
  },
  {
    name: "Doctor’s Procedure",
    slug: "doctors-procedure",
    shortDescription: "Doctor-led promo treatments, premium plans, and consultation-required procedures.",
    description:
      "Doctor-led procedures, promo bundles, advanced skin plans, contouring options, and consultation-required aesthetic services.",
    heroTitle: "Doctor-Led Aesthetic Plans",
    heroDescription:
      "This category groups advanced procedures, promotional pricing, and premium treatment plans that benefit from a prior consultation.",
    imageUrl: "/images/vaine/vaine-treatment-room-01.jpg"
  }
];

export const serviceCategories: ServiceCategorySeed[] = categoryDefinitions.map((category, index) => ({
  ...category,
  sortOrder: index + 1
}));

const categoryByName = new Map<ServiceCategoryName, ServiceCategorySeed>(
  serviceCategories.map((category) => [category.name, category])
);

function pkg(
  packageType: string,
  packagePrice: number,
  overrides?: Omit<ServicePackageSeed, "packageType" | "packagePrice" | "name">
): ServicePackageSeed {
  const [sessionsPaidText, sessionsBonusText] = packageType.split("+");
  const sessionsPaid = Number.parseInt(sessionsPaidText, 10);
  const sessionsBonus = Number.parseInt(sessionsBonusText, 10);

  return {
    name: `${packageType} Package`,
    packageType,
    packagePrice,
    sessionsPaid: Number.isNaN(sessionsPaid) ? null : sessionsPaid,
    sessionsBonus: Number.isNaN(sessionsBonus) ? null : sessionsBonus,
    ...overrides
  };
}

function service(
  categoryName: ServiceCategoryName,
  name: string,
  options: Omit<ServiceSeed, "categoryName" | "categorySlug" | "slug" | "name">
): ServiceSeed {
  const category = categoryByName.get(categoryName);

  if (!category) {
    throw new Error(`Missing category definition for ${categoryName}`);
  }

  return {
    slug: `${category.slug}-${toSlug(name)}`,
    categorySlug: category.slug,
    categoryName,
    name,
    isActive: true,
    ...options
  };
}

export const serviceMenu: ServiceSeed[] = [
  service("Facial Services", "Glowing Facial", {
    description: "An entry-level skin refresh that supports a brighter, cleaner, and event-ready look.",
    durationMinutes: 45,
    price: 500,
    featured: true
  }),
  service("Facial Services", "Korean Facial", {
    description: "A hydration-focused facial for clients who want a dewy, polished, glass-skin inspired finish.",
    durationMinutes: 60,
    price: 1500,
    featured: true,
    packages: [pkg("4+1", 6000)]
  }),
  service("Facial Services", "Vaine Luxe Gold", {
    description: "A premium signature facial built around softness, radiance, and a calm clinic-spa ritual.",
    durationMinutes: 60,
    price: 1500,
    featured: true,
    packages: [pkg("4+1", 6000)]
  }),
  service("Facial Services", "Charcoal Facial", {
    description: "A purifying facial experience for clients who want a deep-clean feel and refreshed skin texture.",
    durationMinutes: 60,
    price: 1500,
    packages: [pkg("4+1", 6000)]
  }),
  service("Facial Services", "Anti-Acne Facial", {
    description: "A facial plan designed for breakout-prone skin and clearer-looking maintenance routines.",
    durationMinutes: 60,
    price: 1500,
    packages: [pkg("4+1", 6000)]
  }),
  service("Facial Services", "Anti-Aging Facial", {
    description: "A targeted facial for smoother-feeling skin and a refreshed, well-rested appearance.",
    durationMinutes: 60,
    price: 1500,
    packages: [pkg("4+1", 6000)]
  }),
  service("Facial Services", "Vaine’s Facial Peel", {
    description: "A skin-renewal peel for clients looking to brighten, smooth, and refresh their complexion.",
    durationMinutes: 50,
    price: 1100,
    packages: [pkg("4+1", 4400)]
  }),
  service("Facial Services", "Oxydome Facial", {
    description: "A premium oxygen-inspired facial ritual that emphasizes hydration, comfort, and visible glow.",
    durationMinutes: 75,
    price: 3000,
    packages: [pkg("4+1", 12000)]
  }),
  service("Facial Services", "Melasma Treatment", {
    description: "A targeted treatment option for clients focused on tone-evening and pigmentation support.",
    durationMinutes: 70,
    price: 2500,
    packages: [pkg("4+1", 10000)]
  }),

  service("SPMU", "Microshading Ombre Brows", {
    description: "Semi-permanent brow enhancement for a softly defined ombre finish.",
    durationMinutes: 120,
    price: 3500,
    featured: true,
    requiresConsultation: true
  }),
  service("SPMU", "Winked Eyeliner", {
    description: "A subtle semi-permanent eyeliner service that enhances the lash line with long-lasting definition.",
    durationMinutes: 120,
    price: 3500,
    requiresConsultation: true
  }),
  service("SPMU", "BB Glow Glass Skin Treatment", {
    description: "A skin-finishing treatment focused on a luminous, smooth, and camera-ready complexion.",
    durationMinutes: 75,
    price: 3000,
    requiresConsultation: true
  }),
  service("SPMU", "BB Blush", {
    description: "A soft-toned complexion-enhancing service for a naturally flushed and brighter look.",
    durationMinutes: 75,
    price: 3000,
    requiresConsultation: true
  }),
  service("SPMU", "Lip Blush", {
    description: "Semi-permanent lip enhancement for a polished tint and more defined lip appearance.",
    durationMinutes: 120,
    price: 3500,
    requiresConsultation: true
  }),
  service("SPMU", "BB Glow Glass Skin Treatment + BB Blush", {
    description: "A bundled SPMU package combining glow-focused complexion and blush enhancement services.",
    durationMinutes: 150,
    price: 5000,
    isPackage: true,
    requiresConsultation: true
  }),
  service("SPMU", "Lip Blush + Microshading Ombre Brows + Winked Eyeliner", {
    description: "A full-feature bundle for clients planning a coordinated enhancement of lips, brows, and eyeliner.",
    durationMinutes: 240,
    price: 6000,
    isPackage: true,
    requiresConsultation: true
  }),
  service("SPMU", "Microshading Ombre Brows + Winked Eyeliner", {
    description: "A paired enhancement package for brows and eyeliner with a single bundled rate.",
    durationMinutes: 180,
    price: 9000,
    isPackage: true,
    requiresConsultation: true
  }),

  service("Soprano Diode", "Upper Lip", {
    description: "Laser hair-reduction service for the upper lip area with single and package pricing.",
    durationMinutes: 20,
    price: 1500,
    packages: [pkg("4+1", 6000)]
  }),
  service("Soprano Diode", "Beard", {
    description: "Targeted diode session for beard-area hair reduction planning.",
    durationMinutes: 25,
    price: 1500,
    packages: [pkg("4+1", 6000)]
  }),
  service("Soprano Diode", "Underarm", {
    description: "A popular diode laser treatment area with clear repeat-visit bundle pricing.",
    durationMinutes: 30,
    price: 2000,
    featured: true,
    packages: [pkg("4+1", 8000)]
  }),
  service("Soprano Diode", "Bikini", {
    description: "A targeted bikini-area diode laser treatment with package options for ongoing care.",
    durationMinutes: 35,
    price: 2500,
    packages: [pkg("4+1", 10000)]
  }),
  service("Soprano Diode", "Brazilian", {
    description: "A more intensive intimate-area diode laser session priced for single visits or bundles.",
    durationMinutes: 45,
    price: 3000,
    packages: [pkg("4+1", 12000)]
  }),
  service("Soprano Diode", "Full Arms", {
    description: "A body-area diode session for clients planning smoother arms over multiple visits.",
    durationMinutes: 50,
    price: 3500,
    packages: [pkg("4+1", 14000)]
  }),
  service("Soprano Diode", "Half Legs", {
    description: "A half-leg laser treatment plan with bundled pricing for repeat sessions.",
    durationMinutes: 50,
    price: 3500,
    packages: [pkg("4+1", 14000)]
  }),
  service("Soprano Diode", "Full Legs", {
    description: "Full-leg diode laser treatment with an extended appointment window and value package rate.",
    durationMinutes: 70,
    price: 4500,
    packages: [pkg("4+1", 18000)]
  }),

  service("Skin Rejuvenation", "Microneedling", {
    description: "A rejuvenation treatment that supports smoother texture and fresher-looking skin over time.",
    durationMinutes: 75,
    price: 2500,
    featured: true,
    requiresConsultation: true,
    packages: [pkg("4+1", 10000)]
  }),
  service("Skin Rejuvenation", "RF Microneedling PRP", {
    description: "A more advanced rejuvenation plan combining RF microneedling support with PRP.",
    durationMinutes: 90,
    price: 4000,
    requiresConsultation: true,
    packages: [pkg("4+1", 16000)]
  }),
  service("Skin Rejuvenation", "Facial Treatment", {
    description: "A premium treatment-led appointment for clients needing a higher-touch rejuvenation plan.",
    durationMinutes: 90,
    price: 5000,
    requiresConsultation: true,
    packages: [pkg("4+1", 20000)]
  }),

  service("Ultraformer HIFU", "Face", {
    description: "Focused ultrasound support for face-focused lift and contour plans.",
    durationMinutes: 75,
    price: 4000,
    requiresConsultation: true
  }),
  service("Ultraformer HIFU", "Arms", {
    description: "HIFU treatment for the arms with a consult-first approach for treatment planning.",
    durationMinutes: 90,
    price: 8000,
    requiresConsultation: true
  }),
  service("Ultraformer HIFU", "Tummy", {
    description: "Body-focused HIFU treatment for tummy contour support.",
    durationMinutes: 90,
    price: 10000,
    requiresConsultation: true
  }),
  service("Ultraformer HIFU", "Thighs", {
    description: "Thigh-focused HIFU session intended for tightening and contour support.",
    durationMinutes: 90,
    price: 10000,
    requiresConsultation: true
  }),

  service("Exilift", "Face", {
    description: "Exilift facial contour support available as a single session or multi-visit package.",
    durationMinutes: 60,
    price: 2500,
    packages: [pkg("3+1", 10000)]
  }),
  service("Exilift", "Arms", {
    description: "Arm-focused Exilift session with simple bundle pricing for repeat appointments.",
    durationMinutes: 60,
    price: 3000,
    packages: [pkg("3+1", 12000)]
  }),
  service("Exilift", "Tummy", {
    description: "Tummy-focused Exilift session that can be booked individually or as a package plan.",
    durationMinutes: 60,
    price: 3000,
    packages: [pkg("3+1", 12000)]
  }),
  service("Exilift", "Thighs", {
    description: "Thigh contour support under the Exilift program with a repeat-session bundle option.",
    durationMinutes: 60,
    price: 3000,
    packages: [pkg("3+1", 12000)]
  }),

  service("RF & Cavitation", "Face", {
    description: "A face-focused RF and cavitation session with a lighter entry price and package upgrade path.",
    durationMinutes: 45,
    price: 1500,
    packages: [pkg("3+1", 4500)]
  }),
  service("RF & Cavitation", "Arms", {
    description: "RF and cavitation treatment for the arms with optional bundle pricing.",
    durationMinutes: 50,
    price: 2000,
    packages: [pkg("3+1", 6000)]
  }),
  service("RF & Cavitation", "Tummy", {
    description: "A body-contouring session for the tummy area using RF and cavitation.",
    durationMinutes: 55,
    price: 2000,
    packages: [pkg("3+1", 6000)]
  }),
  service("RF & Cavitation", "Thighs", {
    description: "Thigh-focused contour support with an accessible single-session rate and package option.",
    durationMinutes: 55,
    price: 2000,
    packages: [pkg("3+1", 6000)]
  }),

  service("Pico Bright Laser", "Face", {
    description: "A brightening laser session for face-focused tone and clarity support.",
    durationMinutes: 45,
    price: 2500,
    packages: [pkg("4+1", 10000)]
  }),
  service("Pico Bright Laser", "Underarm", {
    description: "Pico brightening support for underarm tone-evening with repeat-session bundle pricing.",
    durationMinutes: 30,
    price: 2500,
    packages: [pkg("4+1", 10000)]
  }),
  service("Pico Bright Laser", "Nape", {
    description: "A targeted laser brightening option for the nape area.",
    durationMinutes: 30,
    price: 2000,
    packages: [pkg("4+1", 8000)]
  }),
  service("Pico Bright Laser", "Elbow", {
    description: "Pico laser brightening session focused on elbow tone support.",
    durationMinutes: 30,
    price: 2000,
    packages: [pkg("4+1", 8000)]
  }),
  service("Pico Bright Laser", "Knee", {
    description: "Laser brightening for the knee area with package pricing available.",
    durationMinutes: 30,
    price: 2500,
    packages: [pkg("4+1", 10000)]
  }),
  service("Pico Bright Laser", "Bikini Inner", {
    description: "A targeted intimate-area laser brightening option with bundled pricing for repeat visits.",
    durationMinutes: 35,
    price: 2000,
    packages: [pkg("4+1", 8000)]
  }),
  service("Pico Bright Laser", "Thigh", {
    description: "Brightening support for thigh-area concerns with a package option for maintenance.",
    durationMinutes: 40,
    price: 2500,
    packages: [pkg("4+1", 10000)]
  }),
  service("Pico Bright Laser", "Butt", {
    description: "Body-area brightening support for the butt area with a bundled multi-session rate.",
    durationMinutes: 45,
    price: 3000,
    packages: [pkg("4+1", 12000)]
  }),

  service("Other Services", "Warts Removal", {
    description: "Removal service priced from a base rate depending on scope, size, and treatment area.",
    durationMinutes: 45,
    minPrice: 1500,
    isStartingPrice: true,
    requiresConsultation: true,
    priceLabel: "Starts at ₱1,500"
  }),
  service("Other Services", "Syringoma Removal", {
    description: "A consult-based small procedure priced from a starting rate depending on the area treated.",
    durationMinutes: 45,
    minPrice: 1500,
    isStartingPrice: true,
    requiresConsultation: true,
    priceLabel: "Starts at ₱1,500"
  }),
  service("Other Services", "Skin Tags Removal", {
    description: "A consult-first removal service with pricing that starts from the listed minimum.",
    durationMinutes: 45,
    minPrice: 1500,
    isStartingPrice: true,
    requiresConsultation: true,
    priceLabel: "Starts at ₱1,500"
  }),
  service("Other Services", "Tattoo Removal", {
    description: "Tattoo removal pricing depends on the area and treatment scope, starting from the listed rate.",
    durationMinutes: 60,
    minPrice: 1000,
    isStartingPrice: true,
    requiresConsultation: true,
    priceLabel: "Starts at ₱1,000"
  }),

  service("Carbon Laser Facial Peel", "Face", {
    description: "A carbon peel session for the face with a bundled repeat-visit option.",
    durationMinutes: 45,
    price: 1500,
    packages: [pkg("4+1", 6000)]
  }),
  service("Carbon Laser Facial Peel", "Underarm", {
    description: "Underarm carbon peel support with single-session and package pricing.",
    durationMinutes: 30,
    price: 1500,
    packages: [pkg("4+1", 6000)]
  }),
  service("Carbon Laser Facial Peel", "Nape", {
    description: "A targeted carbon peel treatment for the nape area with a structured package option.",
    durationMinutes: 30,
    price: 1500,
    packages: [pkg("4+1", 6000)]
  }),
  service("Carbon Laser Facial Peel", "Elbow", {
    description: "Carbon peel brightening support for elbows with package pricing available.",
    durationMinutes: 30,
    price: 1300,
    packages: [pkg("4+1", 5200)]
  }),
  service("Carbon Laser Facial Peel", "Knee", {
    description: "A carbon peel option for the knee area with repeat-session savings.",
    durationMinutes: 30,
    price: 1500,
    packages: [pkg("4+1", 6000)]
  }),
  service("Carbon Laser Facial Peel", "Bikini Inner", {
    description: "Intimate-area carbon peel support priced for single sessions or treatment bundles.",
    durationMinutes: 35,
    price: 1800,
    packages: [pkg("4+1", 7200)]
  }),
  service("Carbon Laser Facial Peel", "Thigh", {
    description: "A body-area carbon peel treatment for thigh brightening and texture support.",
    durationMinutes: 40,
    price: 2000,
    packages: [pkg("4+1", 8000)]
  }),
  service("Carbon Laser Facial Peel", "Butt", {
    description: "A targeted carbon peel service for the butt area with a clear package option.",
    durationMinutes: 45,
    price: 2500,
    packages: [pkg("4+1", 10000)]
  }),

  service("Hand & Foot Care", "Manicure", {
    description: "Classic manicure service for clean, polished hand care.",
    durationMinutes: 30,
    price: 120
  }),
  service("Hand & Foot Care", "Pedicure", {
    description: "Classic pedicure service for regular foot-care maintenance.",
    durationMinutes: 40,
    price: 150
  }),
  service("Hand & Foot Care", "Hand Spa", {
    description: "A soothing hand-care service designed to soften and refresh tired hands.",
    durationMinutes: 35,
    price: 300
  }),
  service("Hand & Foot Care", "Foot Spa", {
    description: "A relaxing foot-spa session that pairs well with pedicure services.",
    durationMinutes: 40,
    price: 350
  }),
  service("Hand & Foot Care", "Hand Paraffin", {
    description: "A warming paraffin add-on for softness and comfort.",
    durationMinutes: 25,
    price: 300
  }),
  service("Hand & Foot Care", "Foot Paraffin", {
    description: "A paraffin foot treatment designed to elevate a simple maintenance visit.",
    durationMinutes: 25,
    price: 350
  }),

  service("Japan Nail Extension", "Plain", {
    description: "An entry tier for Japan nail extensions with a clean, polished finish.",
    durationMinutes: 75,
    price: 800
  }),
  service("Japan Nail Extension", "Basic", {
    description: "A balanced extension tier for clients who want a bit more finish and detail.",
    durationMinutes: 90,
    price: 900
  }),
  service("Japan Nail Extension", "Advance", {
    description: "A more detailed Japan nail extension package for a fuller styling result.",
    durationMinutes: 120,
    price: 1200
  }),
  service("Japan Nail Extension", "Foot Massage", {
    description: "A simple add-on for clients pairing nail care with a relaxing touch.",
    durationMinutes: 15,
    price: 150
  }),
  service("Japan Nail Extension", "Hand Massage", {
    description: "A relaxing hand massage add-on that complements nail care appointments.",
    durationMinutes: 15,
    price: 150
  }),
  service("Japan Nail Extension", "Orly Polish", {
    description: "Polish add-on for clients who want a more refined nail finish.",
    durationMinutes: 15,
    price: 150
  }),
  service("Japan Nail Extension", "Gel Polish", {
    description: "Gel polish upgrade for longer-lasting shine and finish.",
    durationMinutes: 20,
    price: 500
  }),
  service("Japan Nail Extension", "Gel Polish Removal", {
    description: "Removal service to prepare nails for a fresh set or natural finish.",
    durationMinutes: 20,
    price: 120
  }),
  service("Japan Nail Extension", "Nail Extension Removal", {
    description: "Extension removal for clients transitioning to a new set or reset.",
    durationMinutes: 25,
    price: 250
  }),

  service("Lash", "Lash Lift", {
    description: "A quick lash-lift service for a more open and polished eye look.",
    durationMinutes: 45,
    price: 350,
    featured: true
  }),
  service("Lash", "Lash Lift w/ Tint", {
    description: "Lash lift plus tint for more visible definition without daily mascara.",
    durationMinutes: 50,
    price: 500,
    featured: true
  }),

  service("Extensions", "Classic", {
    description: "A natural-looking lash extension set with soft, wearable definition.",
    durationMinutes: 90,
    price: 800
  }),
  service("Extensions", "Volume", {
    description: "A fuller lash extension set for clients who want more depth and drama.",
    durationMinutes: 120,
    price: 1500,
    featured: true
  }),
  service("Extensions", "Wispy", {
    description: "A textured lash set that creates a more airy and styled finish.",
    durationMinutes: 110,
    price: 1200
  }),

  service("Brows", "Brow Shaping", {
    description: "Quick brow grooming for cleaner shape and softer symmetry.",
    durationMinutes: 20,
    price: 100
  }),
  service("Brows", "Brow Threading", {
    description: "Detailed brow shaping service using threading for precise cleanup.",
    durationMinutes: 20,
    price: 200
  }),
  service("Brows", "Brow Tinting", {
    description: "Tinting service for more visible brow definition and fullness.",
    durationMinutes: 25,
    price: 200
  }),
  service("Brows", "Brow Lamination", {
    description: "A brow styling service that helps achieve a lifted, fuller, and more polished brow look.",
    durationMinutes: 45,
    price: 550,
    featured: true
  }),

  service("Waxing", "Upper Lip", {
    description: "Upper lip waxing with gender-based pricing support.",
    durationMinutes: 15,
    genderPricing: { female: 200, male: 300 }
  }),
  service("Waxing", "Beard", {
    description: "Beard-area waxing priced separately for female and male clients.",
    durationMinutes: 20,
    genderPricing: { female: 300, male: 400 }
  }),
  service("Waxing", "Underarm", {
    description: "Underarm waxing with separate female and male rates.",
    durationMinutes: 20,
    genderPricing: { female: 300, male: 500 }
  }),
  service("Waxing", "Half Arms", {
    description: "Half-arm waxing with flexible pricing by gender.",
    durationMinutes: 25,
    genderPricing: { female: 400, male: 500 }
  }),
  service("Waxing", "Half Legs", {
    description: "Half-leg waxing session with female and male pricing options.",
    durationMinutes: 30,
    genderPricing: { female: 500, male: 600 }
  }),
  service("Waxing", "Full Legs", {
    description: "Full-leg waxing with gender-based pricing to support appointment scoping.",
    durationMinutes: 40,
    genderPricing: { female: 700, male: 800 }
  }),
  service("Waxing", "Bikini", {
    description: "Bikini waxing with gender-based pricing and room for add-on whitening support.",
    durationMinutes: 35,
    genderPricing: { female: 600, male: 700 }
  }),
  service("Waxing", "Brazilian", {
    description: "Brazilian waxing with separate female and male rates and optional whitening add-ons.",
    durationMinutes: 45,
    genderPricing: { female: 700, male: 800 }
  }),
  service("Waxing", "Underarm Whitening", {
    description: "A whitening add-on designed to complement underarm waxing visits.",
    durationMinutes: 15,
    price: 200
  }),
  service("Waxing", "Brazilian Whitening", {
    description: "A whitening add-on available for clients pairing it with Brazilian waxing appointments.",
    durationMinutes: 20,
    price: 200
  }),

  service("Massage & Wellness", "Swedish Massage", {
    description: "A classic massage option for relaxation, recovery, and a lighter-pressure session.",
    durationMinutes: 60,
    price: 350
  }),
  service("Massage & Wellness", "Thai Massage", {
    description: "A stretch-forward massage option for clients who prefer a more active wellness session.",
    durationMinutes: 60,
    price: 500
  }),
  service("Massage & Wellness", "Hot Stone Massage", {
    description: "A warming massage experience designed for deeper relaxation.",
    durationMinutes: 75,
    price: 600
  }),
  service("Massage & Wellness", "Ventosa", {
    description: "A cupping-style wellness service for clients looking for focused back and body care.",
    durationMinutes: 45,
    price: 600
  }),
  service("Massage & Wellness", "Foot Reflexology", {
    description: "A focused foot session that works well as a light wellness appointment or add-on.",
    durationMinutes: 30,
    price: 200
  }),
  service("Massage & Wellness", "Back Massage", {
    description: "A practical short-session option for clients who want targeted back relief.",
    durationMinutes: 30,
    price: 200
  }),
  service("Massage & Wellness", "Body Scrub", {
    description: "A body-polishing treatment that supports smoother-feeling and refreshed skin.",
    durationMinutes: 60,
    price: 700
  }),
  service("Massage & Wellness", "Body Bleaching", {
    description: "A body care service for clients focused on brighter-looking tone.",
    durationMinutes: 60,
    price: 1000
  }),
  service("Massage & Wellness", "Back Facial", {
    description: "A treatment-led body service that applies facial-style care to the back area.",
    durationMinutes: 60,
    price: 1000
  }),
  service("Massage & Wellness", "Vajacial", {
    description: "A specialized body care service for intimate-area aftercare and maintenance.",
    durationMinutes: 45,
    price: 1000
  }),
  service("Massage & Wellness", "Ear Candling", {
    description: "A short wellness add-on for clients seeking a compact relaxation service.",
    durationMinutes: 20,
    price: 150
  }),
  service("Massage & Wellness", "Hot Pack", {
    description: "A warming add-on that can complement massage and body wellness treatments.",
    durationMinutes: 15,
    price: 200
  }),
  service("Massage & Wellness", "Facial Relaxing Mask", {
    description: "A soothing add-on that pairs well with massage and spa-focused sessions.",
    durationMinutes: 15,
    price: 200
  }),

  service("Hair Services", "Haircut", {
    description: "A classic haircut service for shape, refresh, and salon maintenance.",
    durationMinutes: 45,
    price: 250
  }),
  service("Hair Services", "Shampoo", {
    description: "A cleansing and prep service that can stand alone or support styling visits.",
    durationMinutes: 25,
    price: 300
  }),
  service("Hair Services", "Blowdry", {
    description: "A simple styling finish for smoother, more polished daily wear.",
    durationMinutes: 30,
    price: 200
  }),
  service("Hair Services", "Iron", {
    description: "Styling support for sleeker, straighter hair finishing.",
    durationMinutes: 30,
    price: 300
  }),
  service("Hair Services", "Curl", {
    description: "A styled curl finish that works well for events and special appointments.",
    durationMinutes: 35,
    price: 300
  }),

  service("Regular Rebond", "Regular Rebond", {
    description: "A base rebonding service for clients seeking a straighter hair result.",
    durationMinutes: 180,
    price: 2000
  }),
  service("Regular Rebond", "w/ Color", {
    description: "A regular rebond package that adds color service for a combined appointment.",
    durationMinutes: 210,
    price: 3000
  }),
  service("Regular Rebond", "w/ Brazilian", {
    description: "A regular rebond package with Brazilian treatment support for added finish.",
    durationMinutes: 220,
    price: 3500
  }),
  service("Regular Rebond", "w/ Botox", {
    description: "A rebonding and Botox treatment combination for a more restorative salon visit.",
    durationMinutes: 220,
    price: 4000
  }),
  service("Regular Rebond", "w/ Color + Brazilian", {
    description: "A bundled salon package that combines rebond, color, and Brazilian treatment.",
    durationMinutes: 240,
    price: 4500
  }),
  service("Regular Rebond", "w/ Color + Botox", {
    description: "A comprehensive rebond package including color and Botox treatment support.",
    durationMinutes: 240,
    price: 5000
  }),

  service("L’Oréal Xtenso Rebond", "L’Oréal Xtenso Rebond", {
    description: "A premium Xtenso rebonding service for a more elevated straightening experience.",
    durationMinutes: 180,
    price: 4000,
    featured: true
  }),
  service("L’Oréal Xtenso Rebond", "w/ Color", {
    description: "A premium Xtenso rebond package with added color service.",
    durationMinutes: 210,
    price: 5000
  }),
  service("L’Oréal Xtenso Rebond", "w/ Brazilian", {
    description: "Xtenso rebond paired with Brazilian treatment for a smoother finish.",
    durationMinutes: 220,
    price: 5500
  }),
  service("L’Oréal Xtenso Rebond", "w/ Botox", {
    description: "A premium Xtenso package with Botox treatment support for added polish.",
    durationMinutes: 220,
    price: 6000
  }),
  service("L’Oréal Xtenso Rebond", "w/ Color + Brazilian", {
    description: "A bundled Xtenso package with color and Brazilian treatment in one service plan.",
    durationMinutes: 240,
    price: 6500
  }),
  service("L’Oréal Xtenso Rebond", "w/ Color + Botox", {
    description: "A premium all-in package combining Xtenso, color, and Botox support.",
    durationMinutes: 240,
    price: 7000
  }),

  service("Freelance Services", "Hair and Makeup", {
    description: "A freelance-ready beauty service for events, occasions, and styled looks.",
    durationMinutes: 120,
    price: 1500,
    featured: true
  }),

  service("Color and Foils", "Color", {
    description: "A straightforward color service for clients wanting a basic refresh.",
    durationMinutes: 120,
    price: 1000
  }),
  service("Color and Foils", "L’Oréal", {
    description: "A premium single-process color option using L’Oréal color products.",
    durationMinutes: 120,
    price: 1500
  }),
  service("Color and Foils", "Matrix", {
    description: "A Matrix color service for clients who want a premium salon color appointment.",
    durationMinutes: 120,
    price: 2000
  }),
  service("Color and Foils", "INOA", {
    description: "A higher-tier INOA color service for clients looking for a premium result.",
    durationMinutes: 120,
    price: 2500
  }),
  service("Color and Foils", "Balayage", {
    description: "A dimensional balayage service with range pricing based on hair length and complexity.",
    durationMinutes: 240,
    minPrice: 4000,
    maxPrice: 5000,
    priceLabel: "₱4,000 - ₱5,000",
    featured: true
  }),
  service("Color and Foils", "Full Bleach Vivids", {
    description: "A transformation-oriented bleach and vivid color service with range pricing.",
    durationMinutes: 300,
    minPrice: 5000,
    maxPrice: 7000,
    priceLabel: "₱5,000 - ₱7,000",
    featured: true
  }),
  service("Color and Foils", "Foilayage", {
    description: "A foil-assisted balayage look for clients wanting lift and dimension in one color visit.",
    durationMinutes: 240,
    price: 3500
  }),
  service("Color and Foils", "Peek-a-Boo", {
    description: "A creative hidden-color service for a more playful and customizable result.",
    durationMinutes: 180,
    price: 4000
  }),
  service("Color and Foils", "Traditional Highlights", {
    description: "A classic highlighting service for brightness and dimension through the hair.",
    durationMinutes: 180,
    price: 3000
  }),

  service("Hair Treatments", "Brazilian Blowout", {
    description: "A smoothing treatment for clients wanting softer, glossier, and more manageable hair.",
    durationMinutes: 120,
    price: 1500
  }),
  service("Hair Treatments", "Botox", {
    description: "A restorative treatment service aimed at softness, shine, and manageability.",
    durationMinutes: 120,
    price: 2000
  }),
  service("Hair Treatments", "Reborn", {
    description: "A practical hair treatment appointment for clients looking to reset dry or stressed hair.",
    durationMinutes: 90,
    price: 1000
  }),
  service("Hair Treatments", "Hairspa", {
    description: "A salon treatment focused on relaxation, softness, and basic hair maintenance.",
    durationMinutes: 90,
    price: 1000
  }),
  service("Hair Treatments", "Japanese Scalp Treatment", {
    description: "A premium scalp-focused service designed for deeper care and a calmer treatment experience.",
    durationMinutes: 90,
    price: 3000,
    featured: true
  }),

  service("Protein Straight Bond", "Short", {
    description: "Protein straight bond pricing for short hair with a transparent range.",
    durationMinutes: 180,
    minPrice: 3000,
    maxPrice: 4000,
    priceLabel: "₱3,000 - ₱4,000"
  }),
  service("Protein Straight Bond", "Medium", {
    description: "Length-based protein straight bond pricing for medium hair.",
    durationMinutes: 210,
    minPrice: 4500,
    maxPrice: 5500,
    priceLabel: "₱4,500 - ₱5,500"
  }),
  service("Protein Straight Bond", "Long", {
    description: "Protein straight bond range pricing for long hair appointments.",
    durationMinutes: 240,
    minPrice: 6000,
    maxPrice: 7000,
    priceLabel: "₱6,000 - ₱7,000"
  }),
  service("Protein Straight Bond", "Extra Long", {
    description: "Extra-long hair straight bond pricing starts at the listed rate and may vary with scope.",
    durationMinutes: 270,
    minPrice: 8000,
    isStartingPrice: true,
    priceLabel: "Starts at ₱8,000"
  }),

  service("Perming", "Korean Airperm", {
    description: "A modern perming option for softer movement and a more styled finish.",
    durationMinutes: 210,
    price: 4000
  }),
  service("Perming", "Traditional Perm", {
    description: "A classic perming service for clients who want more structure and lasting shape.",
    durationMinutes: 180,
    price: 3000
  }),

  service("Drip Services", "Hayami Drip", {
    description:
      "All-in-one Gluta Drip for glowing skin, slimming, detox, and stress relief — total wellness in every drop.",
    durationMinutes: 60,
    price: 1500,
    featured: true,
    packages: [pkg("4+1", 6000), pkg("10+2", 15000)]
  }),
  service("Drip Services", "Korean Beauty Drip", {
    description:
      "Infused with powerful antioxidants and Korean glutathione for poreless, youthful, and glowing skin.",
    durationMinutes: 60,
    price: 1000,
    packages: [pkg("4+1", 4000), pkg("10+2", 10000)]
  }),
  service("Drip Services", "Glutanex w/ Premium Snow White", {
    description:
      "Cocktail of the best whitening, anti-aging, and immuno boosters, added with a high dosage of glutathione.",
    durationMinutes: 60,
    price: 1900,
    packages: [pkg("4+1", 7600), pkg("10+2", 19000)]
  }),
  service("Drip Services", "Cinderella Drip", {
    description:
      "Cocktail of the best whitening, anti-aging, and immuno boosters, added with a high dosage of glutathione.",
    durationMinutes: 60,
    price: 1500,
    packages: [pkg("4+1", 6000), pkg("10+2", 15000)]
  }),
  service("Drip Services", "Fountain of Youth", {
    description:
      "An anti-aging IV infusion therapy that will help protect your skin from UV damage, wrinkles, toxins, and dryness.",
    durationMinutes: 60,
    price: 1100,
    packages: [pkg("4+1", 4400), pkg("10+2", 11000)]
  }),
  service("Drip Services", "Signature Drip", {
    description:
      "The fast whitening injection that boosts collagen production and helps retain the elasticity of the skin.",
    durationMinutes: 60,
    price: 1200,
    packages: [pkg("4+1", 4800), pkg("10+2", 12000)]
  }),
  service("Drip Services", "Korean Slimming Drip", {
    description: "The effective weight loss IV, as used in leading Korean clinics.",
    durationMinutes: 60,
    price: 1200,
    packages: [pkg("4+1", 4800), pkg("10+2", 12000)]
  }),
  service("Drip Services", "Korean Premium IV Push", {
    description: "A concentrated beauty and wellness boost delivered fast and effectively.",
    durationMinutes: 40,
    price: 899,
    packages: [pkg("4+1", 3600), pkg("10+2", 8990)]
  }),
  service("Drip Services", "Gluta Glow IV Push", {
    description: "Enriched with whitening + anti-aging agents for more radiant skin, double power dose.",
    durationMinutes: 35,
    price: 599,
    packages: [pkg("4+1", 2400), pkg("10+2", 5990)]
  }),

  service("Doctor’s Procedure", "Skin Rejuve + Exosomes", {
    description: "A doctor-led promo combining skin rejuvenation support and exosome-based treatment planning.",
    durationMinutes: 90,
    regularPrice: 15000,
    promoPrice: 8000,
    isPromo: true,
    requiresConsultation: true,
    featured: true
  }),
  service("Doctor’s Procedure", "Hiko Threads + Alartox", {
    description: "A bundled doctor’s procedure promo for lift-focused and toxin-based support.",
    durationMinutes: 90,
    regularPrice: 25000,
    promoPrice: 15000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Sweatox + Diode", {
    description: "A combo doctor-led promo pairing sweat-targeted treatment with diode support.",
    durationMinutes: 90,
    regularPrice: 22000,
    promoPrice: 10000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "PRP", {
    description: "A doctor-administered PRP treatment available at promo pricing.",
    durationMinutes: 75,
    regularPrice: 10000,
    promoPrice: 5000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "PRP + Exosomes", {
    description: "A combined PRP and exosome procedure for clients pursuing a stronger regeneration plan.",
    durationMinutes: 90,
    regularPrice: 20000,
    promoPrice: 8000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Lip Fillers", {
    description: "Doctor-led lip filler procedure with promotional pricing support.",
    durationMinutes: 60,
    regularPrice: 15000,
    promoPrice: 10000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Chin Fillers", {
    description: "Doctor-led chin filler procedure with promo pricing for contour-focused clients.",
    durationMinutes: 60,
    regularPrice: 10000,
    promoPrice: 8000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Traptox", {
    description: "Doctor-led traptox procedure offered at a reduced promo rate.",
    durationMinutes: 60,
    regularPrice: 20000,
    promoPrice: 15000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Rejuran", {
    description: "A premium doctor-led skin renewal procedure with promotional pricing.",
    durationMinutes: 75,
    regularPrice: 30000,
    promoPrice: 15000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Full Face Botox", {
    description: "A doctor-led full-face Botox promo service requiring prior consultation.",
    durationMinutes: 60,
    regularPrice: 30000,
    promoPrice: 15000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Spider Veins", {
    description: "A targeted doctor’s procedure for spider veins with promotional pricing.",
    durationMinutes: 45,
    regularPrice: 2500,
    promoPrice: 2000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Jaxtox + HIFU", {
    description: "A bundled doctor-led aesthetic promo combining toxin support and HIFU.",
    durationMinutes: 90,
    regularPrice: 25000,
    promoPrice: 15000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Barbie Arms + Mesolipo", {
    description: "A body-contouring doctor’s procedure promo for the arms with mesolipo support.",
    durationMinutes: 90,
    regularPrice: 25000,
    promoPrice: 15000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Barbie Legs + Mesolipo", {
    description: "A doctor-led body-contouring promo for leg-focused mesolipo treatment plans.",
    durationMinutes: 90,
    regularPrice: 30000,
    promoPrice: 15000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Vaine Slim 3-Month Plan with FREE RF & Emsculpt Every Shot", {
    description: "A premium multi-month slimming plan with added RF and Emsculpt support on every shot.",
    durationMinutes: 90,
    regularPrice: 200000,
    promoPrice: 100000,
    isPromo: true,
    isPackage: true,
    requiresConsultation: true,
    featured: true
  }),
  service("Doctor’s Procedure", "Vaine Slim 1 Shot", {
    description: "A single-session slimming option under the Vaine Slim plan.",
    durationMinutes: 60,
    promoPrice: 10000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Skinpen Package 3+3", {
    description: "A Skinpen package plan with bundled sessions and promotional pricing.",
    durationMinutes: 75,
    regularPrice: 60000,
    promoPrice: 30000,
    isPromo: true,
    isPackage: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Skinpen 1 Session", {
    description: "A single Skinpen session under the doctor’s procedure menu.",
    durationMinutes: 75,
    promoPrice: 10000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Bi-Dens 3 Sessions", {
    description: "A premium doctor-led three-session Bi-Dens package with promo pricing.",
    durationMinutes: 75,
    regularPrice: 105000,
    promoPrice: 75000,
    isPromo: true,
    isPackage: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Bi-Dens 1 Session", {
    description: "A single-session Bi-Dens treatment offered at the listed promo rate.",
    durationMinutes: 75,
    promoPrice: 35000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Restructurer 1 Session", {
    description: "A doctor-led restructurer session with regular and promotional pricing.",
    durationMinutes: 60,
    regularPrice: 15000,
    promoPrice: 10000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Restructurer Add-on w/ Skinpen", {
    description: "An add-on restructurer option for clients already booking Skinpen.",
    durationMinutes: 20,
    promoPrice: 2000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Exo-Skin 3 Sessions", {
    description: "A three-session Exo-Skin plan with premium promo pricing.",
    durationMinutes: 75,
    regularPrice: 105000,
    promoPrice: 75000,
    isPromo: true,
    isPackage: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Exo-Skin Add-on w/ Skinpen", {
    description: "An Exo-Skin add-on tailored for clients booking Skinpen in the same plan.",
    durationMinutes: 20,
    promoPrice: 2000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Exo-Skin + PRP", {
    description: "A combined regenerative treatment plan with regular and promo pricing.",
    durationMinutes: 75,
    regularPrice: 15000,
    promoPrice: 12000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Face Nade + Firming", {
    description: "A bundled face-focused doctor’s procedure for contour support and firming.",
    durationMinutes: 75,
    regularPrice: 20000,
    promoPrice: 15000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Face Nade", {
    description: "A standalone Face Nade procedure available at the listed promo rate.",
    durationMinutes: 60,
    promoPrice: 10000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Firming", {
    description: "A firming-focused procedure within the doctor’s treatment menu.",
    durationMinutes: 60,
    promoPrice: 10000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "ME Line Prep + ID", {
    description: "A paired doctor-led treatment with prep and ID at a discounted promo rate.",
    durationMinutes: 75,
    regularPrice: 16000,
    promoPrice: 10000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "Prep", {
    description: "A prep-stage treatment in the doctor’s procedure lineup.",
    durationMinutes: 45,
    promoPrice: 8000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "ID", {
    description: "An ID-stage treatment option within the doctor’s procedure menu.",
    durationMinutes: 45,
    promoPrice: 8000,
    isPromo: true,
    requiresConsultation: true
  }),
  service("Doctor’s Procedure", "DNA PEPT-HA", {
    description: "A doctor-led treatment with peptide and HA support at a promo rate.",
    durationMinutes: 45,
    regularPrice: 8000,
    promoPrice: 5000,
    isPromo: true,
    requiresConsultation: true
  })
];

export const featuredServices = serviceMenu.filter((item) => item.featured).slice(0, 8);

export function getCategoryBySlug(slug: string) {
  return serviceCategories.find((category) => category.slug === slug);
}

export function getServicesByCategorySlug(slug: string) {
  return serviceMenu.filter((item) => item.categorySlug === slug);
}

export function getServiceBySlug(slug: string) {
  return serviceMenu.find((item) => item.slug === slug);
}

export function getServiceDisplayPrice(serviceItem: ServiceSeed) {
  if (serviceItem.genderPricing?.female || serviceItem.genderPricing?.male) {
    const female = serviceItem.genderPricing.female ? `Female ₱${serviceItem.genderPricing.female}` : null;
    const male = serviceItem.genderPricing.male ? `Male ₱${serviceItem.genderPricing.male}` : null;
    return [female, male].filter(Boolean).join(" / ");
  }

  if (serviceItem.promoPrice && serviceItem.regularPrice) {
    return `Regular ₱${serviceItem.regularPrice.toLocaleString()} / Promo ₱${serviceItem.promoPrice.toLocaleString()}`;
  }

  if (serviceItem.priceLabel) {
    return serviceItem.priceLabel;
  }

  if (serviceItem.minPrice && serviceItem.maxPrice) {
    return `₱${serviceItem.minPrice.toLocaleString()} - ₱${serviceItem.maxPrice.toLocaleString()}`;
  }

  if (serviceItem.price) {
    return `₱${serviceItem.price.toLocaleString()}`;
  }

  if (serviceItem.promoPrice) {
    return `Promo ₱${serviceItem.promoPrice.toLocaleString()}`;
  }

  return "Consultation required";
}
