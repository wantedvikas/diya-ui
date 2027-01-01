"use client"

import { Avatar } from "@/components/ui/avatar"
import { VirtualList } from "@/components/ui/virtual-list"

const first = ["Asha", "Kabir", "Meera", "Arjun", "Sara", "Rohan", "Nisha", "Dev", "Isha", "Omar", "Tara"]
const last = ["Rao", "Shah", "Iyer", "Nair", "Khan", "Das", "Patel", "Joshi", "Menon", "Ali", "Bose", "Gill", "Roy"]

export default function Demo() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <VirtualList count={10000} rowHeight={60} aria-label="Customers">
        {(i) => {
          const name = `${first[i % first.length]} ${last[i % last.length]}`
          return (
            <div className="flex h-full items-center gap-3.5 border-b px-4 text-sm">
              <Avatar size="sm" name={name} />
              <span className="font-medium">{name}</span>
              <span className="ml-auto text-muted-foreground tabular-nums">{(i + 1).toLocaleString("en-IN")}</span>
            </div>
          )
        }}
      </VirtualList>
      <p className="text-center text-[13px] text-muted-foreground">10,000 rows</p>
    </div>
  )
}
