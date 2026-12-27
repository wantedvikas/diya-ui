"use client"

import * as React from "react"
import { Plus } from "lucide-react"
import { DropdownMenu as MenuPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

/** One round button that opens a few more above it. */
export function SpeedDial({
  label,
  icon = <Plus />,
  side = "top",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof MenuPrimitive.Root>, "modal"> & {
  label: string
  icon?: React.ReactNode
  side?: "top" | "bottom"
  className?: string
}) {
  return (
    <MenuPrimitive.Root modal={false} {...props}>
      <MenuPrimitive.Trigger
        data-slot="speed-dial"
        aria-label={label}
        className={cn(buttonVariants({ variant: "primary", size: "icon" }), "size-13 rounded-full raised-5 [&_svg]:size-5 [&_svg]:transition-transform [&_svg]:duration-200 data-[state=open]:[&_svg]:rotate-45", className)}
      >
        {icon}
      </MenuPrimitive.Trigger>
      <MenuPrimitive.Portal>
        <MenuPrimitive.Content side={side} align="end" sideOffset={14} collisionPadding={12} className="z-50 grid gap-3 pr-1 outline-none data-[state=closed]:animate-fade-out">
          {children}
        </MenuPrimitive.Content>
      </MenuPrimitive.Portal>
    </MenuPrimitive.Root>
  )
}

export function SpeedDialAction({ label, className, children, ...props }: Omit<React.ComponentProps<typeof MenuPrimitive.Item>, "textValue"> & { label: string }) {
  return (
    <MenuPrimitive.Item
      textValue={label}
      className={cn("group/action flex animate-pop-in cursor-pointer items-center justify-end gap-3 outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className)}
      {...props}
    >
      <span className="rounded-md bg-popover px-2.5 py-1 text-[13px] font-medium text-popover-foreground raised-2">{label}</span>
      <span className="grid size-11 place-items-center rounded-full bg-card text-foreground raised-3 group-data-[highlighted]/action:text-lit [&_svg]:size-4.5">{children}</span>
    </MenuPrimitive.Item>
  )
}
