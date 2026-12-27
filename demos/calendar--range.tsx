"use client"

import { useState } from "react"

import { Calendar, type DateRange } from "@/components/ui/calendar"

export default function Demo() {
  const [range, setRange] = useState<DateRange | undefined>({ from: new Date(2027, 0, 11), to: new Date(2027, 0, 16) })
  return <Calendar mode="range" selected={range} onSelect={setRange} defaultMonth={range?.from} className="rounded-2xl bg-card p-5 raised-4" />
}
