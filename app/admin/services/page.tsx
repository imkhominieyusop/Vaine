import { ServiceEditorForm } from "@/components/admin/service-editor-form";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getServiceCatalog } from "@/lib/server/clinic-data";
import { getServiceDisplayPrice } from "@/lib/content/service-menu";

export default async function ServicesAdminPage({
  searchParams
}: {
  searchParams?: Promise<{ edit?: string }>;
}) {
  const params = (await searchParams) ?? {};
  const { categories, services } = await getServiceCatalog();
  const editableService = services.find((item) => item.slug === params.edit);

  return (
    <div className="grid gap-6">
      <div className="grid gap-6 xl:grid-cols-[0.88fr_1.12fr]">
        <ServiceEditorForm categories={categories} initialService={editableService} />
        <Card>
          <p className="section-eyebrow">Service library</p>
          <h1 className="mt-3 font-heading text-5xl text-foreground">Catalog management</h1>
          <div className="mt-6 grid gap-4">
            {services.slice(0, 16).map((service) => (
              <a
                key={service.slug}
                href={`/admin/services?edit=${service.slug}`}
                className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-4 transition hover:-translate-y-1"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-foreground">{service.name}</p>
                    <p className="text-sm text-muted-foreground">{service.categoryName}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {service.isPromo ? <Badge>Promo</Badge> : null}
                    {service.requiresConsultation ? <Badge>Consult</Badge> : null}
                  </div>
                </div>
                <p className="mt-3 text-sm text-primary">{getServiceDisplayPrice(service)}</p>
              </a>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
