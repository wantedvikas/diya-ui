"use client"

import { useState } from "react"

import { EditorTabs } from "@/components/ui/editor-tabs"

export default function Demo() {
  const [tabs, setTabs] = useState([{ id: "1", label: "shop.ts" }, { id: "2", label: "prices.ts", changed: true }, { id: "3", label: "readme.md" }])
  const [at, setAt] = useState("1")
  return (
    <div className="w-full max-w-lg rounded-2xl bg-card p-2 raised-4">
      <EditorTabs
        tabs={tabs}
        value={at}
        onValueChange={setAt}
        onClose={(id) => setTabs(tabs.filter((t) => t.id !== id))}
        onAdd={() => {
          const id = String(Date.now())
          setTabs([...tabs, { id, label: `new-${tabs.length + 1}.ts`, changed: true }])
          setAt(id)
        }}
      />
      <p className="grid h-36 place-items-center text-sm text-muted-foreground">{tabs.find((t) => t.id === at)?.label ?? "No open file"}</p>
    </div>
  )
}
