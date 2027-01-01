import * as React from "react"

import { cn } from "@/lib/utils"
import { CopyButton } from "@/components/ui/copy-button"

export function DescriptionList({
  items,
  className,
  ...props
}: React.ComponentProps<"dl"> & { items: { label: string; value: React.ReactNode; copy?: string }[] }) {
  return (
    <dl data-slot="description-list" className={cn("@container w-full text-sm", className)} {...props}>
      {items.map(({ label, value, copy }) => (
        <div key={label} className="grid min-h-12 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 border-t py-2.5 first:border-0 @sm:grid-cols-[9rem_minmax(0,1fr)_auto]">
          <dt className="text-muted-foreground @max-sm:col-span-full">{label}</dt>
          <dd className="font-medium break-words">{value}</dd>
          {copy && <dd className="-my-1"><CopyButton size="icon-sm" variant="ghost" value={copy} /></dd>}
        </div>
      ))}
    </dl>
  )
}
