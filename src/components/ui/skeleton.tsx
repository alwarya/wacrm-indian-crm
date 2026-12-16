import { cn } from "@/lib/utils"

/**
 * Placeholder block shown while data loads. Sized by the caller so the
 * skeleton matches the real layout and nothing jumps when data arrives.
 * The pulse is skipped for people who ask for reduced motion.
 */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      className={cn("rounded-md bg-foreground/[0.07] motion-safe:animate-pulse", className)}
      {...props}
    />
  )
}

/**
 * Wraps a group of skeletons so screen readers hear one "Loading" instead
 * of silence. `label` should be a translated string.
 */
function SkeletonGroup({
  label,
  className,
  children,
}: {
  label: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div role="status" aria-busy="true" className={className}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  )
}

export { Skeleton, SkeletonGroup }
