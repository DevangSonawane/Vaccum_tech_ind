import { cn } from "@/lib/utils";
function Skeleton({ className, ...props }) {
    return (<div data-slot="skeleton" className={cn("glass-shimmer-loading rounded-xl", className)} {...props}/>);
}
export { Skeleton };
