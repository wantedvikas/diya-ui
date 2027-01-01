"use client"

import { useState } from "react"

import { DurationInput } from "@/components/ui/duration-input"

export default function Demo() {
  const [time, setTime] = useState(5400)
  return (
    <div className="grid justify-items-center gap-4">
      <DurationInput value={time} onValueChange={setTime} aria-label="Baking time" />
      <p className="text-sm text-muted-foreground tabular-nums">{time.toLocaleString("en-IN")} seconds</p>
    </div>
  )
}
