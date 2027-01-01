"use client"

import * as React from "react"
import { Check, ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"

export type ChecklistStep = { id: string; title: string; text?: React.ReactNode; action?: React.ReactNode }

export function Checklist({
  title,
  steps,
  done,
  onDoneChange,
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & { title: string; steps: ChecklistStep[]; done: string[]; onDoneChange: (done: string[]) => void }) {
  const count = steps.filter((s) => done.includes(s.id)).length
  const next = steps.find((s) => !done.includes(s.id))?.id
  const [picked, setPicked] = React.useState<string | null>()
  const open = picked === undefined ? next : picked // the first step that is left, until the person opens another

  return (
    <section data-slot="checklist" aria-label={title} className={cn("w-full rounded-2xl bg-card p-2.5 text-sm raised-4", className)} {...props}>
      <div className="grid gap-3.5 px-3.5 pt-3 pb-4">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-semibold">{title}</h3>
          <span aria-live="polite" className="text-[13px] text-muted-foreground tabular-nums">{count} of {steps.length}</span>
        </div>
        <div aria-hidden className="flex gap-1.5">
          {steps.map((s, i) => (
            <span key={s.id} className="h-2 flex-1 overflow-hidden rounded-full bg-well carved">
              <span className={cn("block h-full rounded-full bg-lit transition-[width] duration-300", i < count ? "w-full" : "w-0")} />
            </span>
          ))}
        </div>
      </div>
      <ol>
        {steps.map((step) => {
          const on = done.includes(step.id)
          const wide = open === step.id
          const more = Boolean(step.text || step.action)
          return (
            <li key={step.id} className={cn("rounded-xl transition-colors", wide && more && "bg-panel")}>
              <div className="flex items-center gap-3 px-3.5">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={on}
                  aria-label={step.title}
                  onClick={() => {
                    onDoneChange(on ? done.filter((id) => id !== step.id) : [...done, step.id])
                    setPicked(undefined)
                  }}
                  className={cn(
                    "relative grid size-6 shrink-0 cursor-pointer place-items-center rounded-full after:absolute after:-inset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                    on ? "bg-lit text-lit-foreground raised-1 [--hi:rgba(255,255,255,0.35)]" : "bg-well carved"
                  )}
                >
                  {on && <Check aria-hidden strokeWidth={3} className="size-3.5 animate-pop-in" />}
                </button>
                <button
                  type="button"
                  disabled={!more}
                  aria-expanded={more ? wide : undefined}
                  onClick={() => setPicked(wide ? null : step.id)}
                  className="flex min-h-11 flex-1 cursor-pointer items-center justify-between gap-3 rounded-md text-left focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-default"
                >
                  <span className={cn("font-medium", on && "text-muted-foreground line-through")}>{step.title}</span>
                  {more && <ChevronDown aria-hidden className={cn("size-4 text-muted-foreground transition-transform", wide && "rotate-180")} />}
                </button>
              </div>
              {wide && more && (
                <div className="grid animate-fade-in justify-items-start gap-3.5 pr-4 pb-4 pl-12.5">
                  {step.text && <p className="text-muted-foreground">{step.text}</p>}
                  {step.action}
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
