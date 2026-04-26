"use server";

import { redirect } from "next/navigation";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { loginSchema } from "@/lib/validations";

export async function signInAction(input: unknown) {
  const result = loginSchema.safeParse(input);

  if (!result.success) {
    return {
      success: false,
      error: result.error.issues[0]?.message ?? "Please check your credentials."
    };
  }

  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return {
      success: true,
      demo: true
    };
  }

  const { error } = await supabase.auth.signInWithPassword(result.data);

  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true, demo: false };
}

export async function signOutAction() {
  const supabase = await createSupabaseServerClient();

  if (supabase) {
    await supabase.auth.signOut();
  }

  redirect("/auth/login");
}
