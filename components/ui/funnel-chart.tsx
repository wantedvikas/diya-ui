"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartTable, plain } from "@/components/ui/chart-parts"

export function FunnelChart({
  data,
  format = plain,
  height = 180,
  className,
  "aria-label": label = "Funnel",
  ...props
}: React.ComponentProps<"div"> & { data: { label: string; value: number }[]; format?: (value: number) => string; height?: number }) {
  const [over, setOver] = React.useState<number>()
  const most = Math.max(...data.map((d) => d.value), 1)
  const tall = (value: number) => Math.max(1.5, (value / most) * 100)
  const share = (value: number) => `${Math.round((value / (data[0].value || 1)) * 100)}%`
  return (
    <div data-slot="funnel-chart" className={cn("w-full", className)} onPointerLeave={() => setOver(undefined)} {...props}>
      <div aria-hidden className="grid auto-cols-fr grid-flow-col">
        {data.map(({ label: name, value }, i) => {
          const now = tall(value)
          const next = tall(data[i + 1]?.value ?? value)
          return (
            <div key={name} onPointerEnter={() => setOver(i)} className={cn("grid min-w-0 gap-3 border-l pl-3 transition-opacity first:border-0 first:pl-0", over !== undefined && over !== i && "opacity-45")}>
              <span className="grid text-[13px]">
                <span className="truncate text-muted-foreground">{name}</span>
                <span className="text-lg font-semibold tabular-nums">{format(value)}</span>
              </span>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={cn("w-full animate-fade-in", i > 0 && "-ml-3 w-[calc(100%+0.75rem)]")} style={{ height, animationDelay: `${i * 80}ms` }}>
                {/* A bar for the step, then a slope down to the next one. */}
                <path d={`M0,${50 - now / 2}H62C80,${50 - now / 2} 82,${50 - next / 2} 100,${50 - next / 2}V${50 + next / 2}C82,${50 + next / 2} 80,${50 + now / 2} 62,${50 + now / 2}H0Z`} fill="var(--chart-1)" fillOpacity={1 - i * (0.6 / data.length)} />
              </svg>
              <span className="text-[13px] text-muted-foreground tabular-nums">{i === 0 ? "Everyone" : `${share(value)} left`}</span>
            </div>
          )
        })}
      </div>
      <ChartTable caption={label} head={["Step", "Number", "Left"]} rows={data.map((d) => [d.label, format(d.value), share(d.value)])} />
    </div>
  )
}
