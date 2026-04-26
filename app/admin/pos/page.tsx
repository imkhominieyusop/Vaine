import { PosCheckoutForm } from "@/components/admin/pos-checkout-form";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getClients, getInventoryItems, getPosSales, getServiceCatalog } from "@/lib/server/clinic-data";
import { formatDate, formatMoney } from "@/lib/format";

const manilaDateFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Manila",
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
});

function getClinicDateString(date = new Date()) {
  const parts = manilaDateFormatter.formatToParts(date);
  const year = parts.find((part) => part.type === "year")?.value ?? "0000";
  const month = parts.find((part) => part.type === "month")?.value ?? "01";
  const day = parts.find((part) => part.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
}

export default async function PosPage() {
  const [clients, catalog, inventoryItems, sales] = await Promise.all([
    getClients(),
    getServiceCatalog(),
    getInventoryItems(),
    getPosSales(12)
  ]);

  const todaysSalesTotal = sales
    .filter((sale) => sale.createdAt.slice(0, 10) === getClinicDateString())
    .reduce((total, sale) => total + sale.totalAmount, 0);

  const averageTicket = sales.length
    ? sales.reduce((total, sale) => total + sale.totalAmount, 0) / sales.length
    : 0;

  return (
    <div className="grid gap-6">
      <Card>
        <p className="section-eyebrow">POS</p>
        <h1 className="mt-3 font-heading text-5xl text-foreground">Front desk sales and checkout</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">
          Process retail purchases, same-day service checkout, and walk-in transactions from the clinic front desk.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-5">
            <p className="section-eyebrow">Recent sales</p>
            <p className="mt-2 font-heading text-4xl text-foreground">{sales.length}</p>
            <p className="mt-2 text-sm text-muted-foreground">Recent completed POS records shown on this page.</p>
          </div>
          <div className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-5">
            <p className="section-eyebrow">Today’s sales</p>
            <p className="mt-2 font-heading text-4xl text-foreground">{formatMoney(todaysSalesTotal)}</p>
            <p className="mt-2 text-sm text-muted-foreground">Rolling total based on checkout timestamps.</p>
          </div>
          <div className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-5">
            <p className="section-eyebrow">Average ticket</p>
            <p className="mt-2 font-heading text-4xl text-foreground">{formatMoney(averageTicket)}</p>
            <p className="mt-2 text-sm text-muted-foreground">Average POS checkout value across recent sales.</p>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <PosCheckoutForm
          clients={clients.map((client) => ({
            id: client.id,
            fullName: client.fullName,
            phone: client.phone,
            email: client.email
          }))}
          services={catalog.services.filter((service) => service.isActive !== false)}
          inventoryItems={inventoryItems.filter((item) => item.isActive)}
        />

        <div className="grid gap-5">
          <Card>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="section-eyebrow">Recent transactions</p>
                <h2 className="mt-3 font-heading text-4xl text-foreground">Completed sales</h2>
              </div>
              <Badge>{sales.length} recent sale(s)</Badge>
            </div>
            <div className="mt-6 grid gap-4">
              {sales.length ? (
                sales.map((sale) => (
                  <div key={sale.id} className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-foreground">{sale.clientName}</p>
                        <p className="text-sm text-muted-foreground">
                          {sale.saleNumber} • {sale.cashierName}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-foreground">{formatMoney(sale.totalAmount)}</p>
                        <p className="text-sm text-muted-foreground">
                          {sale.paymentMethod} • {formatDate(sale.createdAt)}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {sale.items.map((item) => (
                        <Badge key={`${sale.id}-${item.referenceId}-${item.itemName}`}>
                          {item.quantity}x {item.itemName}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <EmptyState
                  title="No POS sales yet"
                  description="Complete the first checkout on the left to start tracking retail and service sales."
                />
              )}
            </div>
          </Card>

          <Card>
            <p className="section-eyebrow">Ready-to-sell products</p>
            <h2 className="mt-3 font-heading text-4xl text-foreground">Inventory quick look</h2>
            <div className="mt-6 grid gap-4">
              {inventoryItems.length ? (
                inventoryItems.slice(0, 6).map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-[24px] bg-[rgba(255,250,246,0.86)] p-4"
                  >
                    <div>
                      <p className="font-semibold text-foreground">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.sku} • {item.category}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground">{formatMoney(item.sellingPrice)}</p>
                      <p className="text-sm text-muted-foreground">{item.quantityInStock} available</p>
                    </div>
                  </div>
                ))
              ) : (
                <EmptyState
                  title="No inventory yet"
                  description="Create inventory items in the inventory module to make products available for POS checkout."
                />
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
