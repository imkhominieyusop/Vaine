"use client";

import { MessageCircleMore } from "lucide-react";

import { siteConfig } from "@/data/site";
import { isPlaceholder } from "@/lib/ghl";

export function FloatingChatButton() {
  const hasWidget = !isPlaceholder(siteConfig.ghl.chatWidget);

  return (
    <>
      {!isPlaceholder(siteConfig.ghl.chatWidgetScript) ? (
        <script dangerouslySetInnerHTML={{ __html: siteConfig.ghl.chatWidgetScript }} />
      ) : null}

      <a
        href={hasWidget ? siteConfig.ghl.chatWidget : siteConfig.messengerHref}
        className="fixed bottom-24 right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#593926] text-white shadow-soft transition hover:scale-[1.03] md:bottom-6 md:right-6"
        aria-label="Open chat"
      >
        <MessageCircleMore className="h-6 w-6" />
      </a>
    </>
  );
}
