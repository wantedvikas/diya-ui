"use client"

import { useEffect, useState } from "react"
import { Globe } from "lucide-react"

import { PromptInput } from "@/components/ui/prompt-input"
import { Toggle } from "@/components/ui/toggle"

export default function Demo() {
  const [asked, setAsked] = useState("")
  const [busy, setBusy] = useState(false)

  // Stands in for the answer of a model.
  useEffect(() => {
    if (!busy) return
    const timer = setTimeout(() => setBusy(false), 3000)
    return () => clearTimeout(timer)
  }, [busy])

  return (
    <div className="grid w-full max-w-lg gap-4">
      <PromptInput
        placeholder="Ask about your orders"
        busy={busy}
        onStop={() => setBusy(false)}
        onSubmit={(text, files) => {
          setAsked(text || `${files.length} files`)
          setBusy(true)
        }}
      >
        <Toggle aria-label="Search the web" className="h-8 min-w-8 rounded-md px-2.5 text-[13px] raised-1">
          <Globe /> Search
        </Toggle>
      </PromptInput>
      <p aria-live="polite" className="h-5 truncate px-2 text-center text-[13px] text-muted-foreground">{asked && `${busy ? "Answering" : "You asked"}: ${asked}`}</p>
    </div>
  )
}
