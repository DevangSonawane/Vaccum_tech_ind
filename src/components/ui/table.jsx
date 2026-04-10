import * as React from "react";
import { cn } from "@/lib/utils";
function Table({ className, ...props }) {
    return (<div data-slot="table-container" className="glass-card relative w-full overflow-x-auto rounded-2xl">
      <table data-slot="table" className={cn("w-full caption-bottom text-sm", className)} {...props}/>
    </div>);
}
function TableHeader({ className, ...props }) {
    return (<thead data-slot="table-header" className={cn("sticky top-0 z-10", "bg-[rgb(var(--glass-surface-rgb)/0.30)] backdrop-blur-lg backdrop-saturate-150", "border-b border-white/20", "[&_tr]:border-0", className)} {...props}/>);
}
function TableBody({ className, ...props }) {
    return (<tbody data-slot="table-body" className={cn("[&_tr:last-child]:border-0", className)} {...props}/>);
}
function TableFooter({ className, ...props }) {
    return (<tfoot data-slot="table-footer" className={cn("bg-muted/50 border-t font-medium [&>tr]:last:border-b-0", className)} {...props}/>);
}
function TableRow({ className, ...props }) {
    return (<tr data-slot="table-row" className={cn("glass-table-row transition-colors duration-150", "even:bg-[rgb(var(--glass-surface-rgb)/0.04)]", "data-[state=selected]:bg-primary/10", className)} {...props}/>);
}
function TableHead({ className, ...props }) {
    return (<th data-slot="table-head" className={cn("text-xs font-semibold uppercase tracking-widest text-muted-foreground/80", "h-10 px-2 text-left align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className)} {...props}/>);
}
function TableCell({ className, ...props }) {
    return (<td data-slot="table-cell" className={cn("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className)} {...props}/>);
}
function TableCaption({ className, ...props }) {
    return (<caption data-slot="table-caption" className={cn("text-muted-foreground mt-4 text-sm", className)} {...props}/>);
}
export { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption, };
