import * as React from "react"
import { Nfc } from "lucide-react"

import { cn } from "@/lib/utils"

export function CreditCard({
  name,
  expires,
  last4,
  brand,
  variant = "default",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  name: string
  expires: string
  last4: string
  brand?: React.ReactNode
  variant?: "default" | "primary"
}) {
  const lit = variant === "primary"
  return (
    <div
      data-slot="credit-card"
      className={cn(
        "flex aspect-[1.586] w-full max-w-80 flex-col justify-between rounded-2xl bg-card p-5.5 raised-4",
        lit && "bg-primary text-primary-foreground [--hi:rgba(255,255,255,0.2)]",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between font-medium">
        <span>{brand}</span>
        <Nfc className="size-5 opacity-70" aria-hidden />
      </div>
      <div className="grid gap-2">
        <span className="font-mono tracking-widest" aria-label={`Card ending in ${last4}`}>
          •••• •••• •••• {last4}
        </span>
        <div className="flex justify-between gap-4 text-[13px]">
          <span className="truncate">{name}</span>
          <span className="tabular-nums">{expires}</span>
        </div>
      </div>
    </div>
  )
}
