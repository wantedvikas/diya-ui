"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

const sizes = { sm: "size-8 text-xs", default: "size-10 text-sm", lg: "size-14 text-base" }
const dots = { online: "bg-success", away: "bg-warning", offline: "bg-muted-foreground" }

export function Avatar({
  src,
  name,
  size = "default",
  status,
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> & {
  src?: string
  name: string
  size?: keyof typeof sizes
  status?: keyof typeof dots
}) {
  const initials = name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase()
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn("relative grid shrink-0 place-items-center rounded-full bg-card font-medium raised-1", sizes[size], className)}
      {...props}
    >
      <AvatarPrimitive.Image src={src} alt={name} className="absolute inset-0.5 size-[calc(100%-4px)] rounded-full object-cover" />
      <AvatarPrimitive.Fallback role="img" aria-label={name}>
        {initials}
      </AvatarPrimitive.Fallback>
      {status && (
        <span role="img" aria-label={status} className={cn("absolute right-0 bottom-0 size-[28%] rounded-full ring-2 ring-background", dots[status])} />
      )}
    </AvatarPrimitive.Root>
  )
}

export function AvatarGroup({ max = Infinity, className, children, ...props }: React.ComponentProps<"div"> & { max?: number }) {
  const all = React.Children.toArray(children)
  const rest = all.length - max
  return (
    <div role="group" data-slot="avatar-group" className={cn("flex -space-x-1.5", className)} {...props}>
      {all.slice(0, max)}
      {rest > 0 && (
        <span className="grid size-10 place-items-center rounded-full bg-card text-sm raised-1 font-medium text-muted-foreground">+{rest}</span>
      )}
    </div>
  )
}
