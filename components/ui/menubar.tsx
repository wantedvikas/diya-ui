"use client"

import * as React from "react"
import { Check, ChevronRight } from "lucide-react"
import { Menubar as MenuPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

const panel =
  "z-50 min-w-48 overflow-hidden rounded-lg bg-popover p-1.5 text-popover-foreground outline-none floating data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in"
const row =
  "flex cursor-pointer items-center gap-2.5 rounded-md px-3 py-1.5 text-sm outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-accent data-[state=open]:bg-accent [&_svg:not([class*=size-])]:size-4 [&_svg:not([class*=text-])]:text-muted-foreground"

export function Menubar({ className, ...props }: React.ComponentProps<typeof MenuPrimitive.Root>) {
  return <MenuPrimitive.Root data-slot="menubar" className={cn("flex w-fit items-center gap-0.5 rounded-xl bg-card p-1 raised-3", className)} {...props} />
}

export function MenubarTrigger({ className, ...props }: React.ComponentProps<typeof MenuPrimitive.Trigger>) {
  return (
    <MenuPrimitive.Trigger
      className={cn("cursor-pointer rounded-lg px-3 py-1.5 text-sm font-medium outline-none select-none data-[highlighted]:bg-accent data-[state=open]:bg-well data-[state=open]:carved", className)}
      {...props}
    />
  )
}

export const MenubarMenu = MenuPrimitive.Menu
export const MenubarGroup = MenuPrimitive.Group
export const MenubarRadioGroup = MenuPrimitive.RadioGroup
export const MenubarSub = MenuPrimitive.Sub

export function MenubarContent({ className, ...props }: React.ComponentProps<typeof MenuPrimitive.Content>) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Content data-slot="menubar-content" sideOffset={10} collisionPadding={12} className={cn(panel, className)} {...props} />
    </MenuPrimitive.Portal>
  )
}

export function MenubarItem({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof MenuPrimitive.Item> & { variant?: "default" | "destructive" }) {
  return (
    <MenuPrimitive.Item
      data-variant={variant}
      className={cn(row, "data-[variant=destructive]:text-destructive data-[variant=destructive]:[&_svg]:text-destructive!", className)}
      {...props}
    />
  )
}

export function MenubarCheckboxItem({ className, children, ...props }: React.ComponentProps<typeof MenuPrimitive.CheckboxItem>) {
  return (
    <MenuPrimitive.CheckboxItem className={cn(row, className)} {...props}>
      <span className="grid size-4 place-items-center rounded-[5px] bg-well carved">
        <MenuPrimitive.ItemIndicator>
          <Check className="size-3.5 text-lit" strokeWidth={3} />
        </MenuPrimitive.ItemIndicator>
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  )
}

export function MenubarRadioItem({ className, children, ...props }: React.ComponentProps<typeof MenuPrimitive.RadioItem>) {
  return (
    <MenuPrimitive.RadioItem className={cn(row, className)} {...props}>
      <span className="grid size-4 place-items-center rounded-full bg-well carved">
        <MenuPrimitive.ItemIndicator className="size-2 rounded-full bg-lit" />
      </span>
      {children}
    </MenuPrimitive.RadioItem>
  )
}

export function MenubarLabel({ className, ...props }: React.ComponentProps<typeof MenuPrimitive.Label>) {
  return <MenuPrimitive.Label className={cn("px-3 py-1.5 text-xs text-muted-foreground", className)} {...props} />
}

export function MenubarSeparator({ className, ...props }: React.ComponentProps<typeof MenuPrimitive.Separator>) {
  return <MenuPrimitive.Separator className={cn("mx-2 my-1.5 h-px bg-border", className)} {...props} />
}

export function MenubarShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("ml-auto pl-6 text-xs text-muted-foreground", className)} {...props} />
}

export function MenubarSubTrigger({ className, children, ...props }: React.ComponentProps<typeof MenuPrimitive.SubTrigger>) {
  return (
    <MenuPrimitive.SubTrigger className={cn(row, className)} {...props}>
      {children}
      <ChevronRight className="ml-auto" />
    </MenuPrimitive.SubTrigger>
  )
}

export function MenubarSubContent({ className, ...props }: React.ComponentProps<typeof MenuPrimitive.SubContent>) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.SubContent sideOffset={8} collisionPadding={12} className={cn(panel, className)} {...props} />
    </MenuPrimitive.Portal>
  )
}
