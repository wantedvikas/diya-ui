"use client"

import * as React from "react"
import { OTPInput, OTPInputContext } from "input-otp"

import { cn } from "@/lib/utils"

export function InputOTP({ className, containerClassName, ...props }: React.ComponentProps<typeof OTPInput>) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn("flex items-center gap-2 has-disabled:opacity-50", containerClassName)}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
    />
  )
}

export function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex items-center gap-2", className)} {...props} />
}

export function InputOTPSlot({ index, className, ...props }: React.ComponentProps<"div"> & { index: number }) {
  const { char, hasFakeCaret, isActive } = React.useContext(OTPInputContext).slots[index] ?? {}
  return (
    <div
      data-active={isActive}
      className={cn(
        "relative grid h-13 w-11 place-items-center rounded-lg text-lg font-semibold tabular-nums transition-[box-shadow,background-color] duration-150 data-[active=true]:outline-2 data-[active=true]:outline-ring",
        char ? "bg-card raised-2" : "bg-well carved",
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && <span className="absolute h-5 w-px animate-pulse bg-foreground" />}
    </div>
  )
}

export function InputOTPSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return <div role="separator" className={cn("h-0.5 w-3 rounded-full bg-border", className)} {...props} />
}
