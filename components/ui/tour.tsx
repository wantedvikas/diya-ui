"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "radix-ui"

import { Button } from "@/components/ui/button"

export type TourStep = { target: string; title: string; text: React.ReactNode }

const GAP = 8

export function Tour({ steps, step, onStepChange }: { steps: TourStep[]; step: number | null; onStepChange: (step: number | null) => void }) {
  const [box, setBox] = React.useState<DOMRect>()
  const now = step === null ? undefined : steps[step]
  const target = now?.target

  React.useEffect(() => {
    const el = target ? document.querySelector(target) : null
    if (!el) return setBox(undefined)
    const read = () => setBox(el.getBoundingClientRect())
    el.scrollIntoView({ block: "center" })
    read()
    window.addEventListener("scroll", read, true)
    window.addEventListener("resize", read)
    return () => {
      window.removeEventListener("scroll", read, true)
      window.removeEventListener("resize", read)
    }
  }, [target])

  if (!now || step === null || !box) return null
  const last = step === steps.length - 1
  const spot = new DOMRect(box.x - GAP, box.y - GAP, box.width + GAP * 2, box.height + GAP * 2)

  return (
    <PopoverPrimitive.Root open modal onOpenChange={(open) => !open && onStepChange(null)}>
      <PopoverPrimitive.Anchor virtualRef={{ current: { getBoundingClientRect: () => spot } }} />
      <PopoverPrimitive.Portal>
        <div>
          {/* One huge shadow darkens everything around the hole. */}
          <div
            aria-hidden
            className="pointer-events-none fixed z-50 rounded-xl transition-[left,top,width,height] duration-300 ease-out motion-reduce:transition-none"
            style={{ left: spot.x, top: spot.y, width: spot.width, height: spot.height, boxShadow: "0 0 0 2px var(--lit), 0 0 0 200vmax rgba(0,0,0,0.5)" }}
          />
          <PopoverPrimitive.Content
            key={step}
            data-slot="tour"
            aria-label={now.title}
            sideOffset={14}
            collisionPadding={12}
            onInteractOutside={(e) => e.preventDefault()}
            className="z-50 grid w-72 animate-fade-in gap-2 rounded-xl bg-popover p-4.5 text-sm text-popover-foreground outline-none floating"
          >
            <p className="font-semibold">{now.title}</p>
            <div className="text-muted-foreground">{now.text}</div>
            <div className="mt-2.5 flex items-center gap-2.5">
              <span className="mr-auto text-[13px] text-muted-foreground tabular-nums">{step + 1} of {steps.length}</span>
              {step > 0 ? <Button size="sm" onClick={() => onStepChange(step - 1)}>Back</Button> : <Button size="sm" variant="ghost" onClick={() => onStepChange(null)}>Skip</Button>}
              <Button size="sm" variant="primary" autoFocus onClick={() => onStepChange(last ? null : step + 1)}>{last ? "Done" : "Next"}</Button>
            </div>
          </PopoverPrimitive.Content>
        </div>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}
