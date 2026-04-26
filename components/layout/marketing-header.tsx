"use client";

import Link from "next/link";
import { Instagram, MapPin, Menu, PhoneCall } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { marketingNavigation, siteConfig } from "@/lib/content/site";
import { cn } from "@/lib/utils";

import { LogoMark } from "./logo-mark";

export function MarketingHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-30 border-b border-white/60 bg-[rgba(248,248,248,0.88)] backdrop-blur-xl">
      <div className="border-b border-[color:rgba(144,131,127,0.12)]">
        <div className="container flex min-h-[40px] flex-wrap items-center justify-between gap-3 text-[11px] text-muted-foreground">
          <div className="flex flex-wrap items-center gap-4">
            <a href={siteConfig.phoneHref} className="inline-flex items-center gap-2 transition hover:text-foreground">
              <PhoneCall className="h-3.5 w-3.5" />
              {siteConfig.phoneDisplay}
            </a>
            <a
              href={siteConfig.instagramHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition hover:text-foreground"
            >
              <Instagram className="h-3.5 w-3.5" />
              {siteConfig.instagramHandle}
            </a>
          </div>
          <a href={siteConfig.mapHref} target="_blank" rel="noreferrer" className="hidden items-center gap-2 md:inline-flex">
            <MapPin className="h-3.5 w-3.5" />
            {siteConfig.location}
          </a>
        </div>
      </div>
      <div className="container flex min-h-[84px] items-center justify-between gap-4">
        <LogoMark compact />
        <nav className="hidden items-center gap-1 lg:flex">
          {marketingNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition hover:bg-white/75",
                isActive(item.href) ? "bg-white text-foreground shadow-sm" : "text-muted-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <div className="text-right">
            <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">Pagadian City Clinic</p>
            <p className="text-sm font-medium text-foreground">Premium Aesthetic and Spa Care</p>
          </div>
          <Button asChild>
            <Link href="/booking">{siteConfig.bookingLabel}</Link>
          </Button>
        </div>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/15 bg-white/80 lg:hidden"
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>
      {open ? (
        <div className="border-t border-white/70 bg-[rgba(248,248,248,0.96)] lg:hidden">
          <div className="container flex flex-col gap-2 py-4">
            {marketingNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-2xl px-4 py-3 text-sm font-medium transition",
                  isActive(item.href) ? "bg-white text-foreground" : "text-muted-foreground hover:bg-white/70"
                )}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={siteConfig.phoneHref}
              className="mt-2 inline-flex items-center gap-2 rounded-2xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
            >
              <PhoneCall className="h-4 w-4" />
              {siteConfig.phoneDisplay}
            </a>
            <Link
              href="/booking"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-2xl border border-primary/10 bg-white px-4 py-3 text-sm font-medium text-foreground"
            >
              Book an Appointment
            </Link>
            <a
              href={siteConfig.mapHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border border-primary/10 bg-white px-4 py-3 text-sm font-medium text-foreground"
            >
              <MapPin className="h-4 w-4" />
              Open location
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
