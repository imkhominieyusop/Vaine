import { TreatmentRecordForm } from "@/components/admin/treatment-record-form";
import { Card } from "@/components/ui/card";
import { getClients, getServiceCatalog, getStaffList, getTreatmentRecords } from "@/lib/server/clinic-data";

export default async function TreatmentRecordsPage({
  searchParams
}: {
  searchParams?: Promise<{ edit?: string }>;
}) {
  const params = (await searchParams) ?? {};
  const [clients, catalog, staff, records] = await Promise.all([
    getClients(),
    getServiceCatalog(),
    getStaffList(),
    getTreatmentRecords()
  ]);
  const editableRecord = records.find((item) => item.id === params.edit);

  return (
    <div className="grid gap-6 xl:grid-cols-[0.88fr_1.12fr]">
      <TreatmentRecordForm
        clients={clients}
        services={catalog.services}
        staff={staff.staff}
        initialRecord={editableRecord}
      />
      <Card>
        <p className="section-eyebrow">Treatment records</p>
        <h1 className="mt-3 font-heading text-5xl text-foreground">Before, after, and follow-up notes</h1>
        <div className="mt-6 grid gap-4">
          {records.map((record) => (
            <a
              key={record.id}
              href={`/admin/treatment-records?edit=${record.id}`}
              className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-4 transition hover:-translate-y-1"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-foreground">{record.clientName}</p>
                  <p className="text-sm text-muted-foreground">
                    {record.serviceName} • {record.staffName}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground">{record.treatmentDate}</p>
              </div>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{record.recommendations}</p>
            </a>
          ))}
        </div>
      </Card>
    </div>
  );
}
