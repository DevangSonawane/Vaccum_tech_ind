import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
const badgeVariants = cva("glass-badge inline-flex items-center justify-center rounded-full border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden", {
    variants: {
        variant: {
            default: "bg-primary/80 text-primary-foreground border-white/25 [a&]:hover:bg-primary/90",
            secondary: "bg-secondary/70 text-secondary-foreground border-white/15 [a&]:hover:bg-secondary/80",
            destructive: "bg-destructive/80 text-white border-white/20 [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
            outline: "text-foreground border-white/20 [a&]:hover:bg-accent/10 [a&]:hover:text-accent-foreground",
            glass: "glass-badge text-foreground",
            priority_high: "bg-red-500/15 text-red-700 border-red-400/25 backdrop-blur-sm",
            priority_medium: "bg-amber-500/15 text-amber-700 border-amber-400/25 backdrop-blur-sm",
            priority_low: "bg-emerald-500/15 text-emerald-700 border-emerald-400/25 backdrop-blur-sm",
        },
    },
    defaultVariants: {
        variant: "default",
    },
});
function Badge({ className, variant, asChild = false, ...props }) {
    const Comp = asChild ? Slot : "span";
    return (<Comp data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props}/>);
}
export { Badge, badgeVariants };
