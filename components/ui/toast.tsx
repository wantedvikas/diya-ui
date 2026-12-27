"use client"

import * as React from "react"
import { CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react"
import { Toaster as Sonner } from "sonner"

import { Spinner } from "@/components/ui/spinner"

export { toast } from "sonner"

/** Put one <Toaster /> in your layout, then call toast("Saved") from anywhere. */
export function Toaster(props: React.ComponentProps<typeof Sonner>) {
  return (
    <Sonner
      position="bottom-right"
      icons={{
        success: <CircleCheck className="size-5 text-success" />,
        error: <CircleAlert className="size-5 text-destructive" />,
        warning: <TriangleAlert className="size-5 text-warning" />,
        info: <Info className="size-5 text-primary" />,
        loading: <Spinner className="size-5" />,
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: "flex w-full sm:w-90 items-center gap-3 rounded-xl bg-popover p-4 text-sm text-popover-foreground floating",
          title: "font-semibold",
          description: "text-muted-foreground",
          icon: "shrink-0",
          content: "grid flex-1 gap-0.5",
          actionButton: "cursor-pointer rounded-md px-3 py-1.5 font-medium text-foreground raised-1 active:pressed-1",
          cancelButton: "cursor-pointer rounded-md px-2 py-1.5 text-muted-foreground",
          closeButton: "absolute -top-2 -left-2 grid size-6 cursor-pointer place-items-center rounded-full bg-popover raised-1",
        },
      }}
      {...props}
    />
  )
}
