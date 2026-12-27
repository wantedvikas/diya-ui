import * as React from "react"

import { cn } from "@/lib/utils"

export function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn("inline-grid h-6 min-w-6 place-items-center rounded-[6px] bg-card px-1.5 font-sans text-xs font-medium raised-1", className)}
      {...props}
    />
  )
}
