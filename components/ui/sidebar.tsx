"use client"

import * as React from "react"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

export function Sidebar({ collapsed = false, className, ...props }: React.ComponentProps<"aside"> & { collapsed?: boolean }) {
  return (
    <aside
      data-slot="sidebar"
      data-collapsed={collapsed}
      className={cn("group/side flex h-full w-60 shrink-0 flex-col gap-5 rounded-2xl bg-card p-3.5 raised-4 transition-[width] duration-250 ease-out data-[collapsed=true]:w-17", className)}
      {...props}
    />
  )
}

export function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex h-10 items-center gap-3 overflow-hidden px-1.5 font-semibold whitespace-nowrap", className)} {...props} />
}

export function SidebarContent({ className, ...props }: React.ComponentProps<"nav">) {
  return <nav aria-label="Sidebar" className={cn("-mx-1 grid flex-1 content-start gap-5 overflow-x-hidden overflow-y-auto px-1 pb-1", className)} {...props} />
}

export function SidebarGroup({ label, className, children, ...props }: React.ComponentProps<"div"> & { label?: string }) {
  return (
    <div className={cn("grid slide-track gap-0.5 before:rounded-md before:bg-well before:carved", className)} {...props}>
      {label && <p className="px-2.5 pb-1 text-xs whitespace-nowrap text-muted-foreground transition-opacity group-data-[collapsed=true]/side:opacity-0">{label}</p>}
      {children}
    </div>
  )
}

export function SidebarItem({
  icon,
  active,
  badge,
  asChild,
  className,
  children,
  ...props
}: React.ComponentProps<"a"> & { icon?: React.ReactNode; active?: boolean; badge?: React.ReactNode; asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "a"
  return (
    <Comp
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative flex h-9 cursor-pointer items-center gap-3 overflow-hidden rounded-md px-2.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:slide-on aria-[current=page]:text-foreground not-supports-[anchor-scope:--on]:aria-[current=page]:bg-well not-supports-[anchor-scope:--on]:aria-[current=page]:carved [&_svg]:size-4.5 [&_svg]:shrink-0",
        className
      )}
      {...props}
    >
      {icon}
      <Slot.Slottable>{asChild ? children : <span className="flex-1 truncate transition-opacity group-data-[collapsed=true]/side:opacity-0">{children}</span>}</Slot.Slottable>
      {badge && <span className="transition-opacity group-data-[collapsed=true]/side:opacity-0">{badge}</span>}
    </Comp>
  )
}

export function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex items-center gap-3 overflow-hidden whitespace-nowrap", className)} {...props} />
}
