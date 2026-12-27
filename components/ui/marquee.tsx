import * as React from "react"

import { cn } from "@/lib/utils"

/** A row that keeps moving. It stops under the mouse, and for people who ask for less motion. */
export function Marquee({
  duration = 24,
  reverse = false,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { duration?: number; reverse?: boolean }) {
  const row = "flex w-max min-w-full shrink-0 animate-marquee items-center justify-around gap-10 pr-10 group-focus-within/marquee:[animation-play-state:paused] group-hover/marquee:[animation-play-state:paused]"
  const style = { animationDuration: `${duration}s`, animationDirection: reverse ? "reverse" : undefined }
  return (
    <div
      data-slot="marquee"
      className={cn("group/marquee relative w-full overflow-hidden rounded-xl bg-well py-4 after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:carved", className)}
      {...props}
    >
      <div className="flex overflow-hidden motion-reduce:overflow-x-auto">
        <div className={row} style={style}>{children}</div>
        <div aria-hidden inert className={cn(row, "motion-reduce:hidden")} style={style}>{children}</div>
      </div>
    </div>
  )
}
