import * as React from "react"
import { Check, Minus } from "lucide-react"

import { cn } from "@/lib/utils"

export type FeaturePlan = { id: string; name: string; price?: React.ReactNode; action?: React.ReactNode }

export function FeatureTable({
  plans,
  groups,
  featured,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  plans: FeaturePlan[]
  groups: { title: string; rows: { label: string; values: (boolean | string)[] }[] }[]
  featured?: string
}) {
  const cell = (id: string) => cn("px-3 text-center", id === featured && "bg-panel")
  return (
    <div data-slot="feature-table" className={cn("w-full overflow-x-auto rounded-2xl bg-card raised-4", className)} {...props}>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>
            <td />
            {plans.map((plan) => (
              <th key={plan.id} scope="col" className={cn(cell(plan.id), "min-w-24 pt-6 pb-5 align-top font-medium")}>
                <span className="flex items-center justify-center gap-2">
                  {plan.id === featured && <span aria-hidden className="size-2 rounded-full bg-lit" />}
                  {plan.name}
                </span>
                {plan.price && <span className="mt-1 block text-xl font-semibold tabular-nums">{plan.price}</span>}
                {plan.action && <span className="mt-3.5 block">{plan.action}</span>}
              </th>
            ))}
          </tr>
        </thead>
        {groups.map((group) => (
          <tbody key={group.title}>
            <tr className="border-t">
              <th scope="rowgroup" className="pt-5 pb-2 pl-5 text-left text-[13px] font-semibold">{group.title}</th>
              {plans.map((plan) => <td key={plan.id} className={cell(plan.id)} />)}
            </tr>
            {group.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row" className="h-10 min-w-36 pr-3 pl-5 text-left font-normal text-muted-foreground">{row.label}</th>
                {plans.map((plan, i) => {
                  const value = row.values[i]
                  return (
                    <td key={plan.id} className={cn(cell(plan.id), "tabular-nums")}>
                      {value === true ? <Check role="img" aria-label="Yes" className="mx-auto size-4.5 text-lit" /> : value ? value : <Minus role="img" aria-label="No" className="mx-auto size-4 text-muted-foreground/60" />}
                    </td>
                  )
                })}
              </tr>
            ))}
            <tr aria-hidden><td className="h-3" />{plans.map((plan) => <td key={plan.id} className={cell(plan.id)} />)}</tr>
          </tbody>
        ))}
      </table>
    </div>
  )
}
