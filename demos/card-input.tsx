"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { CardInput } from "@/components/ui/card-input"

// Try the test number 4242 4242 4242 4242 with any later date.
export default function Demo() {
  const [ready, setReady] = useState(false)
  return (
    <div className="grid w-full max-w-sm gap-5 rounded-2xl bg-card p-6 raised-4">
      <p className="font-semibold">Pay ₹1,240</p>
      <CardInput onValueChange={(card) => setReady(card.complete)} />
      <Button variant="primary" disabled={!ready}>Pay now</Button>
    </div>
  )
}
