"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

import { Card } from "@/components/ui/card";
import type { ReportSeriesItem } from "@/lib/server/clinic-data";

const palette = ["#845f48", "#d9b79d", "#c79b81", "#f0cdbc", "#8a7365", "#c58a7b"];

export function ReportsCharts({
  appointmentsByStatus,
  leadsByStatus,
  mostBookedServices,
  staffAppointments,
  monthlyBookingTrend,
  promoPackageUsage,
  salesByPaymentMethod,
  inventoryByStatus
}: {
  appointmentsByStatus: ReportSeriesItem[];
  leadsByStatus: ReportSeriesItem[];
  mostBookedServices: ReportSeriesItem[];
  staffAppointments: ReportSeriesItem[];
  monthlyBookingTrend: ReportSeriesItem[];
  promoPackageUsage: ReportSeriesItem[];
  salesByPaymentMethod: ReportSeriesItem[];
  inventoryByStatus: ReportSeriesItem[];
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="grid gap-5 xl:grid-cols-2">
        {Array.from({ length: 8 }).map((_, index) => (
          <Card key={index} className="min-h-80 animate-pulse bg-[rgba(255,250,246,0.86)]" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <Card>
        <p className="section-eyebrow">Appointments by status</p>
        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={appointmentsByStatus}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(188,164,146,0.18)" />
              <XAxis dataKey="label" tick={{ fill: "#8a7365", fontSize: 12 }} />
              <YAxis tick={{ fill: "#8a7365", fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="value" fill="#845f48" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <p className="section-eyebrow">Leads by status</p>
        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={leadsByStatus} dataKey="value" nameKey="label" innerRadius={70} outerRadius={110}>
                {leadsByStatus.map((item, index) => (
                  <Cell key={item.label} fill={palette[index % palette.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <p className="section-eyebrow">Most booked services</p>
        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mostBookedServices} layout="vertical" margin={{ left: 30 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(188,164,146,0.18)" />
              <XAxis type="number" tick={{ fill: "#8a7365", fontSize: 12 }} />
              <YAxis dataKey="label" type="category" tick={{ fill: "#8a7365", fontSize: 12 }} width={120} />
              <Tooltip />
              <Bar dataKey="value" fill="#d9b79d" radius={[0, 10, 10, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <p className="section-eyebrow">Staff appointments</p>
        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={staffAppointments}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(188,164,146,0.18)" />
              <XAxis dataKey="label" tick={{ fill: "#8a7365", fontSize: 12 }} />
              <YAxis tick={{ fill: "#8a7365", fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="value" fill="#c58a7b" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <p className="section-eyebrow">Monthly booking trend</p>
        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyBookingTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(188,164,146,0.18)" />
              <XAxis dataKey="label" tick={{ fill: "#8a7365", fontSize: 12 }} />
              <YAxis tick={{ fill: "#8a7365", fontSize: 12 }} />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#845f48" strokeWidth={3} dot={{ fill: "#845f48" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <p className="section-eyebrow">Promo and package usage</p>
        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={promoPackageUsage}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(188,164,146,0.18)" />
              <XAxis dataKey="label" tick={{ fill: "#8a7365", fontSize: 12 }} />
              <YAxis tick={{ fill: "#8a7365", fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="value" fill="#8a7365" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <p className="section-eyebrow">Sales by payment method</p>
        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salesByPaymentMethod}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(188,164,146,0.18)" />
              <XAxis dataKey="label" tick={{ fill: "#8a7365", fontSize: 12 }} />
              <YAxis tick={{ fill: "#8a7365", fontSize: 12 }} />
              <Tooltip formatter={(value) => new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP", maximumFractionDigits: 0 }).format(Number(value))} />
              <Bar dataKey="value" fill="#845f48" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <p className="section-eyebrow">Inventory by stock status</p>
        <div className="mt-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={inventoryByStatus} dataKey="value" nameKey="label" innerRadius={70} outerRadius={110}>
                {inventoryByStatus.map((item, index) => (
                  <Cell key={item.label} fill={palette[index % palette.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
