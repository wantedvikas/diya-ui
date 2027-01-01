"use client"

import * as React from "react"
import { ArrowLeft } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Stepper } from "@/components/ui/stepper"

/** Every step stays in the page, so what was typed is still there after going back. */
export function Wizard({
  steps,
  onFinish,
  next = "Next",
  finish = "Finish",
  className,
  ...props
}: React.ComponentProps<"form"> & {
  steps: { title: string; content: React.ReactNode; ready?: boolean }[]
  onFinish: () => void
  next?: React.ReactNode
  finish?: React.ReactNode
}) {
  const [at, setAt] = React.useState(0)
  const form = React.useRef<HTMLFormElement>(null)
  const last = at === steps.length - 1

  function go(to: number) {
    setAt(to)
    // To the new step, so a keyboard or a screen reader starts at its top.
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>(`[data-step="${to}"]`)?.focus())
  }

  return (
    <form
      ref={form}
      data-slot="wizard"
      onSubmit={(e) => {
        e.preventDefault()
        if (steps[at].ready === false) return
        if (last) onFinish()
        else go(at + 1)
      }}
      className={cn("grid w-full gap-7", className)}
      {...props}
    >
      <Stepper steps={steps} current={at} />
      {steps.map(({ title, content }, i) => (
        // disabled keeps the browser from checking required fields of the other steps.
        <fieldset key={title} data-step={i} tabIndex={-1} aria-label={title} hidden={i !== at} disabled={i !== at} className="animate-fade-in outline-none">
          {content}
        </fieldset>
      ))}
      <div className="flex items-center justify-between gap-4">
        <Button variant="ghost" disabled={at === 0} onClick={() => go(at - 1)}><ArrowLeft /> Back</Button>
        <Button type="submit" variant="primary" disabled={steps[at].ready === false}>{last ? finish : next}</Button>
      </div>
    </form>
  )
}
