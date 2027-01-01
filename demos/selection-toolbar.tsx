"use client"

import { useState } from "react"
import { Copy, MessageSquare, Search } from "lucide-react"

import { SelectionToolbar } from "@/components/ui/selection-toolbar"

export default function Demo() {
  const [said, setSaid] = useState("Select a few words above.")
  return (
    <div className="grid w-full max-w-md gap-5">
      <SelectionToolbar
        actions={[
          { label: "Copy", icon: <Copy />, onPick: (text) => navigator.clipboard.writeText(text).then(() => setSaid(`Copied “${text}”`), () => setSaid("The browser did not allow copying.")) },
          { label: "Comment", icon: <MessageSquare />, onPick: (text) => setSaid(`Comment on “${text}”`) },
          { label: "Look up", icon: <Search />, onPick: (text) => setSaid(`Look up “${text}”`) },
        ]}
        className="rounded-2xl bg-card p-6 text-[15px] leading-7 raised-4"
      >
        Brass turns dark with time. Rub it with half a lemon and a little salt, rinse it with warm water, and dry it at once. It will shine again for about a month.
      </SelectionToolbar>
      <p aria-live="polite" className="text-center text-[13px] text-muted-foreground">{said}</p>
    </div>
  )
}
