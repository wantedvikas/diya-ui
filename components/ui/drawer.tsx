"use client"

import * as React from "react"
import { X } from "lucide-react"
import { Dialog as DialogPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export const Drawer = DialogPrimitive.Root
export const DrawerTrigger = DialogPrimitive.Trigger
export const DrawerClose = DialogPrimitive.Close

const sides = {
  right: "inset-y-3 right-3 w-[min(24rem,calc(100vw-1.5rem))] [--slide:translateX(110%)]",
  left: "inset-y-3 left-3 w-[min(24rem,calc(100vw-1.5rem))] [--slide:translateX(-110%)]",
  top: "inset-x-3 top-3 max-h-[85dvh] [--slide:translateY(-110%)]",
  bottom: "inset-x-3 bottom-3 max-h-[85dvh] [--slide:translateY(110%)]",
}

export function DrawerContent({
  className,
  children,
  side = "right",
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & { side?: keyof typeof sides }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/45 data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in" />
      <DialogPrimitive.Content
        data-slot="drawer-content"
        className={cn(
          "fixed z-50 flex flex-col gap-5 overflow-y-auto rounded-2xl bg-popover p-6 text-popover-foreground outline-none floating data-[state=closed]:animate-slide-out data-[state=open]:animate-slide-in",
          sides[side],
          className
        )}
        {...props}
      >
        {children}
        <DialogPrimitive.Close aria-label="Close" className={cn(buttonVariants({ variant: "ghost", size: "icon-sm" }), "absolute top-4 right-4")}>
          <X />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}

export function DrawerHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("grid gap-1.5 pr-8", className)} {...props} />
}

export function DrawerFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mt-auto flex gap-3.5 pt-2 [&>*]:flex-1", className)} {...props} />
}

export function DrawerTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return <DialogPrimitive.Title className={cn("text-lg leading-tight font-semibold", className)} {...props} />
}

export function DrawerDescription({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return <DialogPrimitive.Description className={cn("text-sm text-muted-foreground", className)} {...props} />
}
