"use client"

import * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

export function RadioCards({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return <RadioGroupPrimitive.Root data-slot="radio-cards" className={cn("grid gap-3", className)} {...props} />
}

export function RadioCard({
  className,
  title,
  description,
  icon,
  children,
  ...props
}: Omit<React.ComponentProps<typeof RadioGroupPrimitive.Item>, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  icon?: React.ReactNode
}) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-card"
      className={cn(
        "group flex cursor-pointer items-start gap-3.5 rounded-xl p-4 text-left bg-card transition-[box-shadow,translate,background-color] duration-100 raised-2 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-well data-[state=checked]:pressed-1 [&_svg:not([class*=size-])]:size-5",
        className
      )}
      {...props}
    >
      {icon && <span className="mt-0.5 text-muted-foreground group-data-[state=checked]:text-foreground">{icon}</span>}
      <span className="grid flex-1 gap-0.5 text-sm">
        <span className="font-semibold">{title}</span>
        {description && <span className="text-muted-foreground">{description}</span>}
        {children}
      </span>
      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-well carved">
        <RadioGroupPrimitive.Indicator className="size-2.5 animate-spring-in rounded-full bg-lit" />
      </span>
    </RadioGroupPrimitive.Item>
  )
}
