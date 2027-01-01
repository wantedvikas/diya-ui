import * as React from "react"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

export function Banner({
  action,
  onClose,
  lit = false,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { action?: React.ReactNode; onClose?: () => void; lit?: boolean }) {
  return (
    <div
      role="region"
      aria-label="Announcement"
      data-slot="banner"
      className={cn(
        "relative flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-1 px-12 py-2.5 text-center text-sm raised-2 [&_a]:underline [&_a]:underline-offset-4",
        lit ? "bg-lit text-lit-foreground [--hi:rgba(255,255,255,0.35)]" : "bg-primary text-primary-foreground [--hi:rgba(255,255,255,0.22)]",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {action && <span className="font-medium">{action}</span>}
      {onClose && (
        <button type="button" aria-label="Close" onClick={onClose} className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-md opacity-75 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-current">
          <X className="size-4" />
        </button>
      )}
    </div>
  )
}
