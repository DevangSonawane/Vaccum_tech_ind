import * as React from "react";
import { cn } from "@/lib/utils";
function Progress({ className, value, ...props }) {
    const effectiveValue = Math.min(100, Math.max(0, value ?? 0));
    return (<div data-slot="progress" className={cn("glass rounded-full overflow-hidden h-2 bg-white/10", className)} {...props}>
      <div className="h-full rounded-full bg-gradient-to-r from-primary/80 to-primary transition-all duration-500" style={{
            width: `${effectiveValue}%`,
            boxShadow: "0 0 10px hsl(var(--primary) / 0.50)",
        }}/>
    </div>);
}
export { Progress };
