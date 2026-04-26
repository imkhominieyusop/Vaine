export const serviceCategoryNames = [
  "Facial Services",
  "SPMU",
  "Soprano Diode",
  "Skin Rejuvenation",
  "Ultraformer HIFU",
  "Exilift",
  "RF & Cavitation",
  "Pico Bright Laser",
  "Other Services",
  "Carbon Laser Facial Peel",
  "Hand & Foot Care",
  "Japan Nail Extension",
  "Lash",
  "Extensions",
  "Brows",
  "Waxing",
  "Massage & Wellness",
  "Hair Services",
  "Regular Rebond",
  "L’Oréal Xtenso Rebond",
  "Freelance Services",
  "Color and Foils",
  "Hair Treatments",
  "Protein Straight Bond",
  "Perming",
  "Drip Services",
  "Doctor’s Procedure"
] as const;

export type ServiceCategoryName = (typeof serviceCategoryNames)[number];

export const bookingStatuses = [
  "New",
  "Confirmed",
  "Rescheduled",
  "Completed",
  "Cancelled",
  "No-show"
] as const;

export type BookingStatus = (typeof bookingStatuses)[number];

export const leadStatuses = [
  "New Lead",
  "Contacted",
  "Booked",
  "No Response",
  "Follow-up",
  "Won",
  "Lost"
] as const;

export type LeadStatus = (typeof leadStatuses)[number];

export const paymentMethods = ["Cash", "Credit Card", "Debit Card", "GCash", "Maya", "Bank Transfer"] as const;

export type PaymentMethod = (typeof paymentMethods)[number];

export const posSaleStatuses = ["completed", "voided", "refunded"] as const;

export type PosSaleStatus = (typeof posSaleStatuses)[number];

export const posLineItemTypes = ["service", "product"] as const;

export type PosLineItemType = (typeof posLineItemTypes)[number];

export const inventoryMovementTypes = ["restock", "sale", "adjustment", "waste"] as const;

export type InventoryMovementType = (typeof inventoryMovementTypes)[number];

export const roles = ["admin", "staff"] as const;

export type Role = (typeof roles)[number];

export type GenderPricing = {
  female?: number;
  male?: number;
};

export type ServicePackageSeed = {
  name: string;
  packageType: string;
  packagePrice?: number | null;
  regularPrice?: number | null;
  promoPrice?: number | null;
  description?: string;
  sessionsPaid?: number | null;
  sessionsBonus?: number | null;
};

export type ServiceSeed = {
  slug: string;
  categorySlug: string;
  categoryName: ServiceCategoryName;
  name: string;
  description: string;
  durationMinutes: number;
  imageUrl?: string;
  price?: number | null;
  regularPrice?: number | null;
  promoPrice?: number | null;
  minPrice?: number | null;
  maxPrice?: number | null;
  priceLabel?: string | null;
  genderPricing?: GenderPricing | null;
  isPackage?: boolean;
  isPromo?: boolean;
  isStartingPrice?: boolean;
  isActive?: boolean;
  requiresConsultation?: boolean;
  featured?: boolean;
  packages?: ServicePackageSeed[];
};

export type ServiceCategorySeed = {
  name: ServiceCategoryName;
  slug: string;
  description: string;
  shortDescription: string;
  heroTitle: string;
  heroDescription: string;
  imageUrl: string;
  sortOrder: number;
};

export type BusinessHours = {
  day: string;
  hours: string;
};

export type StaffMember = {
  id: string;
  fullName: string;
  title: string;
  email: string;
  phone: string;
  bio: string;
  avatarUrl?: string;
  color: string;
  isActive: boolean;
  specialties: string[];
};

export type DemoClient = {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  birthday?: string | null;
  notes?: string | null;
  tags: string[];
  lastVisit?: string | null;
  nextAppointment?: string | null;
};

export type DemoAppointment = {
  id: string;
  clientId: string;
  clientName: string;
  serviceName: string;
  categoryName: ServiceCategoryName;
  staffId?: string | null;
  staffName: string;
  appointmentDate: string;
  appointmentTime: string;
  durationMinutes: number;
  status: BookingStatus;
  notes?: string | null;
  paymentMethod: PaymentMethod;
};

export type DemoLead = {
  id: string;
  clientId?: string | null;
  clientName: string;
  source: string;
  serviceInterest: string;
  status: LeadStatus;
  notes?: string | null;
  followUpDate?: string | null;
};

export type DemoTreatmentRecord = {
  id: string;
  clientId: string;
  clientName: string;
  serviceName: string;
  staffId?: string | null;
  staffName: string;
  treatmentDate: string;
  beforeNotes: string;
  afterNotes: string;
  productsUsed: string[];
  recommendations: string;
  followUpDate?: string | null;
};

export type GalleryPlaceholder = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  imageUrl: string;
};

export type TestimonialPlaceholder = {
  id: string;
  name: string;
  treatment: string;
  quote: string;
};

export type OverviewMetric = {
  label: string;
  value: string;
  note: string;
};

export type InventoryItem = {
  id: string;
  sku: string;
  name: string;
  category: string;
  description?: string | null;
  unit: string;
  supplierName?: string | null;
  quantityInStock: number;
  reorderLevel: number;
  costPrice: number;
  sellingPrice: number;
  isActive: boolean;
  lastRestockedAt?: string | null;
  stockStatus: "In stock" | "Low stock" | "Out of stock";
};

export type InventoryMovement = {
  id: string;
  inventoryItemId: string;
  itemName: string;
  movementType: InventoryMovementType;
  quantityChange: number;
  resultingQuantity: number;
  notes?: string | null;
  createdAt: string;
};

export type PosSaleLineItem = {
  itemType: PosLineItemType;
  referenceId: string;
  itemName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
};

export type PosSaleRecord = {
  id: string;
  saleNumber: string;
  clientId?: string | null;
  clientName: string;
  cashierName: string;
  paymentMethod: PaymentMethod;
  status: PosSaleStatus;
  subtotal: number;
  discountAmount: number;
  totalAmount: number;
  notes?: string | null;
  createdAt: string;
  items: PosSaleLineItem[];
};
