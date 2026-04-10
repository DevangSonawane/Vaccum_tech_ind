import * as React from "react";
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
function AlertDialog({ ...props }) {
    return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props}/>;
}
function AlertDialogTrigger({ ...props }) {
    return (<AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props}/>);
}
function AlertDialogPortal({ ...props }) {
    return (<AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props}/>);
}
function AlertDialogOverlay({ className, ...props }) {
    return (<AlertDialogPrimitive.Overlay data-slot="alert-dialog-overlay" style={{ zIndex: 100 }} className={cn("fixed inset-0 z-[100] opacity-100", "bg-foreground/10 backdrop-blur-md", className)} {...props}/>);
}
function AlertDialogContent({ className, ...props }) {
    return (<AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Content data-slot="alert-dialog-content" style={{ zIndex: 110, transform: "translate3d(-50%, -50%, 0)" }} className={cn("glass-popover glass-specular glass-dialog-entrance", "fixed left-1/2 top-1/2", "z-[110] grid w-full max-w-[calc(100%-2rem)] gap-4 rounded-3xl p-6 opacity-100", "border border-white/25 shadow-[0_32px_80px_rgb(0,0,0,0.18),0_8px_24px_rgb(0,0,0,0.10)]", "isolate outline-none sm:max-w-lg", className)} {...props}/>
    </AlertDialogPortal>);
}
function AlertDialogHeader({ className, ...props }) {
    return (<div data-slot="alert-dialog-header" className={cn("flex flex-col gap-2 text-center sm:text-left", className)} {...props}/>);
}
function AlertDialogFooter({ className, ...props }) {
    return (<div data-slot="alert-dialog-footer" className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)} {...props}/>);
}
function AlertDialogTitle({ className, ...props }) {
    return (<AlertDialogPrimitive.Title data-slot="alert-dialog-title" className={cn("text-lg font-semibold", className)} {...props}/>);
}
function AlertDialogDescription({ className, ...props }) {
    return (<AlertDialogPrimitive.Description data-slot="alert-dialog-description" className={cn("text-muted-foreground text-sm", className)} {...props}/>);
}
function AlertDialogAction({ className, ...props }) {
    return (<AlertDialogPrimitive.Action className={cn(buttonVariants(), className)} {...props}/>);
}
function AlertDialogCancel({ className, ...props }) {
    return (<AlertDialogPrimitive.Cancel className={cn(buttonVariants({ variant: "outline" }), className)} {...props}/>);
}
export { AlertDialog, AlertDialogPortal, AlertDialogOverlay, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogFooter, AlertDialogTitle, AlertDialogDescription, AlertDialogAction, AlertDialogCancel, };
