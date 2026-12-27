"use client"

import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function ThemeToggle() {
  const [mode, setMode] = useState("")
  // The home page has two of these, so both listen for a change.
  useEffect(() => {
    const read = () => setMode(document.documentElement.classList.contains("dark") ? "dark" : "light")
    read()
    window.addEventListener("theme", read)
    return () => window.removeEventListener("theme", read)
  }, [])
  return (
    <ToggleGroup
      type="single"
      aria-label="Colour mode"
      className="gap-0.5 p-1"
      value={mode}
      onValueChange={(next) => {
        if (!next) return
        localStorage.setItem("theme", next)
        document.documentElement.classList.toggle("dark", next === "dark")
        window.dispatchEvent(new Event("theme"))
      }}
    >
      <ToggleGroupItem value="light" aria-label="Light" className="px-2">
        <Sun />
      </ToggleGroupItem>
      <ToggleGroupItem value="dark" aria-label="Dark" className="px-2">
        <Moon />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
