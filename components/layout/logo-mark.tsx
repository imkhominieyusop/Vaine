import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function LogoMark({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-3", className)}>
      
      <Image
        src="/images/vaine/vaine-logo.png"
        alt="Vaine Logo"
        width={44}
        height={44}
        className="rounded-full object-cover"
      />

      <div className="space-y-0.5">
        <p className={cn("font-heading text-[1.9rem] leading-none text-foreground", compact && "text-[1.65rem]")}>
          Vaine
        </p>
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Aesthetics & Spa
        </p>
      </div>
    </Link>
  );
}