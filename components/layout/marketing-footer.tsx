import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { marketingNavigation, siteConfig } from "@/lib/content/site";

import { LogoMark } from "./logo-mark";

export function MarketingFooter() {
  return (
    <footer className="relative z-10 border-t border-[color:rgba(188,164,146,0.18)] bg-[rgba(248,242,236,0.95)]">
      <div className="container grid gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr_0.8fr]">
        <div className="space-y-5">
          <LogoMark />
          <p className="max-w-xl text-sm leading-7 text-muted-foreground">
            Elegant booking, consultation, and clinic communication for premium aesthetic, wellness, and spa care in
            Pagadian City.
          </p>
          <div className="flex flex-wrap gap-2">
            {siteConfig.paymentMethods.map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">Navigate</p>
          <div className="grid gap-3">
            {marketingNavigation.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-foreground transition hover:text-primary">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">Contact</p>
          <div className="grid gap-3 text-sm text-foreground">
            <a href={siteConfig.mapHref} target="_blank" rel="noreferrer" className="transition hover:text-primary">
              {siteConfig.location}
            </a>
            <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <a href={siteConfig.instagramHref} target="_blank" rel="noreferrer">
              {siteConfig.instagramHandle}
            </a>
            <Link href="/auth/login" className="text-primary transition hover:text-foreground">
              Staff login
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-[color:rgba(188,164,146,0.18)]">
        <div className="container flex flex-col gap-2 py-4 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>{siteConfig.businessName}</p>
          <p>{siteConfig.managementLabel}</p>
        </div>
      </div>
    </footer>
  );
}
