"use client"

import { useEffect, useState } from "react"

import { TimezoneSelect } from "@/components/ui/timezone-select"

export default function Demo() {
  const [zone, setZone] = useState("Asia/Kolkata")
  const [time, setTime] = useState("")
  useEffect(() => setTime(new Date().toLocaleTimeString("en-GB", { timeZone: zone, timeStyle: "short" })), [zone])
  return (
    <div className="grid w-full max-w-xs gap-3">
      <TimezoneSelect value={zone} onValueChange={setZone} />
      <p className="h-5 text-sm text-muted-foreground tabular-nums">{time && `It is ${time} there now.`}</p>
    </div>
  )
}
