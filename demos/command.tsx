import { FileText, Home, Plus, Settings } from "lucide-react"

import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@/components/ui/command"

export default function Demo() {
  return (
    <Command className="max-w-sm rounded-2xl bg-card raised-4">
      <CommandInput placeholder="Type a page or an action" />
      <CommandList>
        <CommandEmpty>Nothing found</CommandEmpty>
        <CommandGroup heading="Pages">
          <CommandItem>
            <Home /> Home
          </CommandItem>
          <CommandItem>
            <FileText /> Orders
          </CommandItem>
          <CommandItem>
            <Settings /> Settings
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Actions">
          <CommandItem>
            <Plus /> New order
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
