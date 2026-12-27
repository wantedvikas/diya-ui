import * as React from "react"

import { cn } from "@/lib/utils"

/** Joins buttons into one slab. Put <Button> elements straight inside. */
export function ButtonGroup({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"div"> & { orientation?: "horizontal" | "vertical" }) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(
        "inline-flex rounded-lg bg-card raised-2 data-[orientation=vertical]:flex-col",
        "[&>*]:rounded-none [&>*]:translate-none! [&>*]:bg-transparent [&>*]:shadow-none! [&>*:active]:bg-secondary [&>*:focus-visible]:z-10",
        "data-[orientation=horizontal]:[&>*:first-child]:rounded-l-lg data-[orientation=horizontal]:[&>*:last-child]:rounded-r-lg data-[orientation=horizontal]:[&>*:not(:first-child)]:border-l",
        "data-[orientation=vertical]:[&>*:first-child]:rounded-t-lg data-[orientation=vertical]:[&>*:last-child]:rounded-b-lg data-[orientation=vertical]:[&>*:not(:first-child)]:border-t",
        className
      )}
      {...props}
    />
  )
}
