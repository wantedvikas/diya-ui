"use client"

import { useState } from "react"

import { Knob } from "@/components/ui/knob"

export default function Demo() {
  const [temp, setTemp] = useState(22)
  return (
    <div className="flex flex-wrap items-center justify-center gap-10">
      <Knob value={temp} onValueChange={setTemp} min={16} max={30} step={0.5} size={168} aria-label="Temperature">
        {temp}°
      </Knob>
      <Knob defaultValue={35} size={104} aria-label="Bass" />
    </div>
  )
}
