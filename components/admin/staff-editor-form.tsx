"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { removeStaffAction, saveStaffAction } from "@/lib/actions/admin";
import type { StaffMember } from "@/lib/types";
import { staffFormSchema } from "@/lib/validations";

import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Checkbox } from "../ui/checkbox";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

export function StaffEditorForm({ initialStaff }: { initialStaff?: StaffMember }) {
  const [isPending, startTransition] = useTransition();
  const [isRemoving, startRemoveTransition] = useTransition();
  const router = useRouter();
  const form = useForm({
    resolver: zodResolver(staffFormSchema),
    defaultValues: {
      id: initialStaff?.id ?? "",
      fullName: initialStaff?.fullName ?? "",
      title: initialStaff?.title ?? "",
      email: initialStaff?.email ?? "",
      phone: initialStaff?.phone ?? "",
      bio: initialStaff?.bio ?? "",
      specialties: initialStaff?.specialties.join(", ") ?? "",
      color: initialStaff?.color ?? "from-amber-200 to-rose-200",
      isActive: initialStaff?.isActive ?? true
    }
  });

  useEffect(() => {
    form.reset({
      id: initialStaff?.id ?? "",
      fullName: initialStaff?.fullName ?? "",
      title: initialStaff?.title ?? "",
      email: initialStaff?.email ?? "",
      phone: initialStaff?.phone ?? "",
      bio: initialStaff?.bio ?? "",
      specialties: initialStaff?.specialties.join(", ") ?? "",
      color: initialStaff?.color ?? "from-amber-200 to-rose-200",
      isActive: initialStaff?.isActive ?? true
    });
  }, [form, initialStaff]);

  return (
    <Card>
      <p className="section-eyebrow">{initialStaff ? "Edit staff" : "Add team member"}</p>
      <h3 className="mt-3 font-heading text-4xl text-foreground">
        {initialStaff ? initialStaff.fullName : "Create a staff profile"}
      </h3>
      <form
        onSubmit={form.handleSubmit((values) => {
          startTransition(async () => {
            const response = await saveStaffAction(values);

            if (!response.success) {
              toast.error(response.error);
              return;
            }

            toast.success("Staff profile saved.");
            router.refresh();

            if (!initialStaff) {
              form.reset({
                id: "",
                fullName: "",
                title: "",
                email: "",
                phone: "",
                bio: "",
                specialties: "",
                color: "from-amber-200 to-rose-200",
                isActive: true
              });
            }
          });
        })}
        className="mt-6 grid gap-4 md:grid-cols-2"
      >
        <div className="grid gap-2">
          <Label>Full name</Label>
          <Input {...form.register("fullName")} />
        </div>
        <div className="grid gap-2">
          <Label>Title</Label>
          <Input {...form.register("title")} />
        </div>
        <div className="grid gap-2">
          <Label>Email</Label>
          <Input type="email" {...form.register("email")} />
        </div>
        <div className="grid gap-2">
          <Label>Phone</Label>
          <Input {...form.register("phone")} />
        </div>
        <div className="grid gap-2 md:col-span-2">
          <Label>Bio</Label>
          <Textarea {...form.register("bio")} />
        </div>
        <div className="grid gap-2 md:col-span-2">
          <Label>Specialties</Label>
          <Input {...form.register("specialties")} placeholder="Facial Services, Lash, Doctor’s Procedure" />
        </div>
        <div className="grid gap-2 md:col-span-2">
          <Label>Gradient token</Label>
          <Input {...form.register("color")} placeholder="from-amber-200 to-rose-200" />
        </div>
        <label className="flex items-center gap-3 rounded-2xl border border-[color:rgba(188,164,146,0.18)] bg-white/70 p-4 md:col-span-2">
          <Checkbox {...form.register("isActive")} />
          <span className="text-sm text-muted-foreground">Active staff member</span>
        </label>
        <Button type="submit" disabled={isPending} className="md:col-span-2">
          {isPending ? "Saving..." : "Save staff member"}
        </Button>
        {initialStaff ? (
          <Button
            type="button"
            variant="outline"
            disabled={isRemoving}
            className="md:col-span-2"
            onClick={() => {
              if (!window.confirm(`Remove ${initialStaff.fullName} from active staff?`)) {
                return;
              }

              startRemoveTransition(async () => {
                const response = await removeStaffAction({ id: initialStaff.id });

                if (!response.success) {
                  toast.error(response.error);
                  return;
                }

                toast.success("Staff member removed.");
                router.push("/admin/staff");
                router.refresh();
              });
            }}
          >
            {isRemoving ? "Removing..." : "Remove staff member"}
          </Button>
        ) : null}
      </form>
    </Card>
  );
}
