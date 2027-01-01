"use client"

import { useState } from "react"

import { DateField } from "@/components/ui/date-field"

export default function Demo() {
  const [born, setBorn] = useState("1998-11-04")
  return (
    <div className="grid gap-2.5">
      <span className="text-sm font-medium">Date of birth</span>
      <DateField value={born || undefined} defaultValue={born} onValueChange={setBorn} aria-label="Date of birth" />
      <p aria-live="polite" className="text-[13px] text-muted-foreground">
        {born ? new Date(`${born}T00:00`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : "Day, month and year"}
      </p>
    </div>
  )
}
