import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { AdminShell } from "@/components/layout/admin-shell";
import { getCurrentUserContext } from "@/lib/server/clinic-data";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUserContext();

  if (!user.isDemo && !user.user) {
    redirect("/auth/login");
  }

  return <AdminShell user={user}>{children}</AdminShell>;
}
