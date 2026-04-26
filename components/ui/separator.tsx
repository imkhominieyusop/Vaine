import { cn } from "@/lib/utils";

export function Separator({ className }: { className?: string }) {
  return <div className={cn("h-px w-full bg-[color:rgba(188,164,146,0.18)]", className)} />;
}
