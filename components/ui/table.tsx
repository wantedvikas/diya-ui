import * as React from "react"
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"

export function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div data-slot="table" className="w-full overflow-x-auto rounded-2xl bg-card raised-4">
      <table className={cn("w-full text-sm", className)} {...props} />
    </div>
  )
}

export function TableHeader(props: React.ComponentProps<"thead">) {
  return <thead {...props} />
}

export function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody className={cn("[&>tr]:border-t [&>tr:hover]:bg-accent [&>tr[data-state=selected]]:bg-accent", className)} {...props} />
}

export function TableRow(props: React.ComponentProps<"tr">) {
  return <tr {...props} />
}

export function TableHead({
  className,
  sort,
  onSort,
  children,
  ...props
}: React.ComponentProps<"th"> & { sort?: "asc" | "desc" | false; onSort?: () => void }) {
  const Icon = sort === "asc" ? ArrowUp : sort === "desc" ? ArrowDown : ChevronsUpDown
  return (
    <th
      aria-sort={sort === "asc" ? "ascending" : sort === "desc" ? "descending" : undefined}
      className={cn("h-11 px-5 text-left text-[13px] font-medium whitespace-nowrap text-muted-foreground", className)}
      {...props}
    >
      {onSort ? (
        <button
          type="button"
          onClick={onSort}
          className={cn("inline-flex cursor-pointer items-center gap-1.5 rounded hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring", sort && "text-primary")}
        >
          {children}
          <Icon className="size-3.5" />
        </button>
      ) : (
        children
      )}
    </th>
  )
}

export function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return <td className={cn("px-5 py-3 whitespace-nowrap", className)} {...props} />
}
