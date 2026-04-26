import { ReportsCharts } from "@/components/admin/reports-charts";
import { Card } from "@/components/ui/card";
import { getReportsData } from "@/lib/server/clinic-data";

export default async function ReportsPage() {
  const reports = await getReportsData();

  return (
    <div className="grid gap-6">
      <Card>
        <p className="section-eyebrow">Reports</p>
        <h1 className="mt-3 font-heading text-5xl text-foreground">Bookings, sales, staff, and inventory trends</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">
          These charts now cover both clinic activity and front desk operations, including POS payment mix and current
          stock health alongside the existing booking and lead analytics.
        </p>
      </Card>
      <ReportsCharts {...reports} />
    </div>
  );
}
