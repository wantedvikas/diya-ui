import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

/** One plan. Put the button in children. */
export function PricingCard({
  name,
  price,
  period,
  description,
  features,
  featured = false,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  name: string
  price: React.ReactNode
  period?: string
  description?: string
  features: string[]
  featured?: boolean
}) {
  return (
    <div
      data-slot="pricing-card"
      data-featured={featured || undefined}
      className={cn(
        "group/plan flex w-full flex-col gap-6 rounded-2xl p-6",
        featured ? "bg-primary text-primary-foreground raised-8 [--hi:rgba(255,255,255,0.22)]" : "bg-card raised-4",
        className
      )}
      {...props}
    >
      <div className="grid gap-1.5">
        <h3 className="flex items-center gap-2 text-sm font-medium">
          {featured && <span aria-hidden className="size-2 rounded-full bg-lit" />}
          {name}
        </h3>
        <p className="flex items-baseline gap-1.5">
          <span className="text-4xl font-semibold tracking-tight tabular-nums">{price}</span>
          {period && <span className="text-sm opacity-70">{period}</span>}
        </p>
        {description && <p className="text-sm opacity-70">{description}</p>}
      </div>
      <ul className="grid flex-1 content-start gap-2.5 text-sm">
        {features.map((feature) => (
          <li key={feature} className="flex gap-2.5">
            <Check aria-hidden className={cn("mt-0.5 size-4 shrink-0", !featured && "text-lit")} />
            {feature}
          </li>
        ))}
      </ul>
      {children}
    </div>
  )
}
