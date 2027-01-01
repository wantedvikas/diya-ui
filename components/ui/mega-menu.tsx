"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"
import { NavigationMenu as MenuPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

const top =
  "group/top flex h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3.5 text-sm font-medium transition-[box-shadow,background-color] duration-100 hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring data-[state=open]:bg-well data-[state=open]:carved"

export function MegaMenu({ className, children, ...props }: React.ComponentProps<typeof MenuPrimitive.Root>) {
  return (
    <MenuPrimitive.Root data-slot="mega-menu" delayDuration={80} className={cn("relative z-20 w-full rounded-xl bg-card p-1.5 raised-3 [&>div]:static!", className)} {...props}>
      <MenuPrimitive.List className="flex gap-1">{children}</MenuPrimitive.List>
    </MenuPrimitive.Root>
  )
}

/** With an href it is a link. Without one, its children are the panel. */
export function MegaMenuItem({ label, href, className, children, ...props }: Omit<React.ComponentProps<typeof MenuPrimitive.Item>, "label"> & { label: string; href?: string }) {
  return (
    <MenuPrimitive.Item {...props}>
      {href ? (
        <MenuPrimitive.Link href={href} className={top}>{label}</MenuPrimitive.Link>
      ) : (
        <>
          <MenuPrimitive.Trigger className={top}>
            {label} <ChevronDown aria-hidden className="size-3.5 text-muted-foreground transition-transform group-data-[state=open]/top:rotate-180" />
          </MenuPrimitive.Trigger>
          <MenuPrimitive.Content className={cn("absolute top-full left-0 mt-2.5 grid w-full gap-1 rounded-2xl bg-popover p-2.5 text-popover-foreground floating before:absolute before:inset-x-0 before:-top-3 before:h-3 data-[motion=from-end]:animate-fade-in data-[motion=from-start]:animate-fade-in data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in sm:grid-cols-2", className)}>
            {children}
          </MenuPrimitive.Content>
        </>
      )}
    </MenuPrimitive.Item>
  )
}

export function MegaMenuLink({ title, text, icon, className, ...props }: Omit<React.ComponentProps<typeof MenuPrimitive.Link>, "title"> & { title: string; text?: string; icon?: React.ReactNode }) {
  return (
    <MenuPrimitive.Link className={cn("flex items-start gap-3.5 rounded-xl p-3 text-sm hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring", className)} {...props}>
      {icon && <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-lg bg-card raised-2 [&_svg]:size-4.5">{icon}</span>}
      <span className="grid gap-0.5">
        <span className="font-medium">{title}</span>
        {text && <span className="text-[13px] leading-snug text-muted-foreground">{text}</span>}
      </span>
    </MenuPrimitive.Link>
  )
}
