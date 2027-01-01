"use client"

import * as React from "react"
import { Check, Heart, Plus } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export function ProductCard({
  name,
  image,
  price,
  oldPrice,
  note,
  badge,
  onAdd,
  saved,
  defaultSaved = false,
  onSavedChange,
  className,
  ...props
}: React.ComponentProps<"article"> & {
  name: string
  image: string
  price?: React.ReactNode
  oldPrice?: React.ReactNode
  note?: React.ReactNode
  badge?: React.ReactNode
  onAdd?: () => void | Promise<void>
  saved?: boolean
  defaultSaved?: boolean
  onSavedChange?: (saved: boolean) => void
}) {
  const [inner, setInner] = React.useState(defaultSaved)
  const [state, setState] = React.useState<"idle" | "busy" | "added">("idle")
  const on = saved ?? inner

  React.useEffect(() => {
    if (state !== "added") return
    const timer = setTimeout(() => setState("idle"), 1800)
    return () => clearTimeout(timer)
  }, [state])

  async function add() {
    setState("busy")
    try {
      await onAdd?.()
      setState("added")
    } catch (problem) {
      setState("idle")
      throw problem
    }
  }

  return (
    <article data-slot="product-card" aria-label={name} className={cn("group/product flex w-full flex-col rounded-2xl bg-card p-2.5 raised-4", className)} {...props}>
      <div className="relative overflow-hidden rounded-xl bg-well">
        <img src={image} alt={name} className="aspect-4/3 w-full object-cover transition-transform duration-500 ease-out group-hover/product:scale-104 motion-reduce:transition-none" />
        {badge && <span className="absolute top-3 left-3">{badge}</span>}
        <button
          type="button"
          aria-pressed={on}
          aria-label={`Save ${name}`}
          onClick={() => {
            setInner(!on)
            onSavedChange?.(!on)
          }}
          className="absolute top-2.5 right-2.5 grid size-9 cursor-pointer place-items-center rounded-full bg-card text-muted-foreground transition-[box-shadow,translate] duration-100 raised-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-px active:pressed-1 aria-pressed:text-lit"
        >
          <Heart key={String(on)} className={cn("size-4.5", on && "animate-pop-in fill-current")} />
        </button>
      </div>
      <div className="flex items-end justify-between gap-3 px-2.5 pt-4 pb-2">
        <div className="grid min-w-0 gap-0.5">
          <h3 className="truncate text-sm font-medium">{name}</h3>
          {note && <p className="truncate text-[13px] text-muted-foreground">{note}</p>}
          <p className="mt-1.5 flex items-baseline gap-2 tabular-nums">
            <span className="text-lg leading-none font-semibold">{price}</span>
            {oldPrice && <s className="text-[13px] text-muted-foreground"><span className="sr-only">Was </span>{oldPrice}</s>}
          </p>
        </div>
        {onAdd && (
          <Button size="icon" variant="primary" disabled={state === "busy"} aria-label={state === "added" ? `${name} added` : `Add ${name}`} onClick={add}>
            {state === "added" ? <Check className="animate-pop-in" /> : <Plus />}
          </Button>
        )}
      </div>
    </article>
  )
}
