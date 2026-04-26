import { addMinutes } from "date-fns";

import { env, isGhlConfigured } from "@/lib/env";
import { siteConfig } from "@/lib/content/site";

const GHL_BASE_URL = "https://services.leadconnectorhq.com";
const GHL_API_VERSION = "2021-07-28";

export class GhlIntegrationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "GhlIntegrationError";
  }
}

export type GhlClientPayload = {
  fullName: string;
  firstName?: string;
  lastName?: string;
  phone?: string | null;
  email?: string | null;
  tags?: string[];
};

export type GhlAppointmentPayload = {
  contactId: string;
  clientName: string;
  serviceName: string;
  appointmentDate: string;
  appointmentTime: string;
  durationMinutes?: number;
  notes?: string | null;
};

export type GhlOpportunityPayload = {
  contactId: string;
  name: string;
  monetaryValue?: number | null;
  status?: string;
  source?: string;
  pipelineStageId?: string | null;
};

function assertConfigured() {
  if (!isGhlConfigured || !env.ghlApiKey || !env.ghlLocationId) {
    throw new GhlIntegrationError("GoHighLevel credentials are not configured.");
  }
}

async function ghlFetch<T>(path: string, init?: RequestInit): Promise<T> {
  assertConfigured();

  const response = await fetch(`${GHL_BASE_URL}${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.ghlApiKey}`,
      Version: GHL_API_VERSION,
      ...(init?.headers ?? {})
    },
    cache: "no-store"
  });

  if (!response.ok) {
    const message = await response.text();
    throw new GhlIntegrationError(`GHL request failed (${response.status}): ${message}`);
  }

  return (await response.json()) as T;
}

function splitName(fullName: string) {
  const [firstName, ...rest] = fullName.trim().split(/\s+/);
  return {
    firstName: firstName || fullName,
    lastName: rest.join(" ") || ""
  };
}

export async function createOrUpdateContact(client: GhlClientPayload) {
  const { firstName, lastName } = splitName(client.fullName);
  const payload = {
    locationId: env.ghlLocationId,
    name: client.fullName,
    firstName: client.firstName ?? firstName,
    lastName: client.lastName ?? lastName,
    phone: client.phone ?? undefined,
    email: client.email ?? undefined,
    tags: client.tags ?? []
  };

  return ghlFetch<{ contact?: { id?: string }; id?: string }>("/contacts/upsert", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export async function createAppointment(appointment: GhlAppointmentPayload) {
  if (!env.ghlCalendarId) {
    throw new GhlIntegrationError("GHL_CALENDAR_ID is not configured.");
  }

  const start = new Date(`${appointment.appointmentDate}T${appointment.appointmentTime}:00+08:00`);
  const end = addMinutes(start, appointment.durationMinutes ?? 60);

  const payload = {
    locationId: env.ghlLocationId,
    calendarId: env.ghlCalendarId,
    contactId: appointment.contactId,
    title: `${appointment.serviceName} - ${appointment.clientName}`,
    appointmentStatus: "confirmed",
    address: siteConfig.location,
    notes: appointment.notes ?? "",
    startTime: start.toISOString(),
    endTime: end.toISOString()
  };

  return ghlFetch("/calendars/events/appointments", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export async function createOpportunity(lead: GhlOpportunityPayload) {
  if (!env.ghlPipelineId) {
    throw new GhlIntegrationError("GHL_PIPELINE_ID is not configured.");
  }

  const payload = {
    locationId: env.ghlLocationId,
    contactId: lead.contactId,
    pipelineId: env.ghlPipelineId,
    pipelineStageId: lead.pipelineStageId ?? undefined,
    name: lead.name,
    monetaryValue: lead.monetaryValue ?? 0,
    source: lead.source ?? "Website",
    status: lead.status ?? "open"
  };

  return ghlFetch("/opportunities/", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export async function addTagToContact(contactId: string, tags: string[]) {
  return ghlFetch(`/contacts/${contactId}/tags`, {
    method: "POST",
    body: JSON.stringify({ tags })
  });
}

export async function triggerWorkflow(contactId: string, workflowId: string) {
  return ghlFetch(`/contacts/${contactId}/workflow/${workflowId}`, {
    method: "POST"
  });
}
