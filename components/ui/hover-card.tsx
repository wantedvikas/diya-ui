"use client"

import * as React from "react"
import { HoverCard as CardPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

export function HoverCard({ openDelay = 300, closeDelay = 150, ...props }: React.ComponentProps<typeof CardPrimitive.Root>) {
  return <CardPrimitive.Root openDelay={openDelay} closeDelay={closeDelay} {...props} />
}

/** A link. Touch screens have no hover, so what the card shows must also be on the page it links to. */
export function HoverCardTrigger({ className, ...props }: React.ComponentProps<typeof CardPrimitive.Trigger>) {
  return (
    <CardPrimitive.Trigger
      className={cn("rounded-sm font-medium underline decoration-muted-foreground/50 underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", className)}
      {...props}
    />
  )
}

export function HoverCardContent({ className, sideOffset = 10, ...props }: React.ComponentProps<typeof CardPrimitive.Content>) {
  return (
    <CardPrimitive.Portal>
      <CardPrimitive.Content
        data-slot="hover-card-content"
        sideOffset={sideOffset}
        collisionPadding={12}
        className={cn(
          "z-50 w-72 rounded-xl bg-popover p-4 text-sm text-popover-foreground outline-none floating data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in",
          className
        )}
        {...props}
      />
    </CardPrimitive.Portal>
  )
}
