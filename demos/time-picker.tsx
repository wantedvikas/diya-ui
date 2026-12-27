"use client"

import { useState } from "react"

import { TimePicker } from "@/components/ui/time-picker"

export default function Demo() {
  const [time, setTime] = useState("18:30")
  return (
    <div className="grid justify-items-center gap-4">
      <TimePicker value={time} onValueChange={setTime} minuteStep={5} />
      <p className="text-sm text-muted-foreground">
        Pick-up at <span className="font-medium text-foreground tabular-nums">{time}</span>
      </p>
    </div>
  )
}
