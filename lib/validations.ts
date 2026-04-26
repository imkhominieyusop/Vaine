import { z } from "zod";

import {
  bookingStatuses,
  inventoryMovementTypes,
  leadStatuses,
  paymentMethods,
  posLineItemTypes,
  serviceCategoryNames
} from "@/lib/types";

export const bookingSchema = z.object({
  categorySlug: z.string().min(1, "Please choose a category."),
  serviceSlug: z.string().min(1, "Please choose a service."),
  packageType: z.string().optional().nullable(),
  staffId: z.string().optional().nullable(),
  appointmentDate: z.string().min(1, "Please choose a date."),
  appointmentTime: z.string().min(1, "Please choose a time."),
  fullName: z.string().min(2, "Please enter the client name."),
  phone: z.string().min(7, "Please enter a valid phone number."),
  email: z.string().email("Please enter a valid email address."),
  birthday: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
  paymentMethod: z.enum(paymentMethods),
  consentAccepted: z.boolean().refine((value) => value, {
    message: "Consent is required before booking."
  })
});

export const leadSchema = z.object({
  fullName: z.string().min(2, "Please enter the client name."),
  phone: z.string().optional().nullable(),
  email: z.string().email("Please enter a valid email address.").optional().or(z.literal("")),
  serviceInterest: z.string().min(2, "Please choose a service or interest."),
  notes: z.string().optional().nullable(),
  source: z.string().min(2, "Source is required.")
});

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email."),
  password: z.string().min(6, "Password must be at least 6 characters.")
});

export const appointmentUpdateSchema = z.object({
  appointmentId: z.string().min(1),
  status: z.enum(bookingStatuses),
  notes: z.string().optional().nullable(),
  appointmentDate: z.string().optional().nullable(),
  appointmentTime: z.string().optional().nullable()
});

export const leadUpdateSchema = z.object({
  leadId: z.string().min(1),
  status: z.enum(leadStatuses),
  notes: z.string().optional().nullable(),
  followUpDate: z.string().optional().nullable()
});

export const clientUpdateSchema = z.object({
  clientId: z.string().min(1),
  notes: z.string().optional().nullable(),
  tags: z.string().optional().nullable(),
  nextAppointment: z.string().optional().nullable()
});

export const serviceFormSchema = z.object({
  id: z.string().optional(),
  slug: z.string().min(2),
  categorySlug: z.string().min(1),
  name: z.string().min(2),
  description: z.string().min(10),
  durationMinutes: z.coerce.number().min(15),
  price: z.coerce.number().optional().nullable(),
  minPrice: z.coerce.number().optional().nullable(),
  maxPrice: z.coerce.number().optional().nullable(),
  regularPrice: z.coerce.number().optional().nullable(),
  promoPrice: z.coerce.number().optional().nullable(),
  priceLabel: z.string().optional().nullable(),
  requiresConsultation: z.boolean().optional().default(false),
  featured: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true)
});

export const staffFormSchema = z.object({
  id: z.string().optional(),
  fullName: z.string().min(2),
  title: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  bio: z.string().optional().nullable(),
  specialties: z.string().optional().nullable(),
  color: z.string().optional().nullable(),
  isActive: z.boolean().optional().default(true)
});

export const treatmentRecordSchema = z.object({
  id: z.string().optional(),
  clientId: z.string().min(1),
  serviceId: z.string().min(1),
  staffId: z.string().optional().nullable(),
  treatmentDate: z.string().min(1),
  beforeNotes: z.string().min(5),
  afterNotes: z.string().min(5),
  productsUsed: z.string().optional().nullable(),
  recommendations: z.string().min(5),
  followUpDate: z.string().optional().nullable()
});

export const posSaleSchema = z
  .object({
    clientId: z.string().optional().nullable(),
    walkInName: z.string().optional().nullable(),
    paymentMethod: z.enum(paymentMethods),
    discountAmount: z.coerce.number().min(0).default(0),
    notes: z.string().optional().nullable(),
    items: z
      .array(
        z.object({
          itemType: z.enum(posLineItemTypes),
          referenceId: z.string().min(1),
          quantity: z.coerce.number().int().min(1)
        })
      )
      .min(1, "Add at least one item to the sale.")
  })
  .refine((value) => Boolean(value.clientId || value.walkInName?.trim()), {
    message: "Choose a client or enter a walk-in name.",
    path: ["walkInName"]
  });

export const inventoryItemSchema = z.object({
  id: z.string().optional(),
  sku: z.string().min(2),
  name: z.string().min(2),
  category: z.string().min(2),
  description: z.string().optional().nullable(),
  unit: z.string().min(1),
  supplierName: z.string().optional().nullable(),
  quantityInStock: z.coerce.number().int().min(0),
  reorderLevel: z.coerce.number().int().min(0),
  costPrice: z.coerce.number().min(0),
  sellingPrice: z.coerce.number().min(0),
  isActive: z.boolean().optional().default(true)
});

export const inventoryAdjustmentSchema = z.object({
  inventoryItemId: z.string().min(1),
  movementType: z.enum(inventoryMovementTypes),
  quantityChange: z.coerce.number().int().refine((value) => value !== 0, {
    message: "Quantity change cannot be zero."
  }),
  notes: z.string().optional().nullable()
});

export const serviceCategorySchema = z.enum(serviceCategoryNames);

export type BookingFormValues = z.infer<typeof bookingSchema>;
export type LeadFormValues = z.infer<typeof leadSchema>;
export type LoginFormValues = z.infer<typeof loginSchema>;
export type PosSaleFormValues = z.infer<typeof posSaleSchema>;
