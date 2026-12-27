"use client"

import * as React from "react"
import { AlertDialog as DialogPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export const AlertDialog = DialogPrimitive.Root
export const AlertDialogTrigger = DialogPrimitive.Trigger

export function AlertDialogContent({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Content>) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/45 p-4 data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in">
        <DialogPrimitive.Content
          data-slot="alert-dialog-content"
          className={cn(
            "grid w-full max-w-sm gap-2 rounded-2xl bg-popover p-6 text-popover-foreground outline-none floating data-[state=closed]:animate-pop-out data-[state=open]:animate-pop-in",
            className
          )}
          {...props}
        />
      </DialogPrimitive.Overlay>
    </DialogPrimitive.Portal>
  )
}

export function AlertDialogTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return <DialogPrimitive.Title className={cn("text-lg leading-tight font-semibold", className)} {...props} />
}

export function AlertDialogDescription({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return <DialogPrimitive.Description className={cn("text-sm text-muted-foreground", className)} {...props} />
}

export function AlertDialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-col-reverse gap-3.5 pt-4 sm:flex-row sm:justify-end", className)} {...props} />
}

export function AlertDialogCancel({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Cancel>) {
  return <DialogPrimitive.Cancel className={cn(buttonVariants(), className)} {...props} />
}

export function AlertDialogAction({
  className,
  variant = "primary",
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Action> & { variant?: "primary" | "destructive" }) {
  return <DialogPrimitive.Action className={cn(buttonVariants({ variant }), className)} {...props} />
}
