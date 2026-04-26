import Link from "next/link";

import { InventoryAdjustmentForm } from "@/components/admin/inventory-adjustment-form";
import { InventoryItemForm } from "@/components/admin/inventory-item-form";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getInventoryItems, getInventoryMovements } from "@/lib/server/clinic-data";
import { formatDate, formatMoney } from "@/lib/format";
import { cn } from "@/lib/utils";

function stockStatusStyles(status: string) {
  return cn(
    "inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em]",
    status === "In stock" && "bg-emerald-100 text-emerald-700",
    status === "Low stock" && "bg-amber-100 text-amber-700",
    status === "Out of stock" && "bg-rose-100 text-rose-700"
  );
}

export default async function InventoryPage({
  searchParams
}: {
  searchParams?: Promise<{ edit?: string; q?: string }>;
}) {
  const params = (await searchParams) ?? {};
  const [inventoryItems, allInventoryItems, movements] = await Promise.all([
    getInventoryItems(params.q),
    getInventoryItems(),
    getInventoryMovements(12)
  ]);

  const editableItem = allInventoryItems.find((item) => item.id === params.edit);
  const lowStockCount = allInventoryItems.filter((item) => item.stockStatus !== "In stock").length;
  const inventoryValue = allInventoryItems.reduce((total, item) => total + item.quantityInStock * item.costPrice, 0);

  return (
    <div className="grid gap-6">
      <Card>
        <p className="section-eyebrow">Inventory</p>
        <h1 className="mt-3 font-heading text-5xl text-foreground">Retail stock and clinic consumables</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">
          Track retail products, consumables, stock adjustments, and low-stock items from one operations view.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-5">
            <p className="section-eyebrow">Active SKUs</p>
            <p className="mt-2 font-heading text-4xl text-foreground">
              {allInventoryItems.filter((item) => item.isActive).length}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">Items currently enabled for stock tracking and POS.</p>
          </div>
          <div className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-5">
            <p className="section-eyebrow">Low stock</p>
            <p className="mt-2 font-heading text-4xl text-foreground">{lowStockCount}</p>
            <p className="mt-2 text-sm text-muted-foreground">Items that need replenishment or are already out.</p>
          </div>
          <div className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-5">
            <p className="section-eyebrow">Inventory value</p>
            <p className="mt-2 font-heading text-4xl text-foreground">{formatMoney(inventoryValue)}</p>
            <p className="mt-2 text-sm text-muted-foreground">Estimated stock value using the recorded cost price.</p>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[0.88fr_1.12fr]">
        <div className="grid gap-5">
          <InventoryItemForm initialItem={editableItem} />
          <InventoryAdjustmentForm inventoryItems={allInventoryItems} />
        </div>

        <div className="grid gap-5">
          <Card>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="section-eyebrow">Inventory library</p>
                <h2 className="mt-3 font-heading text-4xl text-foreground">Items, pricing, and reorder watch</h2>
              </div>
              {editableItem ? (
                <Button asChild variant="secondary">
                  <Link href="/admin/inventory">Create new item</Link>
                </Button>
              ) : null}
            </div>
            <form className="mt-6">
              <input
                name="q"
                defaultValue={params.q}
                placeholder="Search by item name, SKU, or category"
                className="h-12 w-full rounded-full border border-[color:rgba(188,164,146,0.18)] bg-white/80 px-5 text-sm"
              />
            </form>
            <div className="mt-6 grid gap-4">
              {inventoryItems.length ? (
                inventoryItems.map((item) => (
                  <a
                    key={item.id}
                    href={`/admin/inventory?edit=${item.id}${params.q ? `&q=${encodeURIComponent(params.q)}` : ""}`}
                    className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-4 transition hover:-translate-y-1"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-foreground">{item.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {item.sku} • {item.category}
                        </p>
                      </div>
                      <span className={stockStatusStyles(item.stockStatus)}>{item.stockStatus}</span>
                    </div>
                    <div className="mt-4 grid gap-3 text-sm text-muted-foreground md:grid-cols-2">
                      <p>
                        Stock: {item.quantityInStock} {item.unit}
                      </p>
                      <p>Reorder at: {item.reorderLevel}</p>
                      <p>Cost: {formatMoney(item.costPrice)}</p>
                      <p>Selling price: {formatMoney(item.sellingPrice)}</p>
                    </div>
                  </a>
                ))
              ) : (
                <EmptyState
                  title="No inventory items found"
                  description="Create the first product or adjust the search term to see available stock records."
                />
              )}
            </div>
          </Card>

          <Card>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="section-eyebrow">Recent movements</p>
                <h2 className="mt-3 font-heading text-4xl text-foreground">Restocks, sales, and adjustments</h2>
              </div>
              <Badge>{movements.length} movement(s)</Badge>
            </div>
            <div className="mt-6 grid gap-4">
              {movements.length ? (
                movements.map((movement) => (
                  <div key={movement.id} className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-foreground">{movement.itemName}</p>
                        <p className="text-sm capitalize text-muted-foreground">
                          {movement.movementType} • {formatDate(movement.createdAt)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-foreground">
                          {movement.quantityChange > 0 ? "+" : ""}
                          {movement.quantityChange}
                        </p>
                        <p className="text-sm text-muted-foreground">New stock: {movement.resultingQuantity}</p>
                      </div>
                    </div>
                    {movement.notes ? <p className="mt-3 text-sm text-muted-foreground">{movement.notes}</p> : null}
                  </div>
                ))
              ) : (
                <EmptyState
                  title="No stock movements yet"
                  description="Restocks and product sales will create movement history here automatically."
                />
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
