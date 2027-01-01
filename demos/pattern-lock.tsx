"use client"

import { useState } from "react"

import { PatternLock } from "@/components/ui/pattern-lock"

// An L: down the left side, then along the bottom.
const secret = "14789"

export default function Demo() {
  const [state, setState] = useState<"idle" | "right" | "wrong">("idle")
  return (
    <div className="grid w-60 justify-items-center gap-5">
      <PatternLock aria-label="Unlock pattern" state={state} onComplete={(p) => setState(p.join("") === secret ? "right" : "wrong")} />
      <p aria-live="polite" className="text-sm text-muted-foreground">
        {{ idle: "Draw an L from the top left", right: "Unlocked", wrong: "That is not it, try again" }[state]}
      </p>
    </div>
  )
}
