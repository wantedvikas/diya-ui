"use client"

import { useState } from "react"
import { CalendarClock, FileText, Send } from "lucide-react"

import { SplitButton } from "@/components/ui/split-button"

export default function Demo() {
  const [last, setLast] = useState("Nothing sent yet")
  const actions = [
    { label: "Schedule for later", icon: <CalendarClock />, onSelect: () => setLast("Scheduled") },
    { label: "Save as draft", icon: <FileText />, onSelect: () => setLast("Saved as draft") },
  ]
  return (
    <div className="grid justify-items-center gap-6">
      <div className="flex flex-wrap justify-center gap-5">
        <SplitButton variant="primary" actions={actions} onClick={() => setLast("Sent")}>
          <Send /> Send
        </SplitButton>
        <SplitButton actions={actions} onClick={() => setLast("Sent")}>
          Send
        </SplitButton>
      </div>
      <p aria-live="polite" className="text-sm text-muted-foreground">{last}</p>
    </div>
  )
}
