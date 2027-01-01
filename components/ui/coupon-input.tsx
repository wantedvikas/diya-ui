"use client"

import * as React from "react"
import { Ticket, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { Spinner } from "@/components/ui/spinner"

export function CouponInput({
  onApply,
  onRemove,
  placeholder = "Coupon code",
  className,
  ...props
}: React.ComponentProps<"form"> & { onApply: (code: string) => Promise<React.ReactNode>; onRemove?: () => void; placeholder?: string }) {
  const note = React.useId()
  const [code, setCode] = React.useState("")
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState("")
  const [saving, setSaving] = React.useState<React.ReactNode>()

  if (saving)
    return (
      <div role="status" data-slot="coupon-input" className={cn("flex w-full animate-pop-in items-center gap-3 rounded-lg bg-card py-2 pr-2 pl-3.5 text-sm raised-2", className)}>
        <Ticket aria-hidden className="size-4.5 shrink-0 text-lit" />
        <span className="min-w-0 flex-1">
          <span className="font-mono font-semibold">{code}</span>
          <span className="block text-[13px] text-success">{saving}</span>
        </span>
        <Button
          size="icon-sm"
          variant="ghost"
          aria-label="Remove the coupon"
          onClick={() => {
            setSaving(undefined)
            setCode("")
            onRemove?.()
          }}
        >
          <X />
        </Button>
      </div>
    )

  return (
    <form
      data-slot="coupon-input"
      onSubmit={async (e) => {
        e.preventDefault()
        if (!code.trim() || busy) return
        setBusy(true)
        setError("")
        try {
          setSaving((await onApply(code.trim())) || "Applied")
        } catch (problem) {
          setError(problem instanceof Error && problem.message ? problem.message : "This code does not work.")
        }
        setBusy(false)
      }}
      className={cn("grid w-full gap-2", className)}
      {...props}
    >
      <InputGroup className="h-11 pr-1.5">
        <Ticket />
        <InputGroupInput
          aria-label={placeholder}
          placeholder={placeholder}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? note : undefined}
          autoComplete="off"
          spellCheck={false}
          value={code}
          onChange={(e) => {
            setCode(e.target.value.toUpperCase())
            setError("")
          }}
          className="font-mono placeholder:font-sans aria-invalid:outline-none"
        />
        <Button type="submit" size="sm" disabled={!code.trim() || busy} className="min-w-17">
          {busy ? <Spinner className="size-4" label="Checking" /> : "Apply"}
        </Button>
      </InputGroup>
      {error && <p id={note} role="alert" className="text-[13px] text-destructive">{error}</p>}
    </form>
  )
}
