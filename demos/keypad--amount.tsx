"use client"

import { useState } from "react"

import { Keypad } from "@/components/ui/keypad"

export default function Demo() {
  const [amount, setAmount] = useState("249.5")
  return (
    <div className="grid w-full max-w-64 gap-6">
      <p className="text-center text-4xl font-semibold tabular-nums">₹{amount || "0"}</p>
      <Keypad value={amount} onValueChange={setAmount} maxLength={8} decimal />
    </div>
  )
}
