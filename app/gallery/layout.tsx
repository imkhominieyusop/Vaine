import type { ReactNode } from "react";

import { MarketingPageFrame } from "@/components/layout/marketing-page-frame";

export default function GalleryLayout({ children }: { children: ReactNode }) {
  return <MarketingPageFrame>{children}</MarketingPageFrame>;
}
