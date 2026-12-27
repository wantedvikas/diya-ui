"use client"

import { useState } from "react"

import { Gauge } from "@/components/ui/gauge"
import { Slider } from "@/components/ui/slider"

export default function Demo() {
  const [heat, setHeat] = useState([62])
  return (
    <div className="grid justify-items-center gap-6">
      <Gauge label="Oven" value={heat[0] * 3} max={300}>{heat[0] * 3}°C</Gauge>
      <Slider aria-label="Heat" value={heat} onValueChange={setHeat} className="max-w-60" />
    </div>
  )
}
