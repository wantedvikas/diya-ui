import * as React from "react"

import { cn } from "@/lib/utils"

export function Ticket({
  title,
  details,
  stub,
  torn = false,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"article">, "title"> & {
  title: React.ReactNode
  details: { label: string; value: React.ReactNode }[]
  stub: React.ReactNode
  torn?: boolean
}) {
  // Half circles are cut out of both parts, so the page shows through. The shadow follows the cut shape.
  const cut = (side: string) => ({ mask: `radial-gradient(circle 10px at 0 ${side}, #0000 97%, #000) 0 0 / 51% 100% no-repeat, radial-gradient(circle 10px at 100% ${side}, #0000 97%, #000) 100% 0 / 51% 100% no-repeat` })
  const shade = "[filter:drop-shadow(0_1px_1px_rgba(0,0,0,0.12))_drop-shadow(0_8px_14px_rgba(0,0,0,0.12))] dark:[filter:drop-shadow(0_1px_1px_rgba(0,0,0,0.5))_drop-shadow(0_10px_16px_rgba(0,0,0,0.4))]"
  return (
    <article data-slot="ticket" className={cn("w-full text-sm", className)} {...props}>
      <div className={shade}>
        <div className="grid gap-5 rounded-t-2xl bg-card p-6" style={cut("100%")}>
          <div className="grid gap-1">
            <h3 className="text-xl leading-tight font-semibold tracking-tight">{title}</h3>
            {children}
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
            {details.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="font-medium tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className={cn("origin-top-left transition-transform duration-500 ease-spring motion-reduce:transition-none", shade, torn && "translate-x-1 translate-y-4 rotate-3")}>
        <div className="relative rounded-b-2xl bg-card p-6 before:absolute before:inset-x-4 before:top-0 before:border-t-2 before:border-dashed before:border-border" style={cut("0%")}>{stub}</div>
      </div>
    </article>
  )
}
