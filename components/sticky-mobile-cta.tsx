import Link from "next/link";
import { CalendarDays, MessageCircle } from "lucide-react";

import { siteConfig } from "@/data/site";

export function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/60 bg-background/95 p-3 shadow-[0_-12px_40px_rgba(89,57,38,0.12)] backdrop-blur-lg md:hidden">
      <div className="grid grid-cols-2 gap-3">
        <a
          href={siteConfig.messengerHref}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#c3b6b2] bg-white px-4 py-3 text-sm font-semibold text-foreground"
        >
          <MessageCircle className="h-4 w-4" />
          Message Us
        </a>
        <Link
          href="/booking?source=Sticky%20Mobile%20CTA&page_origin=sticky-mobile-cta"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white"
        >
          <CalendarDays className="h-4 w-4" />
          Book Now
        </Link>
      </div>
    </div>
  );
}
