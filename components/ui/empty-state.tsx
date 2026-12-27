import * as React from "react"

import { cn } from "@/lib/utils"

export function EmptyState({
  icon,
  title,
  description,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & { icon?: React.ReactNode; title: React.ReactNode; description?: React.ReactNode }) {
  return (
    <div data-slot="empty-state" className={cn("grid justify-items-center gap-5 px-6 py-8 text-center", className)} {...props}>
      {icon && (
        <span className="grid size-13 place-items-center rounded-xl bg-card text-muted-foreground raised-2 [&_svg]:size-5">{icon}</span>
      )}
      <div className="grid max-w-sm gap-1.5">
        <p className="font-medium">{title}</p>
        {description && <p className="text-sm text-balance text-muted-foreground">{description}</p>}
      </div>
      {children && <div className="flex flex-wrap justify-center gap-2.5">{children}</div>}
    </div>
  )
}
