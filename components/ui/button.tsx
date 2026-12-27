import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

export const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-card text-sm font-medium whitespace-nowrap text-foreground transition-[box-shadow,translate,background-color,color] duration-100 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4",
  {
    variants: {
      variant: {
        default: "raised-2 active:pressed-2",
        primary:
          "bg-primary text-primary-foreground raised-2 [--hi:rgba(255,255,255,0.22)] active:pressed-2",
        secondary: "bg-secondary raised-1 active:pressed-1",
        outline: "bg-well carved active:bg-secondary",
        ghost: "bg-transparent hover:bg-secondary",
        destructive: "text-destructive raised-2 active:pressed-2",
        link: "h-auto bg-transparent px-0 text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4.5",
        sm: "h-8 rounded-md px-3 text-[13px]",
        lg: "h-12 px-6",
        icon: "size-10",
        "icon-sm": "size-8 rounded-md",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

export function Button({
  className,
  variant,
  size,
  asChild = false,
  type = "button",
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp
      data-slot="button"
      type={asChild ? undefined : type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}
