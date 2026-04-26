"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { saveInventoryItemAction } from "@/lib/actions/admin";
import type { InventoryItem } from "@/lib/types";
import { inventoryItemSchema } from "@/lib/validations";

import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Checkbox } from "../ui/checkbox";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

export function InventoryItemForm({ initialItem }: { initialItem?: InventoryItem }) {
  const [isPending, startTransition] = useTransition();
  const form = useForm({
    resolver: zodResolver(inventoryItemSchema),
    defaultValues: {
      id: initialItem?.id ?? "",
      sku: initialItem?.sku ?? "",
      name: initialItem?.name ?? "",
      category: initialItem?.category ?? "",
      description: initialItem?.description ?? "",
      unit: initialItem?.unit ?? "piece",
      supplierName: initialItem?.supplierName ?? "",
      quantityInStock: initialItem?.quantityInStock ?? 0,
      reorderLevel: initialItem?.reorderLevel ?? 0,
      costPrice: initialItem?.costPrice ?? 0,
      sellingPrice: initialItem?.sellingPrice ?? 0,
      isActive: initialItem?.isActive ?? true
    }
  });

  return (
    <Card>
      <p className="section-eyebrow">{initialItem ? "Edit item" : "New inventory item"}</p>
      <h2 className="mt-3 font-heading text-4xl text-foreground">
        {initialItem ? initialItem.name : "Create inventory SKU"}
      </h2>
      <form
        onSubmit={form.handleSubmit((values) => {
          startTransition(async () => {
            const response = await saveInventoryItemAction(values);

            if (!response.success) {
              toast.error(response.error);
              return;
            }

            toast.success(initialItem ? "Inventory item updated." : "Inventory item created.");
          });
        })}
        className="mt-6 grid gap-4 md:grid-cols-2"
      >
        <div className="grid gap-2">
          <Label>SKU</Label>
          <Input {...form.register("sku")} placeholder="VAINE-RET-001" />
        </div>
        <div className="grid gap-2">
          <Label>Item name</Label>
          <Input {...form.register("name")} placeholder="Vaine Daily Glow Sunscreen" />
        </div>
        <div className="grid gap-2">
          <Label>Category</Label>
          <Input {...form.register("category")} placeholder="Retail or Clinic Consumable" />
        </div>
        <div className="grid gap-2">
          <Label>Unit</Label>
          <Input {...form.register("unit")} placeholder="bottle, tube, set" />
        </div>
        <div className="grid gap-2 md:col-span-2">
          <Label>Description</Label>
          <Textarea {...form.register("description")} rows={3} placeholder="What is this item used for?" />
        </div>
        <div className="grid gap-2 md:col-span-2">
          <Label>Supplier</Label>
          <Input {...form.register("supplierName")} placeholder="Glow Clinical Supply" />
        </div>
        <div className="grid gap-2">
          <Label>Quantity in stock</Label>
          <Input type="number" min="0" step="1" {...form.register("quantityInStock")} />
        </div>
        <div className="grid gap-2">
          <Label>Reorder level</Label>
          <Input type="number" min="0" step="1" {...form.register("reorderLevel")} />
        </div>
        <div className="grid gap-2">
          <Label>Cost price</Label>
          <Input type="number" min="0" step="0.01" {...form.register("costPrice")} />
        </div>
        <div className="grid gap-2">
          <Label>Selling price</Label>
          <Input type="number" min="0" step="0.01" {...form.register("sellingPrice")} />
        </div>
        <label className="flex items-center gap-3 rounded-2xl border border-[color:rgba(188,164,146,0.18)] bg-white/70 p-4 md:col-span-2">
          <Checkbox {...form.register("isActive")} />
          <span className="text-sm text-muted-foreground">Active and available for POS</span>
        </label>
        <Button type="submit" disabled={isPending} className="md:col-span-2">
          {isPending ? "Saving item..." : "Save inventory item"}
        </Button>
      </form>
    </Card>
  );
}
