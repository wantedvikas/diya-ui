"use client"

import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import { Thinking, ThinkingStep } from "@/components/ui/thinking"

const steps = ["Read the last 30 orders", "Grouped them by city", "Compared with the month before"]

export default function Demo() {
  const [at, setAt] = useState(1)
  const busy = at < steps.length
  useEffect(() => {
    if (!busy) return
    const timer = setTimeout(() => setAt(at + 1), 2200)
    return () => clearTimeout(timer)
  }, [at, busy])
  return (
    <div className="grid min-h-60 w-full max-w-sm content-start gap-5">
      <Thinking busy={busy}>
        {steps.slice(0, at + 1).map((step, i) => <ThinkingStep key={step} state={i < at ? "done" : "busy"}>{step}</ThinkingStep>)}
      </Thinking>
      {!busy && (
        <div className="grid animate-fade-in justify-items-start gap-5 text-sm">
          <p>Nashik grew the most. It went from 4 orders to 11, and most of them were clay diyas.</p>
          <Button size="sm" onClick={() => setAt(0)}>Ask again</Button>
        </div>
      )}
    </div>
  )
}
