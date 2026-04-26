"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { saveServiceAction } from "@/lib/actions/admin";
import type { ServiceCategorySeed, ServiceSeed } from "@/lib/types";
import { serviceFormSchema } from "@/lib/validations";

import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Checkbox } from "../ui/checkbox";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select } from "../ui/select";
import { Textarea } from "../ui/textarea";

export function ServiceEditorForm({
  categories,
  initialService
}: {
  categories: ServiceCategorySeed[];
  initialService?: ServiceSeed;
}) {
  const [isPending, startTransition] = useTransition();
  const form = useForm({
    resolver: zodResolver(serviceFormSchema),
    defaultValues: {
      id: initialService ? initialService.slug : "",
      slug: initialService?.slug ?? "",
      categorySlug: initialService?.categorySlug ?? categories[0]?.slug ?? "",
      name: initialService?.name ?? "",
      description: initialService?.description ?? "",
      durationMinutes: initialService?.durationMinutes ?? 60,
      price: initialService?.price ?? undefined,
      minPrice: initialService?.minPrice ?? undefined,
      maxPrice: initialService?.maxPrice ?? undefined,
      regularPrice: initialService?.regularPrice ?? undefined,
      promoPrice: initialService?.promoPrice ?? undefined,
      priceLabel: initialService?.priceLabel ?? "",
      requiresConsultation: initialService?.requiresConsultation ?? false,
      featured: initialService?.featured ?? false,
      isActive: initialService?.isActive ?? true
    }
  });

  const errors = form.formState.errors;

  return (
    <Card>
      <p className="section-eyebrow">{initialService ? "Edit service" : "Create service"}</p>
      <h3 className="mt-3 font-heading text-4xl text-foreground">
        {initialService ? initialService.name : "Add a service"}
      </h3>
      <form
        onSubmit={form.handleSubmit((values) => {
          startTransition(async () => {
            const response = await saveServiceAction(values);

            if (!response.success) {
              toast.error(response.error);
              return;
            }

            toast.success("Service saved.");
          });
        })}
        className="mt-6 grid gap-4 md:grid-cols-2"
      >
        <div className="grid gap-2">
          <Label>Category</Label>
          <Select {...form.register("categorySlug")}>
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.name}
              </option>
            ))}
          </Select>
        </div>
        <div className="grid gap-2">
          <Label>Slug</Label>
          <Input {...form.register("slug")} />
          {errors.slug?.message ? <p className="text-xs text-rose-600">{String(errors.slug.message)}</p> : null}
        </div>
        <div className="grid gap-2 md:col-span-2">
          <Label>Name</Label>
          <Input {...form.register("name")} />
        </div>
        <div className="grid gap-2 md:col-span-2">
          <Label>Description</Label>
          <Textarea {...form.register("description")} />
        </div>
        <div className="grid gap-2">
          <Label>Duration (minutes)</Label>
          <Input type="number" {...form.register("durationMinutes")} />
        </div>
        <div className="grid gap-2">
          <Label>Price</Label>
          <Input type="number" {...form.register("price")} />
        </div>
        <div className="grid gap-2">
          <Label>Min price</Label>
          <Input type="number" {...form.register("minPrice")} />
        </div>
        <div className="grid gap-2">
          <Label>Max price</Label>
          <Input type="number" {...form.register("maxPrice")} />
        </div>
        <div className="grid gap-2">
          <Label>Regular price</Label>
          <Input type="number" {...form.register("regularPrice")} />
        </div>
        <div className="grid gap-2">
          <Label>Promo price</Label>
          <Input type="number" {...form.register("promoPrice")} />
        </div>
        <div className="grid gap-2 md:col-span-2">
          <Label>Display price label</Label>
          <Input {...form.register("priceLabel")} placeholder="Starts at ₱8,000" />
        </div>
        <label className="flex items-center gap-3 rounded-2xl border border-[color:rgba(188,164,146,0.18)] bg-white/70 p-4">
          <Checkbox {...form.register("requiresConsultation")} />
          <span className="text-sm text-muted-foreground">Requires consultation</span>
        </label>
        <label className="flex items-center gap-3 rounded-2xl border border-[color:rgba(188,164,146,0.18)] bg-white/70 p-4">
          <Checkbox {...form.register("featured")} />
          <span className="text-sm text-muted-foreground">Featured on the homepage</span>
        </label>
        <Button type="submit" disabled={isPending} className="md:col-span-2">
          {isPending ? "Saving..." : "Save service"}
        </Button>
      </form>
    </Card>
  );
}
