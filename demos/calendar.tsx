"use client"

import { useState } from "react"

import { Calendar } from "@/components/ui/calendar"

export default function Demo() {
  const [date, setDate] = useState<Date | undefined>(new Date(2027, 0, 14))
  return <Calendar mode="single" selected={date} onSelect={setDate} defaultMonth={date} className="rounded-2xl bg-card p-5 raised-4" />
}
