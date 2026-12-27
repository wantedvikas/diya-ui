"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { CommandDialog, CommandEmpty, CommandInput, CommandItem, CommandList } from "@/components/ui/command"

export default function Demo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open the menu</Button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Go to a page">
        <CommandInput placeholder="Go to" />
        <CommandList>
          <CommandEmpty>Nothing found</CommandEmpty>
          {["Home", "Orders", "Customers", "Settings"].map((page) => (
            <CommandItem key={page} onSelect={() => setOpen(false)}>
              {page}
            </CommandItem>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  )
}
