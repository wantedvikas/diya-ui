"use client"

import { useEffect, useState } from "react"
import { RotateCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Knob } from "@/components/ui/knob"
import { Slider } from "@/components/ui/slider"
import { ThemeToggle } from "@/site/theme-toggle"

const START = { angle: -15, depth: 1 }

/** Moves the light of the whole page. 0 degrees is straight above. */
export function Console() {
  const [{ angle, depth }, set] = useState(START)

  useEffect(() => {
    const root = document.documentElement.style
    root.setProperty("--lx", Math.sin((angle * Math.PI) / 180).toFixed(3))
    root.setProperty("--ly", (-Math.cos((angle * Math.PI) / 180)).toFixed(3))
    root.setProperty("--depth", String(depth))
  }, [angle, depth])

  useEffect(() => () => ["--lx", "--ly", "--depth"].forEach((name) => document.documentElement.style.removeProperty(name)), [])

  return (
    <section aria-label="Light controls" className="grid w-full max-w-md justify-self-center rounded-[28px] bg-card p-7 raised-6 sm:p-9 lg:justify-self-end">
      <div className="flex items-center justify-between">
        <h2 className="font-medium">Light</h2>
        <Button size="icon-sm" aria-label="Reset the light" onClick={() => set(START)}>
          <RotateCcw />
        </Button>
      </div>
      <Knob
        aria-label="Direction of the light"
        aria-valuetext={`${angle} degrees`}
        size={236}
        min={-135}
        max={135}
        value={angle}
        onValueChange={(next) => set({ angle: next, depth })}
        className="mx-auto mt-3 mb-7 text-3xl"
      >
        <span className="text-3xl font-medium">{String(angle).replace("-", "\u2212")}°</span>
      </Knob>
      <div className="grid gap-6 text-sm">
        <div className="flex items-center gap-5">
          <span className="w-12 shrink-0">Depth</span>
          <Slider aria-label="Depth of the shadows" min={0} max={2} step={0.05} value={[depth]} onValueChange={([next]) => set({ angle, depth: next })} />
        </div>
        <div className="flex items-center justify-between">
          <span>Mode</span>
          <ThemeToggle />
        </div>
      </div>
    </section>
  )
}
