import * as React from "react";
import { cn } from "@/lib/utils";
function Input({ className, type, ...props }) {
    return (<input type={type} data-slot="input" className={cn("glass-input rounded-xl px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none ring-0 focus-visible:ring-0", "file:text-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium", "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50", "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", className)} {...props}/>);
}
export { Input };
