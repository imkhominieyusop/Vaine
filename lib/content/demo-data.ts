import type {
  DemoAppointment,
  DemoClient,
  DemoLead,
  DemoTreatmentRecord,
  InventoryItem,
  InventoryMovement,
  PosSaleRecord,
  StaffMember
} from "@/lib/types";

export const demoStaff: StaffMember[] = [
  {
    id: "staff-ava",
    fullName: "Ava Dela Cruz",
    title: "Senior Aesthetic Therapist",
    email: "ava@vaine.local",
    phone: "09170000001",
    bio: "Handles premium facials, diode packages, and skin rejuvenation plans.",
    color: "from-amber-200 to-rose-200",
    isActive: true,
    specialties: ["Facial Services", "Skin Rejuvenation", "Soprano Diode"],
    avatarUrl: "/images/vaine/vaine-facial-treatment-closeup.jpg"
  },
  {
    id: "staff-mika",
    fullName: "Mika Santos",
    title: "Beauty Specialist",
    email: "mika@vaine.local",
    phone: "09170000002",
    bio: "Focuses on lashes, brows, hand and foot care, and beauty finishing services.",
    color: "from-pink-200 to-orange-100",
    isActive: true,
    specialties: ["Lash", "Extensions", "Brows", "Hand & Foot Care", "Japan Nail Extension"],
    avatarUrl: "/images/vaine/vaine-team-photo.jpg"
  },
  {
    id: "staff-lyra",
    fullName: "Lyra Mendez",
    title: "Hair & Wellness Specialist",
    email: "lyra@vaine.local",
    phone: "09170000003",
    bio: "Supports hair color, rebond, treatments, massage, and wellness sessions.",
    color: "from-stone-200 to-amber-100",
    isActive: true,
    specialties: [
      "Hair Services",
      "Regular Rebond",
      "L’Oréal Xtenso Rebond",
      "Color and Foils",
      "Massage & Wellness"
    ],
    avatarUrl: "/images/vaine/vaine-hair-salon-01.jpg"
  },
  {
    id: "staff-dr-kath",
    fullName: "Dr. Kath",
    title: "Aesthetic Physician",
    email: "drkath@vaine.local",
    phone: "09170000004",
    bio: "Leads consultations and advanced doctor’s procedures, injectables, and treatment planning.",
    color: "from-emerald-100 to-amber-100",
    isActive: true,
    specialties: ["Doctor’s Procedure", "Drip Services", "Ultraformer HIFU"],
    avatarUrl: "/images/vaine/vaine-doctor-kath.jpg"
  }
];

export const demoClients: DemoClient[] = [
  {
    id: "client-1",
    fullName: "Mae Ramos",
    phone: "09171234567",
    email: "mae@example.com",
    birthday: "1994-08-15",
    notes: "Prefers late afternoon appointments and GCash payment.",
    tags: ["VIP", "Facial", "Repeat Client"],
    lastVisit: "2026-04-18",
    nextAppointment: "2026-04-24"
  },
  {
    id: "client-2",
    fullName: "Jessa Villanueva",
    phone: "09174567890",
    email: "jessa@example.com",
    birthday: "1998-11-02",
    notes: "Interested in Korean Beauty Drip package.",
    tags: ["Lead", "Wellness"],
    nextAppointment: "2026-04-25"
  },
  {
    id: "client-3",
    fullName: "Ariane Flores",
    phone: "09179876543",
    email: "ariane@example.com",
    notes: "Requested underarm diode bundle and whitening add-on consultation.",
    tags: ["Laser", "Package"]
  },
  {
    id: "client-4",
    fullName: "Lynette Cruz",
    phone: "09172345678",
    email: "lynette@example.com",
    notes: "Repeat lash extension client.",
    tags: ["Beauty", "Lash"],
    lastVisit: "2026-04-20",
    nextAppointment: "2026-04-28"
  }
];

export const demoAppointments: DemoAppointment[] = [
  {
    id: "appt-1",
    clientId: "client-1",
    clientName: "Mae Ramos",
    serviceName: "Korean Facial",
    categoryName: "Facial Services",
    staffId: "staff-ava",
    staffName: "Ava Dela Cruz",
    appointmentDate: "2026-04-24",
    appointmentTime: "10:00",
    durationMinutes: 60,
    status: "Confirmed",
    notes: "First package redemption.",
    paymentMethod: "GCash"
  },
  {
    id: "appt-2",
    clientId: "client-2",
    clientName: "Jessa Villanueva",
    serviceName: "Korean Beauty Drip",
    categoryName: "Drip Services",
    staffId: "staff-dr-kath",
    staffName: "Dr. Kath",
    appointmentDate: "2026-04-24",
    appointmentTime: "13:30",
    durationMinutes: 60,
    status: "New",
    notes: "Needs confirmation call.",
    paymentMethod: "Bank Transfer"
  },
  {
    id: "appt-3",
    clientId: "client-3",
    clientName: "Ariane Flores",
    serviceName: "Underarm",
    categoryName: "Soprano Diode",
    staffId: "staff-ava",
    staffName: "Ava Dela Cruz",
    appointmentDate: "2026-04-25",
    appointmentTime: "15:00",
    durationMinutes: 30,
    status: "Rescheduled",
    notes: "Moved from 2026-04-23 due to schedule conflict.",
    paymentMethod: "GCash"
  },
  {
    id: "appt-4",
    clientId: "client-4",
    clientName: "Lynette Cruz",
    serviceName: "Wispy",
    categoryName: "Extensions",
    staffId: "staff-mika",
    staffName: "Mika Santos",
    appointmentDate: "2026-04-28",
    appointmentTime: "11:00",
    durationMinutes: 110,
    status: "Confirmed",
    notes: "",
    paymentMethod: "Credit Card"
  }
];

export const demoLeads: DemoLead[] = [
  {
    id: "lead-1",
    clientId: "client-2",
    clientName: "Jessa Villanueva",
    source: "Instagram DM",
    serviceInterest: "Korean Beauty Drip",
    status: "Follow-up",
    notes: "Asked about 10+2 package and best schedule cadence.",
    followUpDate: "2026-04-25"
  },
  {
    id: "lead-2",
    clientName: "Paula Neri",
    source: "Website Booking",
    serviceInterest: "Skin Rejuve + Exosomes",
    status: "Contacted",
    notes: "Needs doctor consultation before booking.",
    followUpDate: "2026-04-24"
  },
  {
    id: "lead-3",
    clientName: "Karen Lopez",
    source: "Walk-in inquiry",
    serviceInterest: "Balayage",
    status: "Booked",
    notes: "Booked trial consult for next week."
  },
  {
    id: "lead-4",
    clientName: "Janelle Bautista",
    source: "Facebook lead ad",
    serviceInterest: "Brow Lamination",
    status: "New Lead",
    notes: "Has not responded yet."
  }
];

export const demoTreatmentRecords: DemoTreatmentRecord[] = [
  {
    id: "tr-1",
    clientId: "client-1",
    clientName: "Mae Ramos",
    serviceName: "Korean Facial",
    staffId: "staff-ava",
    staffName: "Ava Dela Cruz",
    treatmentDate: "2026-04-18",
    beforeNotes: "Mild dryness around cheeks and dullness around T-zone.",
    afterNotes: "Skin looked brighter and more hydrated after treatment.",
    productsUsed: ["Gentle cleanser", "Hydration ampoule", "Calming mask"],
    recommendations: "Hydrating serum nightly and sunscreen daily.",
    followUpDate: "2026-05-02"
  },
  {
    id: "tr-2",
    clientId: "client-4",
    clientName: "Lynette Cruz",
    serviceName: "Volume",
    staffId: "staff-mika",
    staffName: "Mika Santos",
    treatmentDate: "2026-04-20",
    beforeNotes: "Requested a fuller look with medium length.",
    afterNotes: "Volume set completed with soft curl styling.",
    productsUsed: ["Lash primer", "Sensitive adhesive"],
    recommendations: "Avoid getting lashes wet for 24 hours.",
    followUpDate: "2026-05-04"
  },
  {
    id: "tr-3",
    clientId: "client-3",
    clientName: "Ariane Flores",
    serviceName: "Underarm",
    staffId: "staff-ava",
    staffName: "Ava Dela Cruz",
    treatmentDate: "2026-04-10",
    beforeNotes: "Client asked about pigmentation support in addition to hair reduction.",
    afterNotes: "Session completed comfortably; advised whitening add-on discussion next visit.",
    productsUsed: ["Cooling gel", "Post-care serum"],
    recommendations: "Avoid deodorant for 24 hours and follow post-laser care instructions.",
    followUpDate: "2026-05-08"
  }
];

export const demoInventoryItems: InventoryItem[] = [
  {
    id: "inv-1",
    sku: "VAINE-RET-001",
    name: "Vaine Daily Glow Sunscreen",
    category: "Retail",
    description: "Retail SPF product for post-treatment protection and daily skin maintenance.",
    unit: "bottle",
    supplierName: "Glow Clinical Supply",
    quantityInStock: 18,
    reorderLevel: 6,
    costPrice: 280,
    sellingPrice: 450,
    isActive: true,
    lastRestockedAt: "2026-04-20T09:30:00+08:00",
    stockStatus: "In stock"
  },
  {
    id: "inv-2",
    sku: "VAINE-LASH-002",
    name: "Lash Aftercare Foam",
    category: "Retail",
    description: "Recommended aftercare product for lash extension clients.",
    unit: "bottle",
    supplierName: "Beauty Essentials PH",
    quantityInStock: 5,
    reorderLevel: 6,
    costPrice: 180,
    sellingPrice: 320,
    isActive: true,
    lastRestockedAt: "2026-04-16T11:00:00+08:00",
    stockStatus: "Low stock"
  },
  {
    id: "inv-3",
    sku: "VAINE-IV-003",
    name: "Premium IV Line Set",
    category: "Clinic Consumable",
    description: "Consumable used during drip service administration.",
    unit: "set",
    supplierName: "MedCore",
    quantityInStock: 32,
    reorderLevel: 10,
    costPrice: 95,
    sellingPrice: 150,
    isActive: true,
    lastRestockedAt: "2026-04-22T14:15:00+08:00",
    stockStatus: "In stock"
  },
  {
    id: "inv-4",
    sku: "VAINE-BROW-004",
    name: "Brow Growth Serum",
    category: "Retail",
    description: "Retail brow serum sold after brow lamination and shaping services.",
    unit: "tube",
    supplierName: "Beauty Essentials PH",
    quantityInStock: 0,
    reorderLevel: 4,
    costPrice: 250,
    sellingPrice: 399,
    isActive: true,
    lastRestockedAt: "2026-04-10T10:00:00+08:00",
    stockStatus: "Out of stock"
  }
];

export const demoInventoryMovements: InventoryMovement[] = [
  {
    id: "move-1",
    inventoryItemId: "inv-1",
    itemName: "Vaine Daily Glow Sunscreen",
    movementType: "restock",
    quantityChange: 12,
    resultingQuantity: 18,
    notes: "Restocked from Glow Clinical Supply.",
    createdAt: "2026-04-20T09:30:00+08:00"
  },
  {
    id: "move-2",
    inventoryItemId: "inv-2",
    itemName: "Lash Aftercare Foam",
    movementType: "sale",
    quantityChange: -2,
    resultingQuantity: 5,
    notes: "Sold at front desk after lash refill appointments.",
    createdAt: "2026-04-23T15:45:00+08:00"
  },
  {
    id: "move-3",
    inventoryItemId: "inv-4",
    itemName: "Brow Growth Serum",
    movementType: "sale",
    quantityChange: -1,
    resultingQuantity: 0,
    notes: "Last unit sold to a repeat brow client.",
    createdAt: "2026-04-21T17:10:00+08:00"
  }
];

export const demoPosSales: PosSaleRecord[] = [
  {
    id: "sale-1",
    saleNumber: "POS-20260424-001",
    clientId: "client-1",
    clientName: "Mae Ramos",
    cashierName: "Demo Admin",
    paymentMethod: "GCash",
    status: "completed",
    subtotal: 1950,
    discountAmount: 0,
    totalAmount: 1950,
    notes: "Counter checkout after facial and sunscreen purchase.",
    createdAt: "2026-04-24T11:35:00+08:00",
    items: [
      {
        itemType: "service",
        referenceId: "facial-services-korean-facial",
        itemName: "Korean Facial",
        quantity: 1,
        unitPrice: 1500,
        totalPrice: 1500
      },
      {
        itemType: "product",
        referenceId: "inv-1",
        itemName: "Vaine Daily Glow Sunscreen",
        quantity: 1,
        unitPrice: 450,
        totalPrice: 450
      }
    ]
  },
  {
    id: "sale-2",
    saleNumber: "POS-20260423-002",
    clientName: "Walk-in Guest",
    cashierName: "Demo Admin",
    paymentMethod: "Credit Card",
    status: "completed",
    subtotal: 640,
    discountAmount: 20,
    totalAmount: 620,
    notes: "Retail-only checkout.",
    createdAt: "2026-04-23T16:20:00+08:00",
    items: [
      {
        itemType: "product",
        referenceId: "inv-2",
        itemName: "Lash Aftercare Foam",
        quantity: 2,
        unitPrice: 320,
        totalPrice: 640
      }
    ]
  }
];
