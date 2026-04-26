import { cn } from "@/lib/utils";

export function StatusPill({ value }: { value: string }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em]",
        value === "Confirmed" && "bg-emerald-100 text-emerald-700",
        value === "Completed" && "bg-sky-100 text-sky-700",
        value === "New" && "bg-amber-100 text-amber-700",
        value === "Rescheduled" && "bg-violet-100 text-violet-700",
        value === "Cancelled" && "bg-rose-100 text-rose-700",
        value === "No-show" && "bg-slate-200 text-slate-700",
        value === "Booked" && "bg-emerald-100 text-emerald-700",
        value === "Contacted" && "bg-sky-100 text-sky-700",
        value === "New Lead" && "bg-amber-100 text-amber-700",
        value === "Follow-up" && "bg-violet-100 text-violet-700",
        value === "No Response" && "bg-slate-200 text-slate-700",
        value === "Won" && "bg-emerald-100 text-emerald-700",
        value === "Lost" && "bg-rose-100 text-rose-700"
      )}
    >
      {value}
    </span>
  );
}
