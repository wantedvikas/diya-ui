"use client"

import * as React from "react"
import { Search, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"

export function FilterBar({
  search,
  onSearchChange,
  placeholder = "Search",
  filters = [],
  onRemove,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  search?: string
  onSearchChange?: (value: string) => void
  placeholder?: string
  filters?: { id: string; label: string }[]
  onRemove?: (id: string) => void
}) {
  return (
    <div role="search" data-slot="filter-bar" className={cn("grid w-full gap-3", className)} {...props}>
      <div className="flex flex-wrap items-center gap-2.5">
        <InputGroup className="min-w-48 flex-1">
          <Search />
          <InputGroupInput type="search" aria-label={placeholder} placeholder={placeholder} value={search} onChange={(e) => onSearchChange?.(e.target.value)} />
        </InputGroup>
        {children}
      </div>
      {filters.length > 0 && (
        <ul aria-label="Active filters" className="flex flex-wrap gap-2">
          {filters.map(({ id, label }) => (
            <li key={id} className="flex h-7 animate-spring-in items-center gap-0.5 rounded-md bg-card pr-0.5 raised-1 pl-2.5 text-[13px]">
              {label}
              <button
                type="button"
                aria-label={`Remove filter ${label}`}
                onClick={() => onRemove?.(id)}
                className="grid size-6 cursor-pointer place-items-center rounded text-muted-foreground hover:text-destructive focus-visible:outline-2 focus-visible:outline-ring"
              >
                <X className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
