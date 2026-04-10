import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
const buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none motion-reduce:transform-none active:scale-[0.99] [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", {
    variants: {
        variant: {
            default: [
                "relative overflow-hidden",
                "bg-primary/80 text-primary-foreground",
                "border border-white/25",
                "shadow-[0_2px_8px_rgb(0,0,0,0.10),inset_0_1px_0_rgb(255,255,255,0.30)]",
                "hover:bg-primary/90 hover:-translate-y-px hover:shadow-[0_4px_16px_rgb(0,0,0,0.14),inset_0_1px_0_rgb(255,255,255,0.35)]",
                "active:translate-y-0 active:shadow-[0_1px_4px_rgb(0,0,0,0.10)]",
                "before:absolute before:inset-0 before:bg-gradient-to-b before:from-white/20 before:to-transparent before:pointer-events-none",
                "transition-all duration-200",
            ].join(" "),
            destructive: "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
            outline: [
                "glass-button",
                "text-foreground",
                "hover:text-accent-foreground",
            ].join(" "),
            secondary: [
                "bg-secondary/80 text-secondary-foreground",
                "border border-white/15",
                "shadow-[0_2px_8px_rgb(0,0,0,0.08),inset_0_1px_0_rgb(255,255,255,0.20)]",
                "hover:-translate-y-px hover:bg-secondary/90",
                "transition-all duration-200",
            ].join(" "),
            ghost: "hover:bg-white/10 hover:backdrop-blur-sm transition-all duration-150",
            link: "text-primary underline-offset-4 hover:underline",
        },
        size: {
            default: "h-9 rounded-xl px-4 py-2 has-[>svg]:px-3",
            sm: "h-8 rounded-lg gap-1.5 px-3 has-[>svg]:px-2.5",
            lg: "h-10 rounded-xl px-6 has-[>svg]:px-4",
            icon: "size-9 rounded-xl",
            "icon-sm": "size-8 rounded-lg",
            "icon-lg": "size-10 rounded-xl",
        },
    },
    defaultVariants: {
        variant: "default",
        size: "default",
    },
});
function Button({ className, variant = "default", size = "default", asChild = false, ...props }) {
    const Comp = asChild ? Slot : "button";
    return (<Comp data-slot="button" data-variant={variant} data-size={size} className={cn(buttonVariants({ variant, size, className }))} {...props}/>);
}
export { Button, buttonVariants };
