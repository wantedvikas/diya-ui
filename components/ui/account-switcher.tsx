"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function AccountSwitcher({
  accounts,
  value,
  defaultValue = accounts[0]?.id,
  onValueChange,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"button">, "value" | "defaultValue"> & {
  accounts: { id: string; name: string; detail?: string; avatar?: string }[]
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = accounts.find((a) => a.id === (value ?? inner)) ?? accounts[0]
  if (!current) return null
  const face = (account: typeof current) => (
    <>
      <Avatar size="sm" name={account.name} src={account.avatar} />
      <span className="grid min-w-0 flex-1 text-left leading-snug">
        <span className="truncate font-medium">{account.name}</span>
        {account.detail && <span className="truncate text-[13px] text-muted-foreground">{account.detail}</span>}
      </span>
    </>
  )
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          data-slot="account-switcher"
          className={cn("flex w-full cursor-pointer items-center gap-3 rounded-xl bg-card py-2 pr-3.5 pl-2.5 text-sm transition-[box-shadow,translate] duration-100 raised-2 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring active:translate-y-px active:pressed-2 data-[state=open]:pressed-1", className)}
          {...props}
        >
          {face(current)}
          <ChevronsUpDown aria-hidden className="size-4 shrink-0 text-muted-foreground" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-(--radix-dropdown-menu-trigger-width) min-w-60">
        {accounts.map((account) => (
          <DropdownMenuItem
            key={account.id}
            className="gap-3 px-2 py-2"
            onSelect={() => {
              setInner(account.id)
              onValueChange?.(account.id)
            }}
          >
            {face(account)}
            {account.id === current.id && <Check role="img" aria-label="Current" className="size-4 text-lit" />}
          </DropdownMenuItem>
        ))}
        {children && <><DropdownMenuSeparator />{children}</>}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
