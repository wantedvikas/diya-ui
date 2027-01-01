import * as React from "react"

import { cn } from "@/lib/utils"

export function CohortTable({
  data,
  unit = "Month",
  className,
  ...props
}: React.ComponentProps<"div"> & { data: { label: string; size: number; values: number[] }[]; unit?: string }) {
  const columns = Math.max(0, ...data.map((d) => d.values.length))
  const most = Math.max(1, ...data.flatMap((d) => d.values))
  return (
    <div data-slot="cohort-table" className={cn("relative w-full overflow-x-auto rounded-2xl bg-card p-4 raised-4", className)} {...props}>
      <table className="w-full border-separate border-spacing-1 text-[13px] tabular-nums">
        <thead>
          <tr className="text-xs text-muted-foreground">
            <th scope="col" className="pr-3 pb-1.5 pl-1 text-left font-medium">Joined</th>
            <th scope="col" className="pr-3 pb-1.5 text-right font-medium">People</th>
            {Array.from({ length: columns }, (_, i) => <th key={i} scope="col" className="pb-1.5 font-medium"><span className="sr-only">{unit} </span>{i + 1}</th>)}
          </tr>
        </thead>
        <tbody>
          {data.map(({ label, size, values }) => (
            <tr key={label}>
              <th scope="row" className="pr-3 pl-1 text-left font-medium whitespace-nowrap">{label}</th>
              <td className="pr-3 text-right text-muted-foreground">{size.toLocaleString("en-US")}</td>
              {Array.from({ length: columns }, (_, i) => {
                const value = values[i]
                if (value === undefined) return <td key={i} />
                const strong = value / most
                return (
                  <td
                    key={i}
                    className={cn("h-9 min-w-11 rounded-md text-center", strong > 0.8 && "font-medium text-lit-foreground")}
                    style={{ backgroundColor: `color-mix(in oklab, var(--lit) ${Math.round(strong > 0.8 ? 100 : strong * 62)}%, var(--well))` }}
                  >
                    {value}%
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
