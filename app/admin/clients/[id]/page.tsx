import { notFound } from "next/navigation";

import { ClientUpdateForm } from "@/components/admin/client-update-form";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getClientById } from "@/lib/server/clinic-data";
import { formatDateTime } from "@/lib/format";

export default async function ClientProfilePage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const client = await getClientById(id);

  if (!client) {
    notFound();
  }

  return (
    <div className="grid gap-6">
      <Card>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="section-eyebrow">Client profile</p>
            <h1 className="mt-3 font-heading text-5xl text-foreground">{client.fullName}</h1>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              {client.phone} • {client.email}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {client.tags.map((tag: string) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
        <Card>
          <p className="section-eyebrow">Notes and tags</p>
          <h2 className="mt-3 font-heading text-4xl text-foreground">Update client context</h2>
          <div className="mt-6">
            <ClientUpdateForm
              clientId={client.id}
              defaultNotes={client.notes}
              defaultTags={client.tags}
              defaultNextAppointment={client.nextAppointment}
            />
          </div>
        </Card>

        <div className="grid gap-5">
          <Card>
            <p className="section-eyebrow">Appointment history</p>
            <div className="mt-5 grid gap-4">
              {client.appointmentHistory.map((appointment) => (
                <div key={appointment.id} className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-foreground">{appointment.serviceName}</p>
                      <p className="text-sm text-muted-foreground">{appointment.staffName}</p>
                    </div>
                    <Badge>{appointment.status}</Badge>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {formatDateTime(appointment.appointmentDate, appointment.appointmentTime)}
                  </p>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <p className="section-eyebrow">Treatment history</p>
            <div className="mt-5 grid gap-4">
              {client.treatmentHistory.map((record) => (
                <div key={record.id} className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-4">
                  <p className="font-semibold text-foreground">{record.serviceName}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{record.treatmentDate}</p>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{record.recommendations}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
