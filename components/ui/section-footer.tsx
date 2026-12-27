import * as React from "react"

import { cn } from "@/lib/utils"

/** The first child sits on the left, the rest go to the right. */
export function SectionFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="section-footer"
      className={cn("flex w-full flex-wrap items-center gap-3.5 border-t pt-4 text-sm [&>*:first-child]:mr-auto", className)}
      {...props}
    />
  )
}
