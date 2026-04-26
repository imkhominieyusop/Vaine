"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { signInAction } from "@/lib/actions/auth";
import { loginSchema, type LoginFormValues } from "@/lib/validations";

import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

export function LoginForm({ nextPath }: { nextPath?: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  });

  async function onSubmit(values: LoginFormValues) {
    startTransition(async () => {
      const response = await signInAction(values);

      if (!response.success) {
        toast.error(response.error);
        return;
      }

      if (response.demo) {
        toast.success("Supabase is not configured, so demo admin mode is active.");
      }

      router.push(nextPath ?? "/admin");
      router.refresh();
    });
  }

  const errors = form.formState.errors;

  return (
    <Card className="mx-auto max-w-xl">
      <p className="section-eyebrow">Protected access</p>
      <h1 className="mt-3 font-heading text-5xl text-foreground">Admin Login</h1>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">
        Sign in with your Supabase-authenticated clinic account. If Supabase is not configured yet, the app falls back
        to demo admin mode for previewing the dashboard.
      </p>
      <form onSubmit={form.handleSubmit(onSubmit)} className="mt-8 grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" {...form.register("email")} />
          {errors.email?.message ? <p className="text-xs text-rose-600">{errors.email.message}</p> : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" {...form.register("password")} />
          {errors.password?.message ? <p className="text-xs text-rose-600">{errors.password.message}</p> : null}
        </div>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </Card>
  );
}
