import Link from "next/link";
import { ArrowUpRight, CalendarClock, ClipboardCheck, PackageSearch, Wallet } from "lucide-react";

import { DashboardMetricCard } from "@/components/admin/dashboard-metric-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  getAdminOverview,
  getAppointments,
  getInventoryItems,
  getLeads,
  getPosSales,
  getTreatmentRecords
} from "@/lib/server/clinic-data";
import { formatDate, formatDateTime, formatMoney } from "@/lib/format";

const clinicDateLabel = new Intl.DateTimeFormat("en-PH", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "Asia/Manila"
}).format(new Date());

export default async function AdminOverviewPage() {
  const [overview, appointments, leads, treatmentRecords, sales, inventoryItems] = await Promise.all([
    getAdminOverview(),
    getAppointments(),
    getLeads(),
    getTreatmentRecords(),
    getPosSales(6),
    getInventoryItems()
  ]);

  const stockAlerts = inventoryItems.filter((item) => item.stockStatus !== "In stock").slice(0, 4);
  const nextAppointments = appointments.slice(0, 4);
  const recentLeads = leads.slice(0, 4);
  const recentRecords = treatmentRecords.slice(0, 4);

  return (
    <div className="grid gap-8">
      <section className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <Card className="overflow-hidden bg-[linear-gradient(140deg,rgba(255,252,250,0.98),rgba(240,231,226,0.92))] p-0">
          <div className="grid gap-0 md:grid-cols-[1.1fr_0.9fr]">
            <div className="p-6 md:p-7">
              <p className="section-eyebrow">Today at the clinic</p>
              <h2 className="mt-3 font-heading text-3xl leading-tight text-foreground md:text-4xl">
                A softer operations dashboard for the front desk and care team
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                {clinicDateLabel} overview for appointments, new inquiries, treatment history, sales activity, and
                supply watch items.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="/admin/appointments">Open Appointments</Link>
                </Button>
                <Button asChild variant="secondary">
                  <Link href="/booking">Create Booking</Link>
                </Button>
              </div>
            </div>
            <div className="grid gap-3 border-t border-[color:rgba(188,164,146,0.14)] p-6 md:border-l md:border-t-0 md:p-7">
              {[
                {
                  icon: CalendarClock,
                  label: "Next queue",
                  text: nextAppointments[0]
                    ? `${nextAppointments[0].clientName} • ${nextAppointments[0].appointmentTime}`
                    : "No queued visit yet"
                },
                {
                  icon: ClipboardCheck,
                  label: "Lead status",
                  text: `${overview.newLeads} open inquiry record(s) ready for follow-up`
                },
                {
                  icon: Wallet,
                  label: "POS today",
                  text: `${overview.todaysSales} in recorded front-desk sales`
                },
                {
                  icon: PackageSearch,
                  label: "Supply watch",
                  text: `${overview.lowStockItems} item(s) need stock attention`
                }
              ].map((item) => (
                <div key={item.label} className="rounded-[22px] bg-white/78 p-4">
                  <item.icon className="h-4 w-4 text-primary" />
                  <p className="mt-3 text-sm font-semibold text-foreground">{item.label}</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <p className="section-eyebrow">Quick actions</p>
          <h2 className="mt-3 font-heading text-[1.95rem] leading-tight text-foreground">Open the most-used clinic tools</h2>
          <div className="mt-6 grid gap-3">
            {[
              { href: "/admin/leads", label: "Lead follow-up board" },
              { href: "/admin/treatment-records", label: "Treatment records" },
              { href: "/admin/pos", label: "POS and front-desk sales" },
              { href: "/admin/inventory", label: "Inventory and supply watch" }
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between rounded-[22px] border border-[color:rgba(188,164,146,0.18)] bg-white/75 px-4 py-4 text-sm font-medium text-foreground transition hover:bg-white"
              >
                {item.label}
                <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <DashboardMetricCard
          label="Today’s appointments"
          value={overview.todaysAppointments}
          note="Live count of clients scheduled for the current clinic day."
        />
        <DashboardMetricCard
          label="Pending bookings"
          value={overview.pendingBookings}
          note="Visits still waiting for confirmation, rescheduling, or next-step follow-up."
        />
        <DashboardMetricCard
          label="Most booked service"
          value={overview.mostBookedService}
          note="Most frequent treatment based on the current appointment records."
        />
        <DashboardMetricCard
          label="Monthly revenue"
          value={overview.monthlyRevenuePlaceholder}
          note="Current estimate from booked visits and recorded POS transactions."
        />
      </section>

      <section className="grid gap-5 lg:grid-cols-[1fr_0.94fr]">
        <Card>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="section-eyebrow">Appointment rhythm</p>
              <h2 className="mt-2 font-heading text-[2rem] leading-tight text-foreground">Today and next in queue</h2>
            </div>
            <Button asChild variant="secondary">
              <Link href="/admin/appointments">Open appointments</Link>
            </Button>
          </div>
          <div className="mt-6 grid gap-4">
            {nextAppointments.length ? (
              nextAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] bg-[rgba(255,250,246,0.86)] p-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-foreground">{appointment.clientName}</p>
                    <p className="text-sm text-muted-foreground">
                      {appointment.serviceName} • {appointment.staffName}
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge>{appointment.status}</Badge>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {formatDateTime(appointment.appointmentDate, appointment.appointmentTime)}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-5 text-sm text-muted-foreground">
                No appointments are queued yet.
              </div>
            )}
          </div>
        </Card>

        <Card>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="section-eyebrow">Client journey</p>
              <h2 className="mt-2 font-heading text-[2rem] leading-tight text-foreground">Open leads and latest treatment notes</h2>
            </div>
            <Button asChild variant="secondary">
              <Link href="/admin/leads">Open leads</Link>
            </Button>
          </div>
          <div className="mt-6 grid gap-4">
            <div className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-5">
              <p className="section-eyebrow">Recent leads</p>
              <div className="mt-4 grid gap-3">
                {recentLeads.map((lead) => (
                  <div key={lead.id} className="flex items-center justify-between gap-3 text-sm">
                    <div>
                      <p className="font-semibold text-foreground">{lead.clientName}</p>
                      <p className="text-muted-foreground">{lead.serviceInterest}</p>
                    </div>
                    <Badge>{lead.status}</Badge>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-5">
              <p className="section-eyebrow">Treatment records</p>
              <div className="mt-4 grid gap-3">
                {recentRecords.map((record) => (
                  <div key={record.id} className="text-sm">
                    <p className="font-semibold text-foreground">{record.clientName}</p>
                    <p className="text-muted-foreground">
                      {record.serviceName} • {record.treatmentDate}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1fr_0.94fr]">
        <Card>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="section-eyebrow">Front desk sales</p>
              <h2 className="mt-2 font-heading text-[2rem] leading-tight text-foreground">Latest POS activity</h2>
            </div>
            <Button asChild variant="secondary">
              <Link href="/admin/pos">Open POS</Link>
            </Button>
          </div>
          <div className="mt-6 grid gap-4">
            {sales.length ? (
              sales.map((sale) => (
                <div
                  key={sale.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] bg-[rgba(255,250,246,0.86)] p-4"
                >
                  <div>
                    <p className="font-semibold text-foreground">{sale.clientName}</p>
                    <p className="text-sm text-muted-foreground">
                      {sale.saleNumber} • {sale.paymentMethod}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-foreground">{formatMoney(sale.totalAmount)}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{formatDate(sale.createdAt)}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-5 text-sm text-muted-foreground">
                No POS sales yet. The first completed sale will appear here.
              </div>
            )}
          </div>
        </Card>

        <Card>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="section-eyebrow">Inventory watch</p>
              <h2 className="mt-2 font-heading text-[2rem] leading-tight text-foreground">Low-stock supplies and products</h2>
            </div>
            <Button asChild variant="secondary">
              <Link href="/admin/inventory">Open inventory</Link>
            </Button>
          </div>
          <div className="mt-6 grid gap-4">
            {stockAlerts.length ? (
              stockAlerts.map((item) => (
                <div key={item.id} className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-foreground">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.sku} • {item.category}
                      </p>
                    </div>
                    <Badge>{item.stockStatus}</Badge>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {item.quantityInStock} left • reorder at {item.reorderLevel}
                  </p>
                </div>
              ))
            ) : (
              <div className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-5 text-sm text-muted-foreground">
                Inventory levels look healthy right now.
              </div>
            )}
          </div>
        </Card>
      </section>
    </div>
  );
}
