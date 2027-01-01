"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { SplitFlap } from "@/components/ui/split-flap"

const trains = [
  { time: "09:40", to: "PUNE", at: "4" },
  { time: "10:15", to: "NASHIK", at: "11" },
  { time: "11:05", to: "SURAT", at: "7" },
]

export default function Demo() {
  const [at, setAt] = useState(0)
  const { time, to, at: platform } = trains[at]
  return (
    <div className="grid justify-items-center gap-6">
      <div className="flex flex-wrap justify-center gap-4 rounded-2xl bg-well p-4 carved sm:gap-5 sm:p-5">
        <SplitFlap value={time} />
        <SplitFlap value={to} length={7} />
        <SplitFlap value={platform} length={2} className="text-lit" />
      </div>
      <Button onClick={() => setAt((at + 1) % trains.length)}>Next train</Button>
    </div>
  )
}
