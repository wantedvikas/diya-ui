import * as React from "react"

import { cn } from "@/lib/utils"

export function PageHeader({
  title,
  description,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"header">, "title"> & { title: React.ReactNode; description?: React.ReactNode }) {
  return (
    <header data-slot="page-header" className={cn("flex w-full flex-wrap items-end justify-between gap-x-8 gap-y-5 pb-1", className)} {...props}>
      <div className="grid min-w-52 flex-1 gap-1">
        <h1 className="text-3xl leading-tight font-semibold text-balance">{title}</h1>
        {description && <p className="max-w-xl text-muted-foreground">{description}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-3.5">{children}</div>}
    </header>
  )
}
