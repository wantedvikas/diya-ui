"use client"

import { useState, type CSSProperties } from "react"

import { XYPad } from "@/components/ui/xy-pad"

export default function Demo() {
  const [light, setLight] = useState({ x: 25, y: 85 })
  const style = { "--lx": (light.x - 50) / 50, "--ly": (50 - light.y) / 50 } as CSSProperties
  return (
    <div className="flex flex-wrap items-center justify-center gap-10">
      <XYPad aria-label="Light" value={light} onValueChange={setLight} />
      <div style={style} className="grid size-32 place-items-center rounded-3xl bg-card text-sm font-medium raised-10">
        {light.x}, {light.y}
      </div>
    </div>
  )
}
