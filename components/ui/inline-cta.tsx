import * as React from "react"

import { cn } from "@/lib/utils"
import { FeaturedIcon } from "@/components/ui/featured-icon"

export function InlineCTA({
  icon,
  title,
  description,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & { icon?: React.ReactNode; title: React.ReactNode; description?: React.ReactNode }) {
  return (
    <div data-slot="inline-cta" className={cn("flex w-full flex-wrap items-center gap-4 rounded-2xl bg-card p-5 raised-4", className)} {...props}>
      {icon && <FeaturedIcon>{icon}</FeaturedIcon>}
      <div className="grid min-w-48 flex-1 gap-0.5">
        <p className="font-medium">{title}</p>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      <div className="flex flex-wrap gap-2.5">{children}</div>
    </div>
  )
}
