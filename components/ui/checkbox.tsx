import * as React from "react";

import { cn } from "@/lib/utils";

export const Checkbox = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        type="checkbox"
        className={cn(
          "mt-1 h-4 w-4 rounded border-[color:rgba(182,159,141,0.45)] text-primary focus:ring-primary/20",
          className
        )}
        {...props}
      />
    );
  }
);

Checkbox.displayName = "Checkbox";
