"use client"

import { useState } from "react"

import { Keypad, PinDots } from "@/components/ui/keypad"

export default function Demo() {
  const [pin, setPin] = useState("29")
  return (
    <div className="grid w-full max-w-64 gap-7">
      <PinDots length={4} filled={pin.length} />
      <Keypad value={pin} onValueChange={setPin} maxLength={4} />
    </div>
  )
}
