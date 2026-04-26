"use client";

import Link from "next/link";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { useState } from "react";

import { navigation, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/50 bg-background/90 backdrop-blur-xl">
      <div className="bg-[#6e544a] px-4 py-2 text-center text-xs font-medium tracking-[0.15em] text-white">
        {siteConfig.announcement}
      </div>
      <div className="container flex h-20 items-center justify-between gap-4">
        <Link href="/" className="min-w-0">
          <div className="font-heading text-2xl text-[#593926] sm:text-3xl">{siteConfig.shortName}</div>
          <p className="truncate text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
            Aesthetics & Spa
          </p>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground/80 transition hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button asChild variant="secondary">
            <a href={siteConfig.messengerHref}>
              <MessageCircle className="h-4 w-4" />
              Message Us
            </a>
          </Button>
          <Button asChild>
            <Link href={siteConfig.bookingHref}>Book Now</Link>
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#c3b6b2] bg-white/70 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-white/50 bg-background/95 transition-all duration-300 lg:hidden",
          open ? "max-h-[420px]" : "max-h-0"
        )}
      >
        <div className="container flex flex-col gap-3 py-5">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl px-4 py-3 text-sm font-medium text-foreground hover:bg-white/80"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Button asChild variant="secondary" className="w-full">
              <a href={siteConfig.messengerHref}>
                <MessageCircle className="h-4 w-4" />
                Message
              </a>
            </Button>
            <Button asChild className="w-full">
              <a href={siteConfig.phoneHref}>
                <Phone className="h-4 w-4" />
                Call
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
