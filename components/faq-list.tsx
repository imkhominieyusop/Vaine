"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function FaqList({ items }: { items: { question: string; answer: string }[] }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const open = index === openIndex;
        return (
          <Card
            key={item.question}
            className={cn("cursor-pointer border-[#efe4de] bg-white/85 p-0", open && "border-primary/30")}
            onClick={() => setOpenIndex(open ? -1 : index)}
          >
            <div className="flex items-start justify-between gap-6 p-6">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-foreground">{item.question}</h3>
                <div
                  className={cn(
                    "grid overflow-hidden text-sm leading-7 text-muted-foreground transition-all duration-300",
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <p className="overflow-hidden">{item.answer}</p>
                </div>
              </div>
              <div className="rounded-full border border-[#ead8cf] bg-white p-2 text-primary">
                {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
