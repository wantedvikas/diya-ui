import * as React from "react"

import { cn } from "@/lib/utils"

export function SectionHeader({
  title,
  description,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & { title: React.ReactNode; description?: React.ReactNode }) {
  return (
    <div data-slot="section-header" className={cn("flex w-full flex-wrap items-end justify-between gap-x-6 gap-y-4 border-b pb-4", className)} {...props}>
      <div className="grid min-w-52 flex-1 gap-1">
        <h2 className="text-lg leading-tight font-semibold">{title}</h2>
        {description && <p className="max-w-xl text-sm text-muted-foreground">{description}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-3.5">{children}</div>}
    </div>
  )
}
