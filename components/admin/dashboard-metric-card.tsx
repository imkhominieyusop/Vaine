import { Card } from "@/components/ui/card";

export function DashboardMetricCard({
  label,
  value,
  note
}: {
  label: string;
  value: string | number;
  note: string;
}) {
  return (
    <Card className="rounded-[26px] bg-[linear-gradient(180deg,_rgba(255,252,249,0.98),_rgba(243,237,234,0.9))] p-5">
      <p className="section-eyebrow">{label}</p>
      <p className="mt-4 font-heading text-3xl text-foreground md:text-4xl">{value}</p>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{note}</p>
    </Card>
  );
}
