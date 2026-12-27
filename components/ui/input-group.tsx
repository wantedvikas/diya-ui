import * as React from "react"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"

/** One box shared by an input and what sits beside it: icons, text, buttons. */
export function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="input-group"
      className={cn(
        "flex h-10 w-full items-center gap-2 rounded-lg bg-well px-3.5 text-muted-foreground carved has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-ring has-[input:disabled]:opacity-50 has-[input[aria-invalid=true]]:outline-2 has-[input[aria-invalid=true]]:outline-destructive [&_svg:not([class*=size-])]:size-4 [&>svg]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

export function InputGroupInput({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <Input
      className={cn("h-full flex-1 rounded-none bg-transparent px-0 text-foreground shadow-none! outline-none disabled:opacity-100", className)}
      {...props}
    />
  )
}

export function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("shrink-0 text-sm", className)} {...props} />
}
