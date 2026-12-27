"use client"

import { useEffect, useState } from "react"

import { CopyButton } from "@/components/ui/copy-button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const run = {
  pnpm: { exec: "pnpm dlx", add: "pnpm add" },
  npm: { exec: "npx", add: "npm install" },
  yarn: { exec: "yarn dlx", add: "yarn add" },
  bun: { exec: "bunx --bun", add: "bun add" },
}
type Manager = keyof typeof run

/** exec: a command to run once, for example "shadcn@latest add ...". add: packages to install. */
export function PackageManager({ exec, add }: { exec?: string; add?: string }) {
  const [manager, setManager] = useState<Manager>("npm")

  // Every block on the page follows the same choice, and so does the next visit.
  useEffect(() => {
    const read = () => {
      const saved = localStorage.getItem("manager")
      if (saved && saved in run) setManager(saved as Manager)
    }
    read()
    window.addEventListener("manager", read)
    return () => window.removeEventListener("manager", read)
  }, [])

  return (
    <Tabs
      value={manager}
      onValueChange={(next) => {
        localStorage.setItem("manager", next)
        window.dispatchEvent(new Event("manager"))
      }}
      className="gap-3"
    >
      <TabsList>
        {Object.keys(run).map((name) => (
          <TabsTrigger key={name} value={name}>{name}</TabsTrigger>
        ))}
      </TabsList>
      {Object.entries(run).map(([name, commands]) => {
        const command = exec ? `${commands.exec} ${exec}` : `${commands.add} ${add}`
        return (
          <TabsContent key={name} value={name} className="relative rounded-xl bg-well carved">
            <pre className="overflow-x-auto py-3.5 pr-14 pl-4.5 font-mono text-[13px]">{command}</pre>
            <CopyButton value={command} size="icon-sm" className="absolute top-2 right-2" />
          </TabsContent>
        )
      })}
    </Tabs>
  )
}
