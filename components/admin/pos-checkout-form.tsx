"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import { useTransition } from "react";
import { toast } from "sonner";

import { createPosSaleAction } from "@/lib/actions/admin";
import { formatMoney } from "@/lib/format";
import type { InventoryItem, ServiceSeed } from "@/lib/types";
import { paymentMethods } from "@/lib/types";
import { type PosSaleFormValues, posSaleSchema } from "@/lib/validations";

import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select } from "../ui/select";
import { Textarea } from "../ui/textarea";

type ClientOption = {
  id: string;
  fullName: string;
  phone: string;
  email: string;
};

function getStartingItem(services: ServiceSeed[], inventoryItems: InventoryItem[]): PosSaleFormValues["items"][number] {
  if (services.length) {
    return {
      itemType: "service",
      referenceId: services[0]?.slug ?? "",
      quantity: 1
    };
  }

  return {
    itemType: "product",
    referenceId: inventoryItems.find((item) => item.quantityInStock > 0)?.id ?? inventoryItems[0]?.id ?? "",
    quantity: 1
  };
}

export function PosCheckoutForm({
  clients,
  services,
  inventoryItems
}: {
  clients: ClientOption[];
  services: ServiceSeed[];
  inventoryItems: InventoryItem[];
}) {
  const [isPending, startTransition] = useTransition();
  const servicePriceBySlug = new Map(
    services.map((service) => [service.slug, service.promoPrice ?? service.price ?? service.minPrice ?? 0])
  );
  const serviceNameBySlug = new Map(services.map((service) => [service.slug, service.name]));
  const inventoryById = new Map(inventoryItems.map((item) => [item.id, item]));

  const form = useForm({
    resolver: zodResolver(posSaleSchema),
    defaultValues: {
      clientId: "",
      walkInName: "",
      paymentMethod: "GCash",
      discountAmount: 0,
      notes: "",
      items: [getStartingItem(services, inventoryItems)]
    }
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "items"
  });

  const watchedItems = form.watch("items");
  const selectedClientId = form.watch("clientId");
  const discountAmount = Number(form.watch("discountAmount") ?? 0);
  const errors = form.formState.errors;

  const lineTotals = watchedItems.map((item) => {
    const quantity = Number(item?.quantity ?? 0);

    if (item?.itemType === "product") {
      const product = inventoryById.get(item.referenceId);
      return (product?.sellingPrice ?? 0) * quantity;
    }

    return (servicePriceBySlug.get(item?.referenceId ?? "") ?? 0) * quantity;
  });

  const subtotal = lineTotals.reduce((total, amount) => total + amount, 0);
  const totalAmount = Math.max(subtotal - discountAmount, 0);

  return (
    <Card>
      <p className="section-eyebrow">POS checkout</p>
      <h2 className="mt-3 font-heading text-5xl text-foreground">Counter sales and service checkout</h2>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
        Use this for walk-ins, retail product sales, or front desk checkout after a completed treatment.
      </p>

      <form
        onSubmit={form.handleSubmit((values) => {
          startTransition(async () => {
            const response = await createPosSaleAction({
              ...values,
              clientId: values.clientId || null,
              walkInName: values.walkInName?.trim() || null
            });

            if (!response.success) {
              toast.error(response.error);
              return;
            }

            toast.success(`Sale ${response.saleNumber} saved for ${formatMoney(response.totalAmount)}.`);
            form.reset({
              clientId: "",
              walkInName: "",
              paymentMethod: values.paymentMethod,
              discountAmount: 0,
              notes: "",
              items: [getStartingItem(services, inventoryItems)]
            });
          });
        })}
        className="mt-6 grid gap-5"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-2">
            <Label>Saved client</Label>
            <Select
              {...form.register("clientId", {
                onChange: (event) => {
                  if (event.target.value) {
                    form.setValue("walkInName", "");
                  }
                }
              })}
            >
              <option value="">Walk-in or no saved client</option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.fullName} • {client.phone}
                </option>
              ))}
            </Select>
          </div>
          <div className="grid gap-2">
            <Label>Walk-in name</Label>
            <Input
              {...form.register("walkInName")}
              placeholder={selectedClientId ? "Client selected from list above" : "Enter walk-in guest name"}
            />
            {errors.walkInName?.message ? (
              <p className="text-xs text-rose-600">{String(errors.walkInName.message)}</p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-2">
            <Label>Payment method</Label>
            <Select {...form.register("paymentMethod")}>
              {paymentMethods.map((method) => (
                <option key={method} value={method}>
                  {method}
                </option>
              ))}
            </Select>
          </div>
          <div className="grid gap-2">
            <Label>Discount</Label>
            <Input type="number" min="0" step="0.01" {...form.register("discountAmount")} />
          </div>
        </div>

        <div className="rounded-[26px] border border-[color:rgba(188,164,146,0.2)] bg-[rgba(255,250,246,0.84)] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-foreground">Line items</p>
              <p className="text-sm text-muted-foreground">Mix clinic services and retail products in one checkout.</p>
            </div>
            <Button
              type="button"
              variant="secondary"
              onClick={() => append(getStartingItem(services, inventoryItems))}
            >
              Add item
            </Button>
          </div>

          <div className="mt-5 grid gap-4">
            {fields.map((field, index) => {
              const currentItem = watchedItems[index];
              const currentType = currentItem?.itemType ?? "service";
              const currentName =
                currentType === "service"
                  ? serviceNameBySlug.get(currentItem?.referenceId ?? "") ?? "Service"
                  : inventoryById.get(currentItem?.referenceId ?? "")?.name ?? "Product";

              return (
                <div
                  key={field.id}
                  className="grid gap-3 rounded-[24px] border border-[color:rgba(188,164,146,0.16)] bg-white/90 p-4 md:grid-cols-[0.85fr_1.35fr_0.56fr_auto]"
                >
                  <div className="grid gap-2">
                    <Label>Type</Label>
                    <Select
                      {...form.register(`items.${index}.itemType` as const, {
                        onChange: (event) => {
                          const nextType = event.target.value;
                          form.setValue(
                            `items.${index}.referenceId`,
                            nextType === "service"
                              ? services[0]?.slug ?? ""
                              : inventoryItems.find((item) => item.quantityInStock > 0)?.id ?? inventoryItems[0]?.id ?? ""
                          );
                        }
                      })}
                    >
                      <option value="service">Service</option>
                      <option value="product">Product</option>
                    </Select>
                  </div>

                  <div className="grid gap-2">
                    <Label>{currentType === "service" ? "Service" : "Product"}</Label>
                    <Select {...form.register(`items.${index}.referenceId` as const)}>
                      {currentType === "service" ? (
                        services.length ? (
                          <>
                            {services.map((service) => (
                              <option key={service.slug} value={service.slug}>
                                {service.name} • {formatMoney(service.promoPrice ?? service.price ?? service.minPrice ?? 0)}
                              </option>
                            ))}
                          </>
                        ) : (
                          <option value="">No services available</option>
                        )
                      ) : inventoryItems.length ? (
                        <>
                          {inventoryItems.map((item) => (
                            <option key={item.id} value={item.id} disabled={item.quantityInStock <= 0}>
                              {item.name} • {formatMoney(item.sellingPrice)} • {item.quantityInStock} in stock
                            </option>
                          ))}
                        </>
                      ) : (
                        <option value="">No inventory items available</option>
                      )}
                    </Select>
                    {errors.items?.[index]?.referenceId?.message ? (
                      <p className="text-xs text-rose-600">{String(errors.items[index]?.referenceId?.message)}</p>
                    ) : null}
                  </div>

                  <div className="grid gap-2">
                    <Label>Qty</Label>
                    <Input type="number" min="1" step="1" {...form.register(`items.${index}.quantity` as const)} />
                    {errors.items?.[index]?.quantity?.message ? (
                      <p className="text-xs text-rose-600">{String(errors.items[index]?.quantity?.message)}</p>
                    ) : null}
                  </div>

                  <div className="flex items-end gap-2">
                    <div className="min-w-28 rounded-2xl bg-[rgba(250,244,238,1)] px-4 py-3 text-sm">
                      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Line total</p>
                      <p className="mt-2 font-semibold text-foreground">{formatMoney(lineTotals[index] ?? 0)}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{currentName}</p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => remove(index)}
                      disabled={fields.length === 1}
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
          <div className="grid gap-2">
            <Label>Additional notes</Label>
            <Textarea
              {...form.register("notes")}
              rows={4}
              placeholder="Optional cashier note, applied offer, or product reminder"
            />
          </div>
          <div className="rounded-[24px] border border-[color:rgba(188,164,146,0.2)] bg-[rgba(255,250,246,0.92)] p-5 md:min-w-72">
            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold text-foreground">{formatMoney(subtotal)}</span>
            </div>
            <div className="mt-3 flex items-center justify-between gap-4 text-sm">
              <span className="text-muted-foreground">Discount</span>
              <span className="font-semibold text-foreground">{formatMoney(discountAmount)}</span>
            </div>
            <div className="mt-4 border-t border-[color:rgba(188,164,146,0.18)] pt-4">
              <div className="flex items-center justify-between gap-4">
                <span className="section-eyebrow">Total</span>
                <span className="font-heading text-4xl text-foreground">{formatMoney(totalAmount)}</span>
              </div>
            </div>
            <Button type="submit" disabled={isPending} className="mt-5 w-full">
              {isPending ? "Processing sale..." : "Complete sale"}
            </Button>
          </div>
        </div>
      </form>
    </Card>
  );
}
