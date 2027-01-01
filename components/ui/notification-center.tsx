"use client"

import * as React from "react"
import { Bell } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export type Notification = { id: string; title: React.ReactNode; text?: React.ReactNode; time: string; read?: boolean; icon?: React.ReactNode }

export function NotificationCenter({
  items,
  onItemsChange,
  onOpenItem,
  className,
  ...props
}: React.ComponentProps<typeof PopoverTrigger> & { items: Notification[]; onItemsChange: (items: Notification[]) => void; onOpenItem?: (id: string) => void }) {
  const [tab, setTab] = React.useState("all")
  const fresh = items.filter((n) => !n.read)
  const list = tab === "all" ? items : fresh
  return (
    <Popover>
      <PopoverTrigger data-slot="notification-center" aria-label={fresh.length ? `Notifications, ${fresh.length} new` : "Notifications"} className={cn(buttonVariants({ size: "icon" }), "relative", className)} {...props}>
          <Bell />
          {fresh.length > 0 && (
            <span key={fresh.length} aria-hidden className="absolute -top-1.5 -right-1.5 grid h-5 min-w-5 animate-pop-in place-items-center rounded-full bg-lit px-1 text-[11px] leading-none font-semibold text-lit-foreground tabular-nums raised-1 [--hi:rgba(255,255,255,0.35)]">
              {Math.min(fresh.length, 99)}
            </span>
          )}
      </PopoverTrigger>
      <PopoverContent align="end" aria-label="Notifications" className="w-88 max-w-[calc(100vw-1.5rem)] p-0">
        <div className="flex items-center justify-between gap-3 p-3.5 pb-3">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList><TabsTrigger value="all">All</TabsTrigger><TabsTrigger value="new">New</TabsTrigger></TabsList>
          </Tabs>
          <Button size="sm" variant="ghost" disabled={!fresh.length} onClick={() => onItemsChange(items.map((n) => ({ ...n, read: true })))}>Mark all read</Button>
        </div>
        <ul className="max-h-80 overflow-y-auto border-t p-1.5">
          {list.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => {
                  onItemsChange(items.map((n) => (n.id === item.id ? { ...n, read: true } : n)))
                  onOpenItem?.(item.id)
                }}
                className="flex w-full cursor-pointer gap-3 rounded-lg p-2.5 text-left hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
              >
                {item.icon && <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-well text-muted-foreground carved [&_svg]:size-4">{item.icon}</span>}
                <span className="grid min-w-0 flex-1 gap-0.5">
                  <span className={cn(!item.read && "font-medium")}>{item.title}</span>
                  {item.text && <span className="truncate text-[13px] text-muted-foreground">{item.text}</span>}
                  <span className="text-xs text-muted-foreground">{item.time}</span>
                </span>
                {!item.read && <span role="img" aria-label="New" className="mt-1.5 size-2 shrink-0 rounded-full bg-lit" />}
              </button>
            </li>
          ))}
          {!list.length && <li className="py-12 text-center text-muted-foreground">Nothing new</li>}
        </ul>
      </PopoverContent>
    </Popover>
  )
}
