"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function SplitButton({
  actions,
  menuLabel = "More options",
  variant = "default",
  size = "default",
  disabled,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "variant" | "size" | "asChild"> & {
  actions: { label: string; icon?: React.ReactNode; onSelect: () => void; disabled?: boolean }[]
  menuLabel?: string
  variant?: "default" | "primary"
  size?: "sm" | "default" | "lg"
}) {
  return (
    <ButtonGroup
      data-slot="split-button"
      className={cn(
        variant === "primary" &&
          "bg-primary text-primary-foreground [--hi:rgba(255,255,255,0.22)] [&>*]:text-primary-foreground [&>*:active]:bg-primary-foreground/15 data-[orientation=horizontal]:[&>*:not(:first-child)]:border-primary-foreground/25",
        className
      )}
    >
      <Button size={size} disabled={disabled} {...props} />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size={size} disabled={disabled} aria-label={menuLabel} className="px-2.5">
            <ChevronDown />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {actions.map(({ label, icon, ...action }) => (
            <DropdownMenuItem key={label} {...action}>
              {icon}
              {label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </ButtonGroup>
  )
}
