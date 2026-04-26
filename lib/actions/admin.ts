"use server";

import { revalidatePath } from "next/cache";

import {
  createInventoryAdjustment,
  createPosSale,
  deactivateStaff,
  saveAppointmentUpdate,
  saveClientUpdate,
  saveInventoryItem,
  saveLeadUpdate,
  saveService,
  saveStaff,
  saveTreatmentRecord
} from "@/lib/server/clinic-data";
import {
  appointmentUpdateSchema,
  clientUpdateSchema,
  inventoryAdjustmentSchema,
  inventoryItemSchema,
  leadUpdateSchema,
  posSaleSchema,
  serviceFormSchema,
  staffFormSchema,
  treatmentRecordSchema
} from "@/lib/validations";

export async function updateAppointmentAction(input: unknown) {
  const result = appointmentUpdateSchema.safeParse(input);

  if (!result.success) {
    return { success: false, error: result.error.issues[0]?.message ?? "Unable to update appointment." };
  }

  await saveAppointmentUpdate(result.data);
  revalidatePath("/admin");
  revalidatePath("/admin/appointments");
  return { success: true };
}

export async function updateLeadAction(input: unknown) {
  const result = leadUpdateSchema.safeParse(input);

  if (!result.success) {
    return { success: false, error: result.error.issues[0]?.message ?? "Unable to update lead." };
  }

  await saveLeadUpdate(result.data);
  revalidatePath("/admin");
  revalidatePath("/admin/leads");
  return { success: true };
}

export async function updateClientAction(input: unknown) {
  const result = clientUpdateSchema.safeParse(input);

  if (!result.success) {
    return { success: false, error: result.error.issues[0]?.message ?? "Unable to update client." };
  }

  await saveClientUpdate({
    ...result.data,
    tags: result.data.tags ? result.data.tags.split(",").map((item) => item.trim()).filter(Boolean) : []
  });
  revalidatePath("/admin/clients");
  revalidatePath(`/admin/clients/${result.data.clientId}`);
  return { success: true };
}

export async function saveServiceAction(input: unknown) {
  const result = serviceFormSchema.safeParse(input);

  if (!result.success) {
    return { success: false, error: result.error.issues[0]?.message ?? "Unable to save service." };
  }

  await saveService(result.data);
  revalidatePath("/services");
  revalidatePath(`/services/${result.data.categorySlug}`);
  revalidatePath("/admin/services");
  return { success: true };
}

export async function saveStaffAction(input: unknown) {
  const result = staffFormSchema.safeParse(input);

  if (!result.success) {
    return { success: false, error: result.error.issues[0]?.message ?? "Unable to save staff profile." };
  }

  const response = await saveStaff({
    ...result.data,
    specialties: result.data.specialties
      ? result.data.specialties
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      : []
  });

  if (!response.success) {
    return { success: false, error: response.error ?? "Unable to save staff profile." };
  }

  revalidatePath("/admin/staff");
  revalidatePath("/booking");
  return { success: true };
}

export async function removeStaffAction(input: unknown) {
  const id = typeof input === "object" && input && "id" in input ? String(input.id) : "";

  if (!id) {
    return { success: false, error: "Choose a staff member to remove." };
  }

  const response = await deactivateStaff({ id });

  if (!response.success) {
    return { success: false, error: response.error ?? "Unable to remove staff profile." };
  }

  revalidatePath("/admin/staff");
  revalidatePath("/booking");
  return { success: true };
}

export async function saveTreatmentRecordAction(input: unknown) {
  const result = treatmentRecordSchema.safeParse(input);

  if (!result.success) {
    return { success: false, error: result.error.issues[0]?.message ?? "Unable to save treatment record." };
  }

  await saveTreatmentRecord({
    ...result.data,
    productsUsed: result.data.productsUsed
      ? result.data.productsUsed
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      : []
  });
  revalidatePath("/admin/treatment-records");
  revalidatePath("/admin/clients");
  return { success: true };
}

export async function createPosSaleAction(input: unknown) {
  const result = posSaleSchema.safeParse(input);

  if (!result.success) {
    return { success: false, error: result.error.issues[0]?.message ?? "Unable to create sale." };
  }

  const sale = await createPosSale(result.data);
  if (!sale.success) {
    return { success: false, error: sale.error ?? "Unable to create sale." };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/pos");
  revalidatePath("/admin/inventory");
  revalidatePath("/admin/reports");
  return { success: true, saleNumber: sale.saleNumber, totalAmount: sale.totalAmount };
}

export async function saveInventoryItemAction(input: unknown) {
  const result = inventoryItemSchema.safeParse(input);

  if (!result.success) {
    return { success: false, error: result.error.issues[0]?.message ?? "Unable to save inventory item." };
  }

  const saved = await saveInventoryItem(result.data);
  if (!saved.success) {
    return { success: false, error: saved.error ?? "Unable to save inventory item." };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/inventory");
  revalidatePath("/admin/reports");
  return { success: true };
}

export async function createInventoryAdjustmentAction(input: unknown) {
  const result = inventoryAdjustmentSchema.safeParse(input);

  if (!result.success) {
    return { success: false, error: result.error.issues[0]?.message ?? "Unable to record stock movement." };
  }

  const adjustment = await createInventoryAdjustment(result.data);
  if (!adjustment.success) {
    return { success: false, error: adjustment.error ?? "Unable to record stock movement." };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/inventory");
  revalidatePath("/admin/reports");
  return { success: true };
}
