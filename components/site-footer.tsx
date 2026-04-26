import Link from "next/link";
import { Clock3, MapPin, MessageCircle, Phone } from "lucide-react";

import { navigation, siteConfig } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/60 bg-[#efe8e5]">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.2fr_0.8fr_1fr]">
        <div className="space-y-4">
          <p className="font-heading text-3xl text-[#593926]">{siteConfig.name}</p>
          <p className="max-w-md text-sm leading-7 text-muted-foreground">{siteConfig.description}</p>
          <p className="text-sm text-muted-foreground">
            Premium clinic and spa care in Pagadian City. Results may vary.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">Navigate</h3>
          <div className="grid gap-3">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-foreground/80 hover:text-primary">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">Visit or Inquire</h3>
          <div className="space-y-3 text-sm text-muted-foreground">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-primary" />
              <span>{siteConfig.address}</span>
            </p>
            <p className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-primary" />
              <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>
            </p>
            <p className="flex items-center gap-3">
              <MessageCircle className="h-4 w-4 text-primary" />
              <a href={siteConfig.messengerHref}>Send a message</a>
            </p>
            <p className="flex items-center gap-3">
              <Clock3 className="h-4 w-4 text-primary" />
              <span>Appointments and promo inquiries welcomed daily.</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
