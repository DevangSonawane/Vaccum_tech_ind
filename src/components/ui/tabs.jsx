"use client";
import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";
function Tabs({ className, ...props }) {
    return (<TabsPrimitive.Root data-slot="tabs" className={cn("flex flex-col gap-2", className)} {...props}/>);
}
function TabsList({ className, ...props }) {
    return (<TabsPrimitive.List data-slot="tabs-list" className={cn("glass rounded-2xl p-1 gap-1", "border border-white/18", className)} {...props}/>);
}
function TabsTrigger({ className, ...props }) {
    return (<TabsPrimitive.Trigger data-slot="tabs-trigger" className={cn("text-foreground inline-flex flex-1 items-center justify-center gap-1.5", "px-3 py-2 text-sm font-medium whitespace-nowrap", "transition-all duration-200", "rounded-xl border border-transparent", "data-[state=active]:bg-white/25 data-[state=active]:backdrop-blur-sm data-[state=active]:shadow-[0_2px_8px_rgb(0,0,0,0.10),inset_0_1px_0_rgb(255,255,255,0.35)] data-[state=active]:border data-[state=active]:border-white/25", "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] outline-none", "disabled:pointer-events-none disabled:opacity-50", "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className)} {...props}/>);
}
function TabsContent({ className, ...props }) {
    return (<TabsPrimitive.Content data-slot="tabs-content" className={cn("flex-1 outline-none", className)} {...props}/>);
}
export { Tabs, TabsList, TabsTrigger, TabsContent };
