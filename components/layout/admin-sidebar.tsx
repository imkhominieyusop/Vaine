"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { adminNavigation } from "@/lib/content/site";
import { cn } from "@/lib/utils";

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-72 shrink-0 flex-col border-r border-[color:rgba(188,164,146,0.18)] bg-[rgba(250,247,245,0.92)] px-5 py-6 lg:flex">
      <div className="rounded-[28px] border border-white/70 bg-white/92 p-5 shadow-soft">
        <p className="font-heading text-4xl text-foreground">Vaine</p>
        <p className="mt-1 text-xs uppercase tracking-[0.26em] text-muted-foreground">Management System</p>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          Reception, treatment history, leads, retail sales, and supply visibility in one clinic workspace.
        </p>
      </div>
      <nav className="mt-6 grid gap-2">
        {adminNavigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "rounded-2xl px-4 py-3 text-sm font-medium transition",
              pathname === item.href ? "bg-primary text-primary-foreground shadow-soft" : "text-muted-foreground hover:bg-white hover:text-foreground"
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
