import Link from "next/link";
import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/content/site";
import type { CurrentUserContext } from "@/lib/server/clinic-data";

import { AdminSidebar } from "./admin-sidebar";

export function AdminShell({
  children,
  user
}: {
  children: ReactNode;
  user: CurrentUserContext;
}) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(215,177,146,0.14),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(195,182,178,0.18),_transparent_28%),linear-gradient(180deg,_rgba(252,250,249,1),_rgba(246,241,238,1))]">
      <div className="flex min-h-screen">
        <AdminSidebar />
        <div className="flex min-h-screen flex-1 flex-col">
          <header className="border-b border-[color:rgba(188,164,146,0.18)] bg-[rgba(255,251,247,0.9)] backdrop-blur-xl">
            <div className="container flex min-h-[84px] items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">Clinic workspace</p>
                <h1 className="font-heading text-3xl text-foreground md:text-4xl">{siteConfig.managementLabel}</h1>
              </div>
              <div className="flex items-center gap-3">
                {user.isDemo ? <Badge>Demo mode</Badge> : <Badge>{user.profile?.role ?? "staff"}</Badge>}
                <div className="hidden text-right md:block">
                  <p className="text-sm font-semibold text-foreground">{user.profile?.fullName ?? "Clinic User"}</p>
                  <p className="text-xs text-muted-foreground">{user.user?.email ?? siteConfig.email}</p>
                </div>
                <Button asChild variant="secondary" size="sm">
                  <Link href="/booking">New booking</Link>
                </Button>
              </div>
            </div>
          </header>
          <div className="container flex-1 py-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
