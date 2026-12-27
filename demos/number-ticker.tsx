"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"

export default function Demo() {
  const [sales, setSales] = useState(48250)
  return (
    <div className="grid justify-items-center gap-6">
      <div className="grid justify-items-center gap-1">
        <span className="text-sm text-muted-foreground">Sales today</span>
        <NumberTicker value={sales} locale="en-IN" format={{ style: "currency", currency: "INR", maximumFractionDigits: 0 }} className="text-5xl font-semibold" />
      </div>
      <div className="flex gap-3">
        <Button onClick={() => setSales(sales + 1375)}>New order</Button>
        <Button onClick={() => setSales(sales - 620)}>Refund</Button>
      </div>
    </div>
  )
}
