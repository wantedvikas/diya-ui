import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const styles = cva("grid shrink-0 place-items-center", {
  variants: {
    variant: {
      default: "bg-card raised-2",
      primary: "bg-primary text-primary-foreground raised-2 [--hi:rgba(255,255,255,0.22)]",
      success: "bg-card text-success raised-2",
      warning: "bg-card text-warning raised-2",
      destructive: "bg-card text-destructive raised-2",
    },
    shape: { square: "rounded-lg", circle: "rounded-full" },
    size: { sm: "size-8 [&_svg]:size-4", default: "size-10 [&_svg]:size-4.5", lg: "size-12 [&_svg]:size-5" },
  },
  defaultVariants: { variant: "default", shape: "square", size: "default" },
})

export function FeaturedIcon({
  className,
  variant,
  shape,
  size,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof styles>) {
  return <span aria-hidden data-slot="featured-icon" className={cn(styles({ variant, shape, size }), className)} {...props} />
}
