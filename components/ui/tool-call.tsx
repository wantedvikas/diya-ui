"use client"

import * as React from "react"
import { Check, ChevronDown, Wrench, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const states = { running: "Running", done: "Done", failed: "Failed", ask: "Needs your OK" }

const text = (value: unknown) => (typeof value === "string" ? value : JSON.stringify(value, null, 2))

export function ToolCall({
  name,
  state,
  input,
  output,
  onAllow,
  onDeny,
  className,
  ...props
}: React.ComponentProps<"div"> & { name: string; state: keyof typeof states; input?: unknown; output?: unknown; onAllow?: () => void; onDeny?: () => void }) {
  const [wanted, setOpen] = React.useState<boolean>()
  const open = wanted ?? state === "ask" // what it wants to do is in plain sight before you allow it
  const id = React.useId()
  return (
    <div data-slot="tool-call" data-state={state} className={cn("w-full rounded-xl bg-card text-sm raised-3", className)} {...props}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-well text-muted-foreground carved"><Wrench className="size-4" /></span>
        <span className="min-w-0 flex-1 truncate font-mono text-[13px] font-medium">{name}</span>
        <span aria-live="polite" className={cn("flex items-center gap-2 text-[13px] text-muted-foreground", state === "failed" && "text-destructive", state === "ask" && "text-foreground")}>
          {state === "running" && <span aria-hidden className="size-3.5 animate-spin rounded-full border-2 border-border border-t-lit" />}
          {state === "done" && <Check aria-hidden className="size-4 text-success" />}
          {state === "failed" && <X aria-hidden className="size-4" />}
          {state === "ask" && <span aria-hidden className="size-2 rounded-full bg-lit" />}
          {states[state]}
        </span>
        <ChevronDown aria-hidden className={cn("size-4 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div id={id} className="grid animate-fade-in gap-3 px-3.5 pb-3.5">
          {[["Input", input], ["Output", output]].map(([title, value]) => value !== undefined && (
            <div key={title as string} className="grid gap-1.5">
              <span className="text-xs text-muted-foreground">{title as string}</span>
              <pre tabIndex={0} className="max-h-48 overflow-auto rounded-lg bg-well px-3.5 py-2.5 font-mono text-[13px] leading-relaxed carved focus-visible:outline-2 focus-visible:outline-ring">{text(value)}</pre>
            </div>
          ))}
          {state === "ask" && (
            <div className="flex justify-end gap-3 pt-1">
              <Button size="sm" onClick={onDeny}>Do not allow</Button>
              <Button size="sm" variant="primary" onClick={onAllow}>Allow</Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
