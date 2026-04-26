import Link from "next/link";

import { AppointmentUpdateForm } from "@/components/admin/appointment-update-form";
import { StatusPill } from "@/components/shared/status-pill";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/shared/empty-state";
import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from "@/components/ui/table";
import { getAppointments } from "@/lib/server/clinic-data";
import { formatDateTime } from "@/lib/format";

function buildGroupedAppointments(appointments: Awaited<ReturnType<typeof getAppointments>>) {
  const grouped = new Map<string, typeof appointments>();

  appointments.forEach((appointment) => {
    const current = grouped.get(appointment.appointmentDate) ?? [];
    current.push(appointment);
    grouped.set(appointment.appointmentDate, current);
  });

  return Array.from(grouped.entries());
}

export default async function AppointmentsPage({
  searchParams
}: {
  searchParams?: Promise<{
    date?: string;
    status?: string;
    service?: string;
    staff?: string;
    view?: string;
  }>;
}) {
  const filters = (await searchParams) ?? {};
  const appointments = await getAppointments(filters);
  const grouped = buildGroupedAppointments(appointments);
  const view = filters.view ?? "list";

  return (
    <div className="grid gap-6">
      <Card>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-eyebrow">Appointments</p>
            <h1 className="mt-3 font-heading text-5xl text-foreground">Booking operations</h1>
          </div>
          <div className="flex gap-3">
            <Link
              href="/admin/appointments?view=list"
              className={`rounded-full px-4 py-2 text-sm font-medium ${view === "list" ? "bg-primary text-primary-foreground" : "bg-white/80 text-foreground"}`}
            >
              List view
            </Link>
            <Link
              href="/admin/appointments?view=calendar"
              className={`rounded-full px-4 py-2 text-sm font-medium ${view === "calendar" ? "bg-primary text-primary-foreground" : "bg-white/80 text-foreground"}`}
            >
              Calendar view
            </Link>
          </div>
        </div>
        <form className="mt-6 grid gap-3 md:grid-cols-4">
          <input
            type="date"
            name="date"
            defaultValue={filters.date}
            className="h-11 rounded-2xl border border-[color:rgba(188,164,146,0.18)] bg-white/80 px-4 text-sm"
          />
          <input
            name="service"
            defaultValue={filters.service}
            placeholder="Filter by service"
            className="h-11 rounded-2xl border border-[color:rgba(188,164,146,0.18)] bg-white/80 px-4 text-sm"
          />
          <input
            name="staff"
            defaultValue={filters.staff}
            placeholder="Filter by staff"
            className="h-11 rounded-2xl border border-[color:rgba(188,164,146,0.18)] bg-white/80 px-4 text-sm"
          />
          <select
            name="status"
            defaultValue={filters.status}
            className="h-11 rounded-2xl border border-[color:rgba(188,164,146,0.18)] bg-white/80 px-4 text-sm"
          >
            <option value="">All statuses</option>
            <option value="New">New</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Rescheduled">Rescheduled</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
            <option value="No-show">No-show</option>
          </select>
          <input type="hidden" name="view" value={view} />
          <button
            type="submit"
            className="h-11 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground md:col-span-4 md:w-max"
          >
            Apply filters
          </button>
        </form>
      </Card>

      {!appointments.length ? (
        <EmptyState
          title="No appointments found"
          description="Try clearing the filters or create a booking from the public flow to populate this view."
        />
      ) : null}

      {view === "list" && appointments.length ? (
        <Card className="overflow-hidden p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeaderCell>Client</TableHeaderCell>
                  <TableHeaderCell>Service</TableHeaderCell>
                  <TableHeaderCell>Schedule</TableHeaderCell>
                  <TableHeaderCell>Status</TableHeaderCell>
                  <TableHeaderCell>Actions</TableHeaderCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {appointments.map((appointment) => (
                  <TableRow key={appointment.id}>
                    <TableCell>
                      <p className="font-semibold text-foreground">{appointment.clientName}</p>
                      <p className="text-xs text-muted-foreground">{appointment.clientPhone}</p>
                    </TableCell>
                    <TableCell>
                      <p className="font-semibold text-foreground">{appointment.serviceName}</p>
                      <p className="text-xs text-muted-foreground">{appointment.staffName}</p>
                    </TableCell>
                    <TableCell>{formatDateTime(appointment.appointmentDate, appointment.appointmentTime)}</TableCell>
                    <TableCell>
                      <StatusPill value={appointment.status} />
                    </TableCell>
                    <TableCell className="min-w-[240px]">
                      <AppointmentUpdateForm
                        appointmentId={appointment.id}
                        defaultStatus={appointment.status}
                        defaultNotes={appointment.notes}
                        defaultDate={appointment.appointmentDate}
                        defaultTime={appointment.appointmentTime}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      ) : null}

      {view === "calendar" && grouped.length ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {grouped.map(([date, items]) => (
            <Card key={date}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="section-eyebrow">Calendar-style day board</p>
                  <h2 className="mt-2 font-heading text-4xl text-foreground">{date}</h2>
                </div>
                <Badge>{items.length} appointment(s)</Badge>
              </div>
              <div className="mt-6 grid gap-4">
                {items.map((appointment) => (
                  <div key={appointment.id} className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-foreground">{appointment.clientName}</p>
                        <p className="text-sm text-muted-foreground">
                          {appointment.appointmentTime} • {appointment.serviceName}
                        </p>
                      </div>
                      <StatusPill value={appointment.status} />
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">{appointment.staffName}</p>
                    <div className="mt-4">
                      <AppointmentUpdateForm
                        appointmentId={appointment.id}
                        defaultStatus={appointment.status}
                        defaultNotes={appointment.notes}
                        defaultDate={appointment.appointmentDate}
                        defaultTime={appointment.appointmentTime}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      ) : null}
    </div>
  );
}
