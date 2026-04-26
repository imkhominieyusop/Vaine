import {
  demoAppointments,
  demoClients,
  demoInventoryItems,
  demoInventoryMovements,
  demoLeads,
  demoPosSales,
  demoStaff,
  demoTreatmentRecords
} from "@/lib/content/demo-data";
import {
  featuredServices,
  getCategoryBySlug,
  getServicesByCategorySlug,
  serviceCategories,
  serviceMenu
} from "@/lib/content/service-menu";
import { createClient } from "@supabase/supabase-js";

import { env, isGhlConfigured, isSupabaseConfigured, isSupabaseServiceRoleConfigured } from "@/lib/env";
import {
  addTagToContact,
  createAppointment as createGhlAppointment,
  createOpportunity as createGhlOpportunity,
  createOrUpdateContact
} from "@/lib/integrations/gohighlevel";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type {
  BookingStatus,
  DemoAppointment,
  DemoClient,
  DemoLead,
  DemoTreatmentRecord,
  InventoryItem,
  InventoryMovement,
  InventoryMovementType,
  LeadStatus,
  PaymentMethod,
  PosLineItemType,
  PosSaleRecord,
  Role,
  ServiceCategorySeed,
  ServicePackageSeed,
  ServiceSeed,
  StaffMember
} from "@/lib/types";

export type CurrentUserContext = {
  isDemo: boolean;
  user: {
    id: string;
    email: string;
  } | null;
  profile: {
    id?: string;
    fullName: string;
    role: Role;
  } | null;
};

export type BookingPayload = {
  categorySlug: string;
  serviceSlug: string;
  packageType?: string | null;
  staffId?: string | null;
  appointmentDate: string;
  appointmentTime: string;
  fullName: string;
  phone: string;
  email: string;
  birthday?: string | null;
  notes?: string | null;
  paymentMethod: PaymentMethod;
  consentAccepted: boolean;
};

export type LeadPayload = {
  fullName: string;
  phone?: string | null;
  email?: string | null;
  serviceInterest: string;
  notes?: string | null;
  source: string;
};

export type AppointmentFilters = {
  date?: string;
  status?: string;
  service?: string;
  staff?: string;
};

export type AdminOverview = {
  todaysAppointments: number;
  newLeads: number;
  pendingBookings: number;
  completedTreatments: number;
  mostBookedService: string;
  monthlyRevenuePlaceholder: string;
  todaysSales: string;
  lowStockItems: number;
};

function createSupabaseServiceRoleClient() {
  if (!isSupabaseServiceRoleConfigured || !env.supabaseUrl || !env.supabaseServiceRoleKey) {
    return null;
  }

  return createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });
}

export type AppointmentRecord = {
  id: string;
  clientId?: string | null;
  clientName: string;
  clientEmail?: string | null;
  clientPhone?: string | null;
  serviceId?: string | null;
  serviceName: string;
  categoryName: string;
  packageType?: string | null;
  staffId?: string | null;
  staffName: string;
  appointmentDate: string;
  appointmentTime: string;
  durationMinutes: number;
  status: BookingStatus;
  notes?: string | null;
  paymentMethod: string;
  publicReference?: string | null;
};

export type ClientRecord = DemoClient & {
  appointmentHistory: AppointmentRecord[];
  treatmentHistory: DemoTreatmentRecord[];
};

export type LeadRecord = DemoLead & {
  phone?: string | null;
  email?: string | null;
};

export type ReportSeriesItem = {
  label: string;
  value: number;
};

export type InventoryItemInput = {
  id?: string;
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
  isActive?: boolean;
};

export type PosSalePayload = {
  clientId?: string | null;
  walkInName?: string | null;
  paymentMethod: PaymentMethod;
  discountAmount: number;
  notes?: string | null;
  items: Array<{
    itemType: PosLineItemType;
    referenceId: string;
    quantity: number;
  }>;
};

export type InventoryAdjustmentPayload = {
  inventoryItemId: string;
  movementType: InventoryMovementType;
  quantityChange: number;
  notes?: string | null;
};

const clinicDateFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Manila",
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
});

function generatePublicReference() {
  return `VAINE-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}

function getClinicDateString(date = new Date()) {
  const year = clinicDateFormatter.formatToParts(date).find((part) => part.type === "year")?.value ?? "0000";
  const month = clinicDateFormatter.formatToParts(date).find((part) => part.type === "month")?.value ?? "01";
  const day = clinicDateFormatter.formatToParts(date).find((part) => part.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
}

function getRecentClinicMonths(count: number) {
  return Array.from({ length: count }, (_, index) => {
    const monthDate = new Date();
    monthDate.setDate(1);
    monthDate.setMonth(monthDate.getMonth() - (count - index - 1));
    return getClinicDateString(monthDate).slice(0, 7);
  });
}

function generateSaleNumber() {
  return `POS-${getClinicDateString().replace(/-/g, "")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

function addMinutes(time: string, minutesToAdd: number) {
  const [hours, minutes] = time.split(":").map((value) => Number.parseInt(value, 10));
  const total = hours * 60 + minutes + minutesToAdd;
  const nextHours = Math.floor(total / 60)
    .toString()
    .padStart(2, "0");
  const nextMinutes = (total % 60).toString().padStart(2, "0");
  return `${nextHours}:${nextMinutes}`;
}

function getInventoryStockStatus(quantityInStock: number, reorderLevel: number): InventoryItem["stockStatus"] {
  if (quantityInStock <= 0) return "Out of stock";
  if (quantityInStock <= reorderLevel) return "Low stock";
  return "In stock";
}

function getDurationByServiceSlug(serviceSlug: string) {
  return serviceMenu.find((item) => item.slug === serviceSlug)?.durationMinutes ?? 60;
}

function getServiceBySlug(serviceSlug: string) {
  return serviceMenu.find((item) => item.slug === serviceSlug) ?? null;
}

function getPackageForService(serviceSlug: string, packageType?: string | null): ServicePackageSeed | null {
  if (!packageType) return null;
  return getServiceBySlug(serviceSlug)?.packages?.find((item) => item.packageType === packageType) ?? null;
}

function normalizeDemoAppointments(items: DemoAppointment[]): AppointmentRecord[] {
  return items.map((item) => ({
    id: item.id,
    clientId: item.clientId,
    clientName: item.clientName,
    serviceName: item.serviceName,
    categoryName: item.categoryName,
    staffId: item.staffId,
    staffName: item.staffName,
    appointmentDate: item.appointmentDate,
    appointmentTime: item.appointmentTime,
    durationMinutes: item.durationMinutes,
    status: item.status,
    notes: item.notes,
    paymentMethod: item.paymentMethod
  }));
}

function normalizeInventoryItems(items: InventoryItem[]) {
  return items.map((item) => ({
    ...item,
    stockStatus: getInventoryStockStatus(item.quantityInStock, item.reorderLevel)
  }));
}

function filterAppointments(items: AppointmentRecord[], filters: AppointmentFilters) {
  return items.filter((item) => {
    if (filters.date && item.appointmentDate !== filters.date) return false;
    if (filters.status && item.status !== filters.status) return false;
    if (filters.service && item.serviceName !== filters.service) return false;
    if (filters.staff && item.staffName !== filters.staff) return false;
    return true;
  });
}

export async function getCurrentUserContext(): Promise<CurrentUserContext> {
  if (!isSupabaseConfigured) {
    return {
      isDemo: true,
      user: { id: "demo-admin", email: "demo@vaine.local" },
      profile: { fullName: "Demo Admin", role: "admin" }
    };
  }

  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return { isDemo: true, user: null, profile: null };
  }

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) {
    return { isDemo: false, user: null, profile: null };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, full_name, role")
    .eq("id", user.id)
    .maybeSingle();

  return {
    isDemo: false,
    user: { id: user.id, email: user.email ?? "" },
    profile: {
      id: profile?.id,
      fullName: profile?.full_name ?? user.user_metadata.full_name ?? user.email ?? "Vaine User",
      role: (profile?.role ?? user.user_metadata.role ?? "staff") as Role
    }
  };
}

export async function getServiceCatalog() {
  if (!isSupabaseConfigured) {
    return {
      categories: serviceCategories,
      services: serviceMenu,
      featured: featuredServices,
      isDemo: true
    };
  }

  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return {
      categories: serviceCategories,
      services: serviceMenu,
      featured: featuredServices,
      isDemo: true
    };
  }

  const [{ data: categoryRows }, { data: serviceRows }, { data: packageRows }] = await Promise.all([
    supabase.from("service_categories").select("*").order("sort_order"),
    supabase.from("services").select("*").eq("is_active", true).order("name"),
    supabase.from("service_packages").select("*").eq("is_active", true).order("package_type")
  ]);

  if (!categoryRows || !serviceRows) {
    return {
      categories: serviceCategories,
      services: serviceMenu,
      featured: featuredServices,
      isDemo: true
    };
  }

  const categories: ServiceCategorySeed[] = categoryRows.map((row: any) => ({
    name: row.name,
    slug: row.slug,
    description: row.description,
    shortDescription: row.short_description,
    heroTitle: row.hero_title,
    heroDescription: row.hero_description,
    imageUrl: row.image_url,
    sortOrder: row.sort_order
  }));

  const packagesByServiceId = new Map<string, ServicePackageSeed[]>();

  (packageRows ?? []).forEach((row: any) => {
    const current = packagesByServiceId.get(row.service_id) ?? [];
    current.push({
      name: row.name,
      packageType: row.package_type,
      packagePrice: row.package_price,
      regularPrice: row.regular_price,
      promoPrice: row.promo_price,
      description: row.description,
      sessionsPaid: row.sessions_paid,
      sessionsBonus: row.sessions_bonus
    });
    packagesByServiceId.set(row.service_id, current);
  });

  const services: ServiceSeed[] = serviceRows.map((row: any) => {
    const category = categories.find((item) => item.slug === row.category_slug) ?? getCategoryBySlug(row.category_slug);

    return {
      slug: row.slug,
      categorySlug: row.category_slug,
      categoryName: category?.name ?? "Facial Services",
      name: row.name,
      description: row.description,
      durationMinutes: row.duration_minutes ?? 60,
      imageUrl: row.image_url ?? undefined,
      price: row.price,
      regularPrice: row.regular_price,
      promoPrice: row.promo_price,
      minPrice: row.min_price,
      maxPrice: row.max_price,
      priceLabel: row.price_label,
      genderPricing: row.gender_pricing ?? null,
      isPackage: row.is_package,
      isPromo: row.is_promo,
      isStartingPrice: row.is_starting_price,
      isActive: row.is_active,
      requiresConsultation: row.requires_consultation,
      featured: row.featured,
      packages: packagesByServiceId.get(row.id) ?? []
    };
  });

  return {
    categories,
    services,
    featured: services.filter((item) => item.featured).slice(0, 8),
    isDemo: false
  };
}

export async function getServiceCategoryPageData(slug: string) {
  const catalog = await getServiceCatalog();
  const category = catalog.categories.find((item) => item.slug === slug) ?? getCategoryBySlug(slug);
  const services = catalog.services.filter((item) => item.categorySlug === slug);

  return {
    category,
    services,
    relatedCategories: catalog.categories.filter((item) => item.slug !== slug).slice(0, 3)
  };
}

export async function getServiceDetailPageData(categorySlug: string, serviceSlug: string) {
  const catalog = await getServiceCatalog();
  const category = catalog.categories.find((item) => item.slug === categorySlug) ?? getCategoryBySlug(categorySlug);
  const service = catalog.services.find((item) => item.categorySlug === categorySlug && item.slug === serviceSlug) ?? null;

  return {
    category,
    service,
    relatedServices: catalog.services
      .filter((item) => item.categorySlug === categorySlug && item.slug !== serviceSlug)
      .slice(0, 3),
    relatedCategories: catalog.categories.filter((item) => item.slug !== categorySlug).slice(0, 3)
  };
}

export async function getStaffList() {
  if (!isSupabaseConfigured) {
    return { staff: demoStaff, isDemo: true };
  }

  const supabase = createSupabaseServiceRoleClient() ?? (await createSupabaseServerClient());

  if (!supabase) {
    return { staff: demoStaff, isDemo: true };
  }

  const [{ data: staffRows, error: staffError }, { data: staffServiceRows }, { data: serviceRows }] = await Promise.all([
    supabase.from("staff").select("*").eq("is_active", true).order("full_name"),
    supabase.from("staff_services").select("staff_id, service_id"),
    supabase.from("services").select("id, name")
  ]);

  if (staffError) {
    console.error("Unable to load staff list:", staffError.message);
    return { staff: demoStaff, isDemo: true };
  }

  const serviceNameById = new Map<string, string>((serviceRows ?? []).map((item: any) => [item.id, item.name]));
  const specialtiesByStaffId = new Map<string, string[]>();

  (staffServiceRows ?? []).forEach((item: any) => {
    const current = specialtiesByStaffId.get(item.staff_id) ?? [];
    const serviceName = serviceNameById.get(item.service_id);
    if (serviceName && !current.includes(serviceName)) {
      current.push(serviceName);
    }
    specialtiesByStaffId.set(item.staff_id, current);
  });

  const staff: StaffMember[] = staffRows.map((row: any, index: number) => ({
    id: row.id,
    fullName: row.full_name,
    title: row.title,
    email: row.email,
    phone: row.phone,
    bio: row.bio ?? "",
    avatarUrl: row.avatar_url ?? undefined,
    color: row.color ?? demoStaff[index % demoStaff.length].color,
    isActive: row.is_active,
    specialties: specialtiesByStaffId.get(row.id) ?? row.specialties ?? []
  }));

  return { staff, isDemo: false };
}

export async function getAvailableTimeSlots(date: string) {
  const slots: string[] = [];
  for (let hour = 9; hour < 19; hour += 1) {
    slots.push(`${hour.toString().padStart(2, "0")}:00`);
    slots.push(`${hour.toString().padStart(2, "0")}:30`);
  }

  if (!isSupabaseConfigured) {
    return slots;
  }

  const appointments = await getAppointments({ date });
  const taken = new Set(appointments.map((item) => item.appointmentTime));
  return slots.filter((slot) => !taken.has(slot));
}

export async function createBooking(payload: BookingPayload) {
  const selectedService = getServiceBySlug(payload.serviceSlug);
  const selectedPackage = getPackageForService(payload.serviceSlug, payload.packageType);
  const reference = generatePublicReference();

  if (!isSupabaseConfigured) {
    return {
      success: true,
      demo: true,
      reference,
      appointmentId: reference,
      serviceName: selectedService?.name ?? "Selected service",
      packageType: selectedPackage?.packageType ?? null
    };
  }

  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return {
      success: true,
      demo: true,
      reference,
      appointmentId: reference,
      serviceName: selectedService?.name ?? "Selected service",
      packageType: selectedPackage?.packageType ?? null
    };
  }

  const { data: existingClient } = await supabase
    .from("clients")
    .select("id")
    .or(`email.eq.${payload.email},phone.eq.${payload.phone}`)
    .maybeSingle();

  let clientId = existingClient?.id ?? null;

  if (clientId) {
    await supabase
      .from("clients")
      .update({
        full_name: payload.fullName,
        email: payload.email,
        phone: payload.phone,
        birthday: payload.birthday,
        notes: payload.notes,
        preferred_payment_method: payload.paymentMethod
      })
      .eq("id", clientId);
  } else {
    const { data: clientInsert } = await supabase
      .from("clients")
      .insert({
        full_name: payload.fullName,
        email: payload.email,
        phone: payload.phone,
        birthday: payload.birthday,
        notes: payload.notes,
        preferred_payment_method: payload.paymentMethod,
        tags: ["Website Booking"]
      })
      .select("id")
      .single();
    clientId = clientInsert?.id ?? null;
  }

  const { data: serviceRow } = await supabase
    .from("services")
    .select("id, name")
    .eq("slug", payload.serviceSlug)
    .maybeSingle();

  const servicePackageRow = payload.packageType
    ? await supabase
        .from("service_packages")
        .select("id")
        .eq("service_id", serviceRow?.id)
        .eq("package_type", payload.packageType)
        .maybeSingle()
    : null;

  const endTime = addMinutes(payload.appointmentTime, getDurationByServiceSlug(payload.serviceSlug));

  const { data: appointmentInsert } = await supabase
    .from("appointments")
    .insert({
      client_id: clientId,
      service_id: serviceRow?.id,
      service_package_id: servicePackageRow?.data?.id ?? null,
      selected_package_type: payload.packageType,
      staff_id: payload.staffId,
      appointment_date: payload.appointmentDate,
      appointment_time: payload.appointmentTime,
      end_time: endTime,
      status: "New",
      notes: payload.notes,
      concern: payload.notes,
      preferred_payment_method: payload.paymentMethod,
      consent_accepted: payload.consentAccepted,
      public_reference: reference,
      source: "Website Booking"
    })
    .select("id")
    .single();

  await supabase.from("leads").insert({
    client_id: clientId,
    service_id: serviceRow?.id,
    source: "Website Booking",
    status: "Booked",
    notes: payload.notes,
    full_name: payload.fullName,
    phone: payload.phone,
    email: payload.email
  });

  await supabase.from("activity_logs").insert({
    entity_type: "appointment",
    entity_id: appointmentInsert?.id,
    action: "booking_created",
    details: {
      source: "Website Booking",
      service: selectedService?.name,
      packageType: payload.packageType ?? null
    }
  });

  if (isGhlConfigured) {
    try {
      const contactResponse = await createOrUpdateContact({
        fullName: payload.fullName,
        email: payload.email,
        phone: payload.phone,
        tags: ["Website Booking", selectedService?.categoryName ?? "Service Interest", selectedService?.name ?? "Inquiry"]
      });
      const contactId = contactResponse.contact?.id ?? contactResponse.id;

      if (contactId) {
        await addTagToContact(contactId, [
          "Website Booking",
          selectedService?.categoryName ?? "Clinic Service",
          selectedPackage?.packageType ? `Package ${selectedPackage.packageType}` : "Single Session"
        ]);

        const ghlErrors: string[] = [];

        try {
          await createGhlAppointment({
            contactId,
            clientName: payload.fullName,
            serviceName: selectedService?.name ?? serviceRow?.name ?? "Appointment",
            appointmentDate: payload.appointmentDate,
            appointmentTime: payload.appointmentTime,
            durationMinutes: getDurationByServiceSlug(payload.serviceSlug),
            notes: payload.notes
          });
        } catch (error) {
          ghlErrors.push(error instanceof Error ? error.message : "GHL appointment sync failed.");
        }

        try {
          await createGhlOpportunity({
            contactId,
            name: `${payload.fullName} - ${selectedService?.name ?? "Appointment"}`,
            monetaryValue:
              selectedPackage?.packagePrice ??
              selectedService?.promoPrice ??
              selectedService?.price ??
              selectedService?.minPrice ??
              0,
            source: "Website Booking"
          });
        } catch (error) {
          ghlErrors.push(error instanceof Error ? error.message : "GHL opportunity sync failed.");
        }

        await supabase.from("activity_logs").insert({
          entity_type: "appointment",
          entity_id: appointmentInsert?.id,
          action: ghlErrors.length ? "ghl_sync_failed" : "ghl_sync_completed",
          details: {
            source: "Website Booking",
            contactId,
            errors: ghlErrors
          }
        });
      }
    } catch (error) {
      await supabase.from("activity_logs").insert({
        entity_type: "appointment",
        entity_id: appointmentInsert?.id,
        action: "ghl_sync_failed",
        details: {
          source: "Website Booking",
          error: error instanceof Error ? error.message : "Unknown GHL sync error"
        }
      });
      console.error("GoHighLevel booking sync failed.", error);
    }
  } else {
    await supabase.from("activity_logs").insert({
      entity_type: "appointment",
      entity_id: appointmentInsert?.id,
      action: "ghl_sync_skipped",
      details: {
        source: "Website Booking",
        reason: "GoHighLevel credentials are not configured."
      }
    });
  }

  return {
    success: true,
    demo: false,
    reference,
    appointmentId: appointmentInsert?.id ?? reference,
    serviceName: selectedService?.name ?? serviceRow?.name ?? "Selected service",
    packageType: selectedPackage?.packageType ?? null,
    clientId
  };
}

export async function createLeadInquiry(payload: LeadPayload) {
  if (!isSupabaseConfigured) {
    return { success: true, demo: true, leadId: generatePublicReference() };
  }

  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return { success: true, demo: true, leadId: generatePublicReference() };
  }

  const { data } = await supabase
    .from("leads")
    .insert({
      full_name: payload.fullName,
      phone: payload.phone,
      email: payload.email,
      source: payload.source,
      service_interest: payload.serviceInterest,
      status: "New Lead",
      notes: payload.notes
    })
    .select("id")
    .single();

  if (isGhlConfigured) {
    try {
      const contactResponse = await createOrUpdateContact({
        fullName: payload.fullName,
        email: payload.email ?? undefined,
        phone: payload.phone ?? undefined,
        tags: ["Website Lead", payload.serviceInterest]
      });
      const contactId = contactResponse.contact?.id ?? contactResponse.id;

      if (contactId) {
        await addTagToContact(contactId, ["Website Lead", payload.source, payload.serviceInterest]);
        await createGhlOpportunity({
          contactId,
          name: `${payload.fullName} - ${payload.serviceInterest}`,
          source: payload.source
        });
      }
    } catch (error) {
      console.error("GoHighLevel lead sync failed.", error);
    }
  }

  return { success: true, demo: false, leadId: data?.id ?? generatePublicReference() };
}

export async function getAppointments(filters: AppointmentFilters = {}) {
  if (!isSupabaseConfigured) {
    return filterAppointments(normalizeDemoAppointments(demoAppointments), filters);
  }

  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return filterAppointments(normalizeDemoAppointments(demoAppointments), filters);
  }

  let query = supabase
    .from("appointments")
    .select("*")
    .order("appointment_date", { ascending: true })
    .order("appointment_time", { ascending: true });

  if (filters.date) {
    query = query.eq("appointment_date", filters.date);
  }

  if (filters.status) {
    query = query.eq("status", filters.status);
  }

  const { data: appointmentRows } = await query;

  if (!appointmentRows) {
    return filterAppointments(normalizeDemoAppointments(demoAppointments), filters);
  }

  const clientIds = Array.from(new Set(appointmentRows.map((row: any) => row.client_id).filter(Boolean)));
  const serviceIds = Array.from(new Set(appointmentRows.map((row: any) => row.service_id).filter(Boolean)));
  const staffIds = Array.from(new Set(appointmentRows.map((row: any) => row.staff_id).filter(Boolean)));

  const [{ data: clientRows }, { data: serviceRows }, { data: categoryRows }, { data: staffRows }] = await Promise.all([
    clientIds.length ? supabase.from("clients").select("id, full_name, email, phone").in("id", clientIds) : Promise.resolve({ data: [] }),
    serviceIds.length ? supabase.from("services").select("id, name, category_slug, duration_minutes").in("id", serviceIds) : Promise.resolve({ data: [] }),
    supabase.from("service_categories").select("slug, name"),
    staffIds.length ? supabase.from("staff").select("id, full_name").in("id", staffIds) : Promise.resolve({ data: [] })
  ]);

  const clientsById = new Map<string, any>((clientRows ?? []).map((item: any) => [item.id, item]));
  const servicesById = new Map<string, any>((serviceRows ?? []).map((item: any) => [item.id, item]));
  const categoriesBySlug = new Map<string, any>((categoryRows ?? []).map((item: any) => [item.slug, item]));
  const staffById = new Map<string, any>((staffRows ?? []).map((item: any) => [item.id, item]));

  const records: AppointmentRecord[] = appointmentRows.map((row: any) => {
    const client = clientsById.get(row.client_id);
    const service = servicesById.get(row.service_id);
    const category = categoriesBySlug.get(service?.category_slug);
    const staff = staffById.get(row.staff_id);

    return {
      id: row.id,
      clientId: row.client_id,
      clientName: client?.full_name ?? row.guest_name ?? "Guest Client",
      clientEmail: client?.email ?? null,
      clientPhone: client?.phone ?? null,
      serviceId: row.service_id,
      serviceName: service?.name ?? "Service",
      categoryName: category?.name ?? "Category",
      packageType: row.selected_package_type,
      staffId: row.staff_id,
      staffName: staff?.full_name ?? "No preference",
      appointmentDate: row.appointment_date,
      appointmentTime: row.appointment_time,
      durationMinutes: service?.duration_minutes ?? 60,
      status: row.status,
      notes: row.notes,
      paymentMethod: row.preferred_payment_method ?? row.payment_method ?? "GCash",
      publicReference: row.public_reference
    };
  });

  return filterAppointments(records, filters).filter((item) => {
    if (filters.service && item.serviceName !== filters.service) return false;
    if (filters.staff && item.staffName !== filters.staff) return false;
    return true;
  });
}

export async function getAdminOverview() {
  const appointments = await getAppointments();
  const leads = await getLeads();
  const treatmentRecords = await getTreatmentRecords();
  const sales = await getPosSales();
  const inventoryItems = await getInventoryItems();
  const today = getClinicDateString();
  const currentMonth = today.slice(0, 7);

  const serviceCounter = new Map<string, number>();
  appointments.forEach((item) => {
    serviceCounter.set(item.serviceName, (serviceCounter.get(item.serviceName) ?? 0) + 1);
  });

  const mostBookedService =
    [...serviceCounter.entries()].sort((left, right) => right[1] - left[1])[0]?.[0] ?? "No bookings yet";

  const monthlyRevenueEstimate = appointments
    .filter((item) => item.appointmentDate.startsWith(currentMonth))
    .reduce((total, item) => {
      const matchedService = serviceMenu.find((serviceRecord) => serviceRecord.name === item.serviceName);
      return total + (matchedService?.promoPrice ?? matchedService?.price ?? 0);
    }, 0) + sales.filter((item) => item.createdAt.startsWith(currentMonth)).reduce((total, item) => total + item.totalAmount, 0);

  return {
    todaysAppointments: appointments.filter((item) => item.appointmentDate === today).length,
    newLeads: leads.filter((item) => item.status === "New Lead").length,
    pendingBookings: appointments.filter((item) => item.status === "New" || item.status === "Rescheduled").length,
    completedTreatments: treatmentRecords.length,
    mostBookedService,
    monthlyRevenuePlaceholder: `₱${monthlyRevenueEstimate.toLocaleString()}`,
    todaysSales: `₱${sales
      .filter((item) => item.createdAt.startsWith(today))
      .reduce((total, item) => total + item.totalAmount, 0)
      .toLocaleString()}`,
    lowStockItems: inventoryItems.filter((item) => item.stockStatus !== "In stock").length
  } satisfies AdminOverview;
}

export async function getClients(search?: string) {
  if (!isSupabaseConfigured) {
    const appointmentHistory = normalizeDemoAppointments(demoAppointments);
    const treatmentHistory = demoTreatmentRecords;

    return demoClients
      .map((client) => ({
        ...client,
        appointmentHistory: appointmentHistory.filter((item) => item.clientId === client.id),
        treatmentHistory: treatmentHistory.filter((item) => item.clientId === client.id)
      }))
      .filter((client) => {
        if (!search) return true;
        const term = search.toLowerCase();
        return (
          client.fullName.toLowerCase().includes(term) ||
          client.email.toLowerCase().includes(term) ||
          client.phone.includes(term)
        );
      });
  }

  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    const appointmentHistory = normalizeDemoAppointments(demoAppointments);
    const treatmentHistory = demoTreatmentRecords;

    return demoClients
      .map((client) => ({
        ...client,
        appointmentHistory: appointmentHistory.filter((item) => item.clientId === client.id),
        treatmentHistory: treatmentHistory.filter((item) => item.clientId === client.id)
      }))
      .filter((client) => {
        if (!search) return true;
        const term = search.toLowerCase();
        return (
          client.fullName.toLowerCase().includes(term) ||
          client.email.toLowerCase().includes(term) ||
          client.phone.includes(term)
        );
      });
  }

  let query = supabase.from("clients").select("*").order("full_name");

  if (search) {
    query = query.or(`full_name.ilike.%${search}%,email.ilike.%${search}%,phone.ilike.%${search}%`);
  }

  const { data: clientRows } = await query;

  if (!clientRows) {
    return [];
  }

  const clientIds = clientRows.map((item: any) => item.id);
  const [appointments, treatmentRows] = await Promise.all([
    clientIds.length
      ? supabase
          .from("appointments")
          .select("*")
          .in("client_id", clientIds)
          .order("appointment_date", { ascending: false })
      : Promise.resolve({ data: [] }),
    clientIds.length
      ? supabase
          .from("treatment_records")
          .select("*")
          .in("client_id", clientIds)
          .order("treatment_date", { ascending: false })
      : Promise.resolve({ data: [] })
  ]);

  const serviceIds = Array.from(
    new Set([...(appointments.data ?? []).map((item: any) => item.service_id), ...(treatmentRows.data ?? []).map((item: any) => item.service_id)].filter(Boolean))
  );
  const staffIds = Array.from(
    new Set([...(appointments.data ?? []).map((item: any) => item.staff_id), ...(treatmentRows.data ?? []).map((item: any) => item.staff_id)].filter(Boolean))
  );
  const [{ data: serviceRows }, { data: categoryRows }, { data: staffRows }] = await Promise.all([
    serviceIds.length ? supabase.from("services").select("id, name, category_slug, duration_minutes").in("id", serviceIds) : Promise.resolve({ data: [] }),
    supabase.from("service_categories").select("slug, name"),
    staffIds.length ? supabase.from("staff").select("id, full_name").in("id", staffIds) : Promise.resolve({ data: [] })
  ]);

  const servicesById = new Map<string, any>((serviceRows ?? []).map((item: any) => [item.id, item]));
  const categoriesBySlug = new Map<string, any>((categoryRows ?? []).map((item: any) => [item.slug, item]));
  const staffById = new Map<string, any>((staffRows ?? []).map((item: any) => [item.id, item]));

  return clientRows.map((row: any) => {
    const appointmentHistory: AppointmentRecord[] = (appointments.data ?? [])
      .filter((item: any) => item.client_id === row.id)
      .map((item: any) => {
        const service = servicesById.get(item.service_id);
        const category = categoriesBySlug.get(service?.category_slug);
        return {
          id: item.id,
          clientId: row.id,
          clientName: row.full_name,
          clientEmail: row.email,
          clientPhone: row.phone,
          serviceId: item.service_id,
          serviceName: service?.name ?? "Service",
          categoryName: category?.name ?? "Category",
          packageType: item.selected_package_type,
          staffId: item.staff_id,
          staffName: staffById.get(item.staff_id)?.full_name ?? "No preference",
          appointmentDate: item.appointment_date,
          appointmentTime: item.appointment_time,
          durationMinutes: service?.duration_minutes ?? 60,
          status: item.status,
          notes: item.notes,
          paymentMethod: item.preferred_payment_method ?? "GCash",
          publicReference: item.public_reference
        };
      });

    const treatmentHistory: DemoTreatmentRecord[] = (treatmentRows.data ?? [])
      .filter((item: any) => item.client_id === row.id)
      .map((item: any) => ({
        id: item.id,
        clientId: row.id,
        clientName: row.full_name,
        serviceName: servicesById.get(item.service_id)?.name ?? "Service",
        staffId: item.staff_id,
        staffName: staffById.get(item.staff_id)?.full_name ?? "Staff",
        treatmentDate: item.treatment_date,
        beforeNotes: item.before_notes ?? "",
        afterNotes: item.after_notes ?? "",
        productsUsed: item.products_used ?? [],
        recommendations: item.recommendations ?? "",
        followUpDate: item.follow_up_date
      }));

    return {
      id: row.id,
      fullName: row.full_name,
      phone: row.phone,
      email: row.email,
      birthday: row.birthday,
      notes: row.notes,
      tags: row.tags ?? [],
      lastVisit: row.last_visit,
      nextAppointment: row.next_appointment,
      appointmentHistory,
      treatmentHistory
    };
  });
}

export async function getClientById(clientId: string) {
  const clients = await getClients();
  return clients.find((item) => item.id === clientId) ?? null;
}

export async function getLeads(status?: string) {
  if (!isSupabaseConfigured) {
    return demoLeads.filter((item) => (status ? item.status === status : true));
  }

  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return demoLeads.filter((item) => (status ? item.status === status : true));
  }

  let query = supabase.from("leads").select("*").order("created_at", { ascending: false });

  if (status) {
    query = query.eq("status", status);
  }

  const { data } = await query;

  if (!data) {
    return demoLeads.filter((item) => (status ? item.status === status : true));
  }

  return data.map((item: any) => ({
    id: item.id,
    clientId: item.client_id,
    clientName: item.full_name ?? "Lead",
    source: item.source,
    serviceInterest: item.service_interest ?? "Consultation",
    status: item.status as LeadStatus,
    notes: item.notes,
    followUpDate: item.follow_up_date,
    phone: item.phone,
    email: item.email
  })) as LeadRecord[];
}

export async function getTreatmentRecords() {
  if (!isSupabaseConfigured) {
    return demoTreatmentRecords;
  }

  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return demoTreatmentRecords;
  }

  const { data: recordRows } = await supabase
    .from("treatment_records")
    .select("*")
    .order("treatment_date", { ascending: false });

  if (!recordRows) {
    return demoTreatmentRecords;
  }

  const clientIds = Array.from(new Set(recordRows.map((item: any) => item.client_id).filter(Boolean)));
  const serviceIds = Array.from(new Set(recordRows.map((item: any) => item.service_id).filter(Boolean)));
  const staffIds = Array.from(new Set(recordRows.map((item: any) => item.staff_id).filter(Boolean)));

  const [{ data: clientRows }, { data: serviceRows }, { data: staffRows }] = await Promise.all([
    clientIds.length ? supabase.from("clients").select("id, full_name").in("id", clientIds) : Promise.resolve({ data: [] }),
    serviceIds.length ? supabase.from("services").select("id, name").in("id", serviceIds) : Promise.resolve({ data: [] }),
    staffIds.length ? supabase.from("staff").select("id, full_name").in("id", staffIds) : Promise.resolve({ data: [] })
  ]);

  const clientsById = new Map<string, any>((clientRows ?? []).map((item: any) => [item.id, item]));
  const servicesById = new Map<string, any>((serviceRows ?? []).map((item: any) => [item.id, item]));
  const staffById = new Map<string, any>((staffRows ?? []).map((item: any) => [item.id, item]));

  return recordRows.map((item: any) => ({
    id: item.id,
    clientId: item.client_id,
    clientName: clientsById.get(item.client_id)?.full_name ?? "Client",
    serviceName: servicesById.get(item.service_id)?.name ?? "Service",
    staffId: item.staff_id,
    staffName: staffById.get(item.staff_id)?.full_name ?? "Staff",
    treatmentDate: item.treatment_date,
    beforeNotes: item.before_notes ?? "",
    afterNotes: item.after_notes ?? "",
    productsUsed: item.products_used ?? [],
    recommendations: item.recommendations ?? "",
    followUpDate: item.follow_up_date
  }));
}

export async function getInventoryItems(search?: string) {
  const normalizedSearch = search?.trim().toLowerCase();

  if (!isSupabaseConfigured) {
    return normalizeInventoryItems(demoInventoryItems).filter((item) => {
      if (!normalizedSearch) return true;
      return (
        item.name.toLowerCase().includes(normalizedSearch) ||
        item.sku.toLowerCase().includes(normalizedSearch) ||
        item.category.toLowerCase().includes(normalizedSearch)
      );
    });
  }

  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return normalizeInventoryItems(demoInventoryItems);
  }

  let query = supabase.from("inventory_items").select("*").order("name");

  if (normalizedSearch) {
    query = query.or(`name.ilike.%${normalizedSearch}%,sku.ilike.%${normalizedSearch}%,category.ilike.%${normalizedSearch}%`);
  }

  const { data, error } = await query;

  if (error || !data) {
    return normalizeInventoryItems(demoInventoryItems).filter((item) => {
      if (!normalizedSearch) return true;
      return (
        item.name.toLowerCase().includes(normalizedSearch) ||
        item.sku.toLowerCase().includes(normalizedSearch) ||
        item.category.toLowerCase().includes(normalizedSearch)
      );
    });
  }

  return data.map((item: any) => ({
    id: item.id,
    sku: item.sku,
    name: item.name,
    category: item.category,
    description: item.description,
    unit: item.unit,
    supplierName: item.supplier_name,
    quantityInStock: item.quantity_in_stock,
    reorderLevel: item.reorder_level,
    costPrice: Number(item.cost_price ?? 0),
    sellingPrice: Number(item.selling_price ?? 0),
    isActive: item.is_active,
    lastRestockedAt: item.last_restocked_at,
    stockStatus: getInventoryStockStatus(item.quantity_in_stock, item.reorder_level)
  })) as InventoryItem[];
}

export async function getInventoryMovements(limit = 20) {
  if (!isSupabaseConfigured) {
    return demoInventoryMovements.slice(0, limit);
  }

  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return demoInventoryMovements.slice(0, limit);
  }

  const { data: movementRows, error } = await supabase
    .from("inventory_movements")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error || !movementRows) {
    return demoInventoryMovements.slice(0, limit);
  }

  const itemIds = Array.from(new Set(movementRows.map((item: any) => item.inventory_item_id).filter(Boolean)));
  const { data: inventoryRows } = itemIds.length
    ? await supabase.from("inventory_items").select("id, name").in("id", itemIds)
    : { data: [] };

  const itemById = new Map<string, any>((inventoryRows ?? []).map((item: any) => [item.id, item]));

  return movementRows.map((item: any) => ({
    id: item.id,
    inventoryItemId: item.inventory_item_id,
    itemName: itemById.get(item.inventory_item_id)?.name ?? "Inventory item",
    movementType: item.movement_type,
    quantityChange: item.quantity_change,
    resultingQuantity: item.resulting_quantity,
    notes: item.notes,
    createdAt: item.created_at
  })) as InventoryMovement[];
}

export async function getPosSales(limit = 20) {
  if (!isSupabaseConfigured) {
    return demoPosSales.slice(0, limit);
  }

  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return demoPosSales.slice(0, limit);
  }

  const { data: salesRows, error } = await supabase
    .from("pos_sales")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error || !salesRows) {
    return demoPosSales.slice(0, limit);
  }

  const saleIds = salesRows.map((item: any) => item.id);
  const clientIds = Array.from(new Set(salesRows.map((item: any) => item.client_id).filter(Boolean)));
  const cashierIds = Array.from(new Set(salesRows.map((item: any) => item.cashier_profile_id).filter(Boolean)));

  const [{ data: saleItemRows }, { data: clientRows }, { data: cashierRows }] = await Promise.all([
    saleIds.length
      ? supabase.from("pos_sale_items").select("*").in("pos_sale_id", saleIds).order("created_at", { ascending: true })
      : Promise.resolve({ data: [] }),
    clientIds.length ? supabase.from("clients").select("id, full_name").in("id", clientIds) : Promise.resolve({ data: [] }),
    cashierIds.length ? supabase.from("profiles").select("id, full_name").in("id", cashierIds) : Promise.resolve({ data: [] })
  ]);

  const clientsById = new Map<string, any>((clientRows ?? []).map((item: any) => [item.id, item]));
  const cashiersById = new Map<string, any>((cashierRows ?? []).map((item: any) => [item.id, item]));
  const saleItemsBySaleId = new Map<string, any[]>();

  (saleItemRows ?? []).forEach((item: any) => {
    const current = saleItemsBySaleId.get(item.pos_sale_id) ?? [];
    current.push(item);
    saleItemsBySaleId.set(item.pos_sale_id, current);
  });

  return salesRows.map((row: any) => ({
    id: row.id,
    saleNumber: row.sale_number,
    clientId: row.client_id,
    clientName: clientsById.get(row.client_id)?.full_name ?? row.walk_in_name ?? "Walk-in Guest",
    cashierName: cashiersById.get(row.cashier_profile_id)?.full_name ?? "Staff",
    paymentMethod: row.payment_method,
    status: row.status,
    subtotal: Number(row.subtotal ?? 0),
    discountAmount: Number(row.discount_amount ?? 0),
    totalAmount: Number(row.total_amount ?? 0),
    notes: row.notes,
    createdAt: row.created_at,
    items: (saleItemsBySaleId.get(row.id) ?? []).map((item: any) => ({
      itemType: item.line_type,
      referenceId: item.service_id ?? item.inventory_item_id ?? item.id,
      itemName: item.item_name,
      quantity: item.quantity,
      unitPrice: Number(item.unit_price ?? 0),
      totalPrice: Number(item.total_price ?? 0)
    }))
  })) as PosSaleRecord[];
}

export async function getReportsData() {
  const appointments = await getAppointments();
  const leads = await getLeads();
  const staff = await getStaffList();
  const treatmentRecords = await getTreatmentRecords();
  const sales = await getPosSales();
  const inventoryItems = await getInventoryItems();

  const appointmentsByStatus = Array.from(
    appointments.reduce((map, item) => {
      map.set(item.status, (map.get(item.status) ?? 0) + 1);
      return map;
    }, new Map<string, number>())
  ).map(([label, value]) => ({ label, value }));

  const leadsByStatus = Array.from(
    leads.reduce((map, item) => {
      map.set(item.status, (map.get(item.status) ?? 0) + 1);
      return map;
    }, new Map<string, number>())
  ).map(([label, value]) => ({ label, value }));

  const mostBookedServices = Array.from(
    appointments.reduce((map, item) => {
      map.set(item.serviceName, (map.get(item.serviceName) ?? 0) + 1);
      return map;
    }, new Map<string, number>())
  )
    .sort((left, right) => right[1] - left[1])
    .slice(0, 6)
    .map(([label, value]) => ({ label, value }));

  const staffAppointments = staff.staff.map((member) => ({
    label: member.fullName,
    value: appointments.filter((item) => item.staffId === member.id || item.staffName === member.fullName).length
  }));

  const monthlyBookingTrend = getRecentClinicMonths(4).map((month) => ({
    label: month,
    value: appointments.filter((item) => item.appointmentDate.startsWith(month)).length
  }));

  const promoPackageUsage = serviceMenu
    .filter((item) => item.isPromo || item.packages?.length)
    .slice(0, 6)
    .map((item) => ({
      label: item.name,
      value: appointments.filter((appointment) => appointment.serviceName === item.name).length
    }));

  const salesByPaymentMethod = Array.from(
    sales.reduce((map, item) => {
      map.set(item.paymentMethod, (map.get(item.paymentMethod) ?? 0) + item.totalAmount);
      return map;
    }, new Map<string, number>())
  ).map(([label, value]) => ({ label, value }));

  const inventoryByStatus = Array.from(
    inventoryItems.reduce((map, item) => {
      map.set(item.stockStatus, (map.get(item.stockStatus) ?? 0) + 1);
      return map;
    }, new Map<string, number>())
  ).map(([label, value]) => ({ label, value }));

  return {
    appointmentsByStatus,
    leadsByStatus,
    mostBookedServices,
    staffAppointments,
    monthlyBookingTrend,
    promoPackageUsage,
    salesByPaymentMethod,
    inventoryByStatus,
    completedTreatments: treatmentRecords.length
  };
}

export async function saveAppointmentUpdate(input: {
  appointmentId: string;
  status?: BookingStatus;
  notes?: string | null;
  appointmentDate?: string | null;
  appointmentTime?: string | null;
}) {
  if (!isSupabaseConfigured) {
    return { success: true, demo: true };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { success: true, demo: true };

  await supabase
    .from("appointments")
    .update({
      status: input.status,
      notes: input.notes,
      appointment_date: input.appointmentDate,
      appointment_time: input.appointmentTime
    })
    .eq("id", input.appointmentId);

  return { success: true, demo: false };
}

export async function saveLeadUpdate(input: {
  leadId: string;
  status: LeadStatus;
  notes?: string | null;
  followUpDate?: string | null;
}) {
  if (!isSupabaseConfigured) {
    return { success: true, demo: true };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { success: true, demo: true };

  await supabase
    .from("leads")
    .update({
      status: input.status,
      notes: input.notes,
      follow_up_date: input.followUpDate
    })
    .eq("id", input.leadId);

  return { success: true, demo: false };
}

export async function saveClientUpdate(input: {
  clientId: string;
  notes?: string | null;
  tags?: string[];
  nextAppointment?: string | null;
}) {
  if (!isSupabaseConfigured) {
    return { success: true, demo: true };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { success: true, demo: true };

  await supabase
    .from("clients")
    .update({
      notes: input.notes,
      tags: input.tags,
      next_appointment: input.nextAppointment
    })
    .eq("id", input.clientId);

  return { success: true, demo: false };
}

export async function saveService(input: {
  id?: string;
  slug: string;
  categorySlug: string;
  name: string;
  description: string;
  durationMinutes: number;
  price?: number | null;
  minPrice?: number | null;
  maxPrice?: number | null;
  regularPrice?: number | null;
  promoPrice?: number | null;
  priceLabel?: string | null;
  requiresConsultation?: boolean;
  featured?: boolean;
  isActive?: boolean;
}) {
  if (!isSupabaseConfigured) {
    return { success: true, demo: true };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { success: true, demo: true };

  const payload = {
    category_slug: input.categorySlug,
    slug: input.slug,
    name: input.name,
    description: input.description,
    duration_minutes: input.durationMinutes,
    price: input.price,
    min_price: input.minPrice,
    max_price: input.maxPrice,
    regular_price: input.regularPrice,
    promo_price: input.promoPrice,
    price_label: input.priceLabel,
    requires_consultation: input.requiresConsultation ?? false,
    featured: input.featured ?? false,
    is_active: input.isActive ?? true
  };

  const targetId =
    input.id ||
    (
      await supabase
        .from("services")
        .select("id")
        .eq("slug", input.slug)
        .maybeSingle()
    ).data?.id;

  if (targetId) {
    await supabase.from("services").update(payload).eq("id", targetId);
  } else {
    await supabase.from("services").insert(payload);
  }

  return { success: true, demo: false };
}

export async function saveStaff(input: {
  id?: string;
  fullName: string;
  title: string;
  email: string;
  phone: string;
  bio?: string | null;
  specialties?: string[];
  color?: string | null;
  isActive?: boolean;
}) {
  if (!isSupabaseConfigured) {
    return { success: true, demo: true };
  }

  const sessionSupabase = await createSupabaseServerClient();
  if (!sessionSupabase) return { success: true, demo: true };

  const {
    data: { user }
  } = await sessionSupabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Please sign in before saving staff profiles." };
  }

  const supabase = createSupabaseServiceRoleClient() ?? sessionSupabase;

  const payload = {
    full_name: input.fullName,
    title: input.title,
    email: input.email,
    phone: input.phone,
    bio: input.bio,
    specialties: input.specialties,
    color: input.color,
    is_active: input.isActive ?? true
  };

  const targetId =
    input.id ||
    (
      await supabase
        .from("staff")
        .select("id")
        .eq("email", input.email)
        .maybeSingle()
    ).data?.id;

  const { error } = targetId
    ? await supabase.from("staff").update(payload).eq("id", targetId)
    : await supabase.from("staff").insert(payload);

  if (error) {
    return {
      success: false,
      error:
        error.code === "42501"
          ? "Supabase blocked this staff save. Add SUPABASE_SERVICE_ROLE_KEY or give your profile an admin/staff role."
          : error.message
    };
  }

  return { success: true, demo: false };
}

export async function deactivateStaff(input: { id: string }) {
  if (!isSupabaseConfigured) {
    return { success: true, demo: true };
  }

  const sessionSupabase = await createSupabaseServerClient();
  if (!sessionSupabase) return { success: true, demo: true };

  const {
    data: { user }
  } = await sessionSupabase.auth.getUser();

  if (!user) {
    return { success: false, error: "Please sign in before removing staff profiles." };
  }

  const supabase = createSupabaseServiceRoleClient() ?? sessionSupabase;
  const { error } = await supabase.from("staff").update({ is_active: false }).eq("id", input.id);

  if (error) {
    return {
      success: false,
      error:
        error.code === "42501"
          ? "Supabase blocked this staff removal. Add SUPABASE_SERVICE_ROLE_KEY or give your profile an admin/staff role."
          : error.message
    };
  }

  return { success: true, demo: false };
}

export async function saveTreatmentRecord(input: {
  id?: string;
  clientId: string;
  serviceId: string;
  staffId?: string | null;
  treatmentDate: string;
  beforeNotes: string;
  afterNotes: string;
  productsUsed: string[];
  recommendations: string;
  followUpDate?: string | null;
}) {
  if (!isSupabaseConfigured) {
    return { success: true, demo: true };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { success: true, demo: true };

  const resolvedServiceId =
    (
      await supabase
        .from("services")
        .select("id")
        .or(`id.eq.${input.serviceId},slug.eq.${input.serviceId}`)
        .maybeSingle()
    ).data?.id ?? input.serviceId;

  const payload = {
    client_id: input.clientId,
    service_id: resolvedServiceId,
    staff_id: input.staffId,
    treatment_date: input.treatmentDate,
    before_notes: input.beforeNotes,
    after_notes: input.afterNotes,
    products_used: input.productsUsed,
    recommendations: input.recommendations,
    follow_up_date: input.followUpDate
  };

  if (input.id) {
    await supabase.from("treatment_records").update(payload).eq("id", input.id);
  } else {
    await supabase.from("treatment_records").insert(payload);
  }

  return { success: true, demo: false };
}

export async function saveInventoryItem(input: InventoryItemInput) {
  if (!isSupabaseConfigured) {
    return { success: true, demo: true };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { success: true, demo: true };

  const { data: existingItem, error: existingItemError } = await supabase
    .from("inventory_items")
    .select("id, quantity_in_stock")
    .eq("sku", input.sku)
    .maybeSingle();

  if (existingItemError) {
    return { success: false, error: "Unable to read inventory items. Check that the POS/inventory migration has been applied." };
  }

  const payload = {
    sku: input.sku,
    name: input.name,
    category: input.category,
    description: input.description,
    unit: input.unit,
    supplier_name: input.supplierName,
    quantity_in_stock: input.quantityInStock,
    reorder_level: input.reorderLevel,
    cost_price: input.costPrice,
    selling_price: input.sellingPrice,
    is_active: input.isActive ?? true,
    last_restocked_at:
      input.quantityInStock > (existingItem?.quantity_in_stock ?? 0) ? new Date().toISOString() : undefined
  };

  const targetId = input.id || existingItem?.id;

  if (targetId) {
    const { error } = await supabase.from("inventory_items").update(payload).eq("id", targetId);
    if (error) {
      return { success: false, error: error.message.includes("duplicate") ? "That SKU already exists." : "Unable to update inventory item." };
    }
  } else {
    const { error } = await supabase.from("inventory_items").insert(payload);
    if (error) {
      return { success: false, error: error.message.includes("duplicate") ? "That SKU already exists." : "Unable to create inventory item." };
    }
  }

  return { success: true, demo: false };
}

export async function createInventoryAdjustment(input: InventoryAdjustmentPayload) {
  if (!isSupabaseConfigured) {
    return { success: true, demo: true };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { success: true, demo: true };

  const [
    { data: inventoryItem, error: inventoryError },
    {
      data: { user }
    }
  ] = await Promise.all([
    supabase
      .from("inventory_items")
      .select("id, name, quantity_in_stock")
      .eq("id", input.inventoryItemId)
      .maybeSingle(),
    supabase.auth.getUser()
  ]);

  if (inventoryError || !inventoryItem) {
    return { success: false, error: "Inventory item not found." };
  }

  const nextQuantity = inventoryItem.quantity_in_stock + input.quantityChange;

  if (nextQuantity < 0) {
    return { success: false, error: "Stock cannot go below zero." };
  }

  const { error: updateError } = await supabase
    .from("inventory_items")
    .update({
      quantity_in_stock: nextQuantity,
      last_restocked_at:
        input.movementType === "restock" && input.quantityChange > 0 ? new Date().toISOString() : undefined
    })
    .eq("id", input.inventoryItemId);

  if (updateError) {
    return { success: false, error: "Unable to update stock quantity." };
  }

  const { error: movementError } = await supabase.from("inventory_movements").insert({
    inventory_item_id: input.inventoryItemId,
    movement_type: input.movementType,
    quantity_change: input.quantityChange,
    resulting_quantity: nextQuantity,
    notes: input.notes,
    created_by_profile_id: user?.id ?? null
  });

  if (movementError) {
    return { success: false, error: "Unable to record the inventory movement." };
  }

  await supabase.from("activity_logs").insert({
    actor_profile_id: user?.id ?? null,
    entity_type: "inventory_item",
    entity_id: input.inventoryItemId,
    action: "inventory_adjusted",
    details: {
      itemName: inventoryItem.name,
      movementType: input.movementType,
      quantityChange: input.quantityChange,
      resultingQuantity: nextQuantity
    }
  });

  return { success: true, demo: false };
}

export async function createPosSale(payload: PosSalePayload) {
  const saleNumber = generateSaleNumber();
  const demoInventoryMap = new Map(demoInventoryItems.map((item) => [item.id, item]));

  const demoResolvedItems = payload.items.map((item) => {
    if (item.itemType === "service") {
      const service = serviceMenu.find((serviceRecord) => serviceRecord.slug === item.referenceId);
      const unitPrice = service?.promoPrice ?? service?.price ?? service?.minPrice ?? 0;
      return {
        itemType: item.itemType,
        referenceId: item.referenceId,
        itemName: service?.name ?? "Service",
        quantity: item.quantity,
        unitPrice,
        totalPrice: unitPrice * item.quantity
      };
    }

    const product = demoInventoryMap.get(item.referenceId);
    const unitPrice = product?.sellingPrice ?? 0;
    return {
      itemType: item.itemType,
      referenceId: item.referenceId,
      itemName: product?.name ?? "Product",
      quantity: item.quantity,
      unitPrice,
      totalPrice: unitPrice * item.quantity
    };
  });

  const demoSubtotal = demoResolvedItems.reduce((total, item) => total + item.totalPrice, 0);
  const demoTotal = Math.max(demoSubtotal - payload.discountAmount, 0);

  if (!isSupabaseConfigured) {
    return {
      success: true,
      demo: true,
      saleNumber,
      totalAmount: demoTotal
    };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return {
      success: true,
      demo: true,
      saleNumber,
      totalAmount: demoTotal
    };
  }

  const {
    data: { user }
  } = await supabase.auth.getUser();

  const resolvedItems: PosSaleRecord["items"] = [];

  for (const item of payload.items) {
    if (item.itemType === "service") {
      const { data: serviceRow, error } = await supabase
        .from("services")
        .select("id, slug, name, price, promo_price, min_price")
        .or(`id.eq.${item.referenceId},slug.eq.${item.referenceId}`)
        .maybeSingle();

      if (error || !serviceRow) {
        return { success: false, error: "One of the selected services could not be found." };
      }

      const unitPrice = Number(serviceRow.promo_price ?? serviceRow.price ?? serviceRow.min_price ?? 0);
      resolvedItems.push({
        itemType: "service",
        referenceId: serviceRow.id,
        itemName: serviceRow.name,
        quantity: item.quantity,
        unitPrice,
        totalPrice: unitPrice * item.quantity
      });
      continue;
    }

    const { data: inventoryRow, error } = await supabase
      .from("inventory_items")
      .select("id, name, selling_price, quantity_in_stock")
      .eq("id", item.referenceId)
      .maybeSingle();

    if (error || !inventoryRow) {
      return { success: false, error: "One of the selected inventory items could not be found." };
    }

    if (inventoryRow.quantity_in_stock < item.quantity) {
      return { success: false, error: `Not enough stock for ${inventoryRow.name}.` };
    }

    const unitPrice = Number(inventoryRow.selling_price ?? 0);
    resolvedItems.push({
      itemType: "product",
      referenceId: inventoryRow.id,
      itemName: inventoryRow.name,
      quantity: item.quantity,
      unitPrice,
      totalPrice: unitPrice * item.quantity
    });
  }

  const subtotal = resolvedItems.reduce((total, item) => total + item.totalPrice, 0);
  const totalAmount = Math.max(subtotal - payload.discountAmount, 0);

  const { data: saleRow, error: saleError } = await supabase
    .from("pos_sales")
    .insert({
      sale_number: saleNumber,
      client_id: payload.clientId || null,
      walk_in_name: payload.clientId ? null : payload.walkInName,
      cashier_profile_id: user?.id ?? null,
      subtotal,
      discount_amount: payload.discountAmount,
      total_amount: totalAmount,
      payment_method: payload.paymentMethod,
      status: "completed",
      notes: payload.notes
    })
    .select("id")
    .single();

  if (saleError || !saleRow) {
    return { success: false, error: "Unable to create the sale record." };
  }

  const { error: saleItemsError } = await supabase.from("pos_sale_items").insert(
    resolvedItems.map((item) => ({
      pos_sale_id: saleRow.id,
      line_type: item.itemType,
      service_id: item.itemType === "service" ? item.referenceId : null,
      inventory_item_id: item.itemType === "product" ? item.referenceId : null,
      item_name: item.itemName,
      quantity: item.quantity,
      unit_price: item.unitPrice,
      total_price: item.totalPrice
    }))
  );

  if (saleItemsError) {
    return { success: false, error: "Unable to save POS line items." };
  }

  const productItems = resolvedItems.filter((item) => item.itemType === "product");

  for (const item of productItems) {
    const { data: inventoryRow } = await supabase
      .from("inventory_items")
      .select("id, quantity_in_stock")
      .eq("id", item.referenceId)
      .maybeSingle();

    if (!inventoryRow) {
      continue;
    }

    const nextQuantity = inventoryRow.quantity_in_stock - item.quantity;

    const { error: inventoryUpdateError } = await supabase
      .from("inventory_items")
      .update({
        quantity_in_stock: nextQuantity
      })
      .eq("id", item.referenceId);

    if (inventoryUpdateError) {
      return { success: false, error: "Unable to update product stock after sale." };
    }

    const { error: saleMovementError } = await supabase.from("inventory_movements").insert({
      inventory_item_id: item.referenceId,
      pos_sale_id: saleRow.id,
      movement_type: "sale",
      quantity_change: item.quantity * -1,
      resulting_quantity: nextQuantity,
      notes: `POS sale ${saleNumber}`,
      created_by_profile_id: user?.id ?? null
    });

    if (saleMovementError) {
      return { success: false, error: "Unable to write the stock movement for this sale." };
    }
  }

  await supabase.from("activity_logs").insert({
    actor_profile_id: user?.id ?? null,
    entity_type: "pos_sale",
    entity_id: saleRow.id,
    action: "sale_created",
    details: {
      saleNumber,
      subtotal,
      discountAmount: payload.discountAmount,
      totalAmount,
      itemCount: resolvedItems.length
    }
  });

  return {
    success: true,
    demo: false,
    saleNumber,
    totalAmount
  };
}
