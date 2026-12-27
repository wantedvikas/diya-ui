import * as React from "react"

import { cn } from "@/lib/utils"

export function ActivityFeed({ className, ...props }: React.ComponentProps<"ol">) {
  return <ol data-slot="activity-feed" className={cn("grid", className)} {...props} />
}

export function ActivityItem({
  icon,
  time,
  title,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"li">, "title"> & { icon: React.ReactNode; time?: React.ReactNode; title: React.ReactNode }) {
  return (
    <li className={cn("group flex gap-4", className)} {...props}>
      <div className="flex flex-col items-center gap-1.5">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-card text-muted-foreground raised-1 [&_svg]:size-4">{icon}</span>
        <span className="w-px flex-1 bg-border group-last:hidden" />
      </div>
      <div className="grid min-w-0 flex-1 content-start gap-2 pt-1.5 pb-7 text-sm group-last:pb-0">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <span>{title}</span>
          {time && <span className="text-xs text-muted-foreground">{time}</span>}
        </div>
        {children}
      </div>
    </li>
  )
}
