"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { createInventoryAdjustmentAction } from "@/lib/actions/admin";
import { formatMoney } from "@/lib/format";
import type { InventoryItem } from "@/lib/types";
import { inventoryMovementTypes } from "@/lib/types";
import { inventoryAdjustmentSchema } from "@/lib/validations";

import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select } from "../ui/select";
import { Textarea } from "../ui/textarea";

export function InventoryAdjustmentForm({ inventoryItems }: { inventoryItems: InventoryItem[] }) {
  const [isPending, startTransition] = useTransition();
  const form = useForm({
    resolver: zodResolver(inventoryAdjustmentSchema),
    defaultValues: {
      inventoryItemId: inventoryItems[0]?.id ?? "",
      movementType: "restock" as const,
      quantityChange: 1,
      notes: ""
    }
  });

  const selectedItemId = form.watch("inventoryItemId");
  const selectedItem = inventoryItems.find((item) => item.id === selectedItemId);

  return (
    <Card>
      <p className="section-eyebrow">Stock adjustment</p>
      <h2 className="mt-3 font-heading text-4xl text-foreground">Record stock movement</h2>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">
        Use positive values for restocks. For sale and waste, the form will convert the number into a stock deduction.
      </p>

      <form
        onSubmit={form.handleSubmit((values) => {
          startTransition(async () => {
            const absoluteQuantity = Math.abs(Number(values.quantityChange));
            let quantityChange = Number(values.quantityChange);

            if (values.movementType === "sale" || values.movementType === "waste") {
              quantityChange = absoluteQuantity * -1;
            } else if (values.movementType === "restock") {
              quantityChange = absoluteQuantity;
            }

            const response = await createInventoryAdjustmentAction({
              ...values,
              quantityChange
            });

            if (!response.success) {
              toast.error(response.error);
              return;
            }

            toast.success("Inventory movement recorded.");
            form.reset({
              inventoryItemId: values.inventoryItemId,
              movementType: values.movementType,
              quantityChange: 1,
              notes: ""
            });
          });
        })}
        className="mt-6 grid gap-4"
      >
        <div className="grid gap-2">
          <Label>Inventory item</Label>
          <Select {...form.register("inventoryItemId")}>
            {inventoryItems.length ? (
              inventoryItems.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} • {item.quantityInStock} in stock
                </option>
              ))
            ) : (
              <option value="">No inventory items yet</option>
            )}
          </Select>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-2">
            <Label>Movement type</Label>
            <Select {...form.register("movementType")}>
              {inventoryMovementTypes.map((movementType) => (
                <option key={movementType} value={movementType}>
                  {movementType}
                </option>
              ))}
            </Select>
          </div>
          <div className="grid gap-2">
            <Label>Quantity change</Label>
            <Input type="number" step="1" {...form.register("quantityChange")} />
          </div>
        </div>

        {selectedItem ? (
          <div className="rounded-[24px] bg-[rgba(255,250,246,0.86)] p-4 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">{selectedItem.name}</p>
            <p className="mt-2">
              Current stock: {selectedItem.quantityInStock} {selectedItem.unit}
            </p>
            <p>
              Reorder level: {selectedItem.reorderLevel} • Selling price: {formatMoney(selectedItem.sellingPrice)}
            </p>
          </div>
        ) : null}

        <div className="grid gap-2">
          <Label>Notes</Label>
          <Textarea {...form.register("notes")} rows={3} placeholder="Restock, wastage, spoilage, or internal note" />
        </div>

        <Button type="submit" disabled={isPending || !inventoryItems.length}>
          {isPending ? "Saving movement..." : "Record movement"}
        </Button>
      </form>
    </Card>
  );
}
