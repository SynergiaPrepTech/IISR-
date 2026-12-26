import { cn } from "cn"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-placeholder bg-soft-cream", className)}
      {...props}
    />
  )
}

export { Skeleton }
