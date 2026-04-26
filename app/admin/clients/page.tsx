import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/shared/empty-state";
import { getClients } from "@/lib/server/clinic-data";

export default async function ClientsPage({
  searchParams
}: {
  searchParams?: Promise<{ q?: string }>;
}) {
  const params = (await searchParams) ?? {};
  const clients = await getClients(params.q);

  return (
    <div className="grid gap-6">
      <Card>
        <p className="section-eyebrow">Clients</p>
        <h1 className="mt-3 font-heading text-5xl text-foreground">Profiles, notes, and visit history</h1>
        <form className="mt-6">
          <input
            name="q"
            defaultValue={params.q}
            placeholder="Search by client name, email, or phone"
            className="h-12 w-full max-w-xl rounded-full border border-[color:rgba(188,164,146,0.18)] bg-white/80 px-5 text-sm"
          />
        </form>
      </Card>

      {!clients.length ? (
        <EmptyState
          title="No clients yet"
          description="Client profiles will appear here as bookings and treatment records are created."
        />
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {clients.map((client) => (
            <Link key={client.id} href={`/admin/clients/${client.id}`}>
              <Card className="h-full transition hover:-translate-y-1">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-heading text-4xl text-foreground">{client.fullName}</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {client.phone} • {client.email}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {client.tags.map((tag: string) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                </div>
                <div className="mt-6 grid gap-3 text-sm text-muted-foreground md:grid-cols-2">
                  <p>Last visit: {client.lastVisit ?? "No visit yet"}</p>
                  <p>Next appointment: {client.nextAppointment ?? "Not scheduled"}</p>
                  <p>Appointments: {client.appointmentHistory.length}</p>
                  <p>Treatments: {client.treatmentHistory.length}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
