"use client";
import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { cn } from "@/lib/utils";
function TooltipProvider({ delayDuration = 0, ...props }) {
    return (<TooltipPrimitive.Provider data-slot="tooltip-provider" delayDuration={delayDuration} {...props}/>);
}
function Tooltip({ ...props }) {
    return (<TooltipProvider>
      <TooltipPrimitive.Root data-slot="tooltip" {...props}/>
    </TooltipProvider>);
}
function TooltipTrigger({ ...props }) {
    return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props}/>;
}
function TooltipContent({ className, sideOffset = 0, children, ...props }) {
    return (<TooltipPrimitive.Portal>
      <TooltipPrimitive.Content data-slot="tooltip-content" sideOffset={sideOffset} className={cn("glass-popover", "z-[120] rounded-xl px-3 py-1.5 text-xs text-foreground", "animate-in fade-in-0 zoom-in-95 duration-100", className)} {...props}>
        {children}
        <TooltipPrimitive.Arrow className="fill-white/20 z-[120] size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px]"/>
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>);
}
export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
