import * as React from "react";
import { cn } from "@/lib/utils";
function Card({ className, ...props }) {
    return (<div data-slot="card" className={cn("glass-card glass-specular", "text-card-foreground flex flex-col gap-6 rounded-2xl py-6", "transition-all duration-200", className)} {...props}/>);
}
function CardHeader({ className, ...props }) {
    return (<div data-slot="card-header" className={cn("relative z-10", "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6", className)} {...props}/>);
}
function CardTitle({ className, ...props }) {
    return (<div data-slot="card-title" className={cn("relative z-10", "text-foreground font-semibold tracking-tight leading-none", className)} {...props}/>);
}
function CardDescription({ className, ...props }) {
    return (<div data-slot="card-description" className={cn("relative z-10", "text-muted-foreground text-sm", className)} {...props}/>);
}
function CardAction({ className, ...props }) {
    return (<div data-slot="card-action" className={cn("relative z-10", "col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)} {...props}/>);
}
function CardContent({ className, ...props }) {
    return (<div data-slot="card-content" className={cn("relative z-10", "px-6", className)} {...props}/>);
}
function CardFooter({ className, ...props }) {
    return (<div data-slot="card-footer" className={cn("relative z-10", "flex items-center px-6 [.border-t]:pt-6", className)} {...props}/>);
}
export { Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent, };
