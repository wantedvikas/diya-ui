"use client"

import * as React from "react"
import { Monitor, Moon, Sun } from "lucide-react"

import { cn } from "@/lib/utils"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export type Theme = "light" | "dark" | "system"
const choices = [
  { value: "light", label: "Light", icon: <Sun /> },
  { value: "system", label: "Same as the device", icon: <Monitor /> },
  { value: "dark", label: "Dark", icon: <Moon /> },
]
const night = "(prefers-color-scheme: dark)"

/** Without value it looks after the dark class on <html> and remembers the choice. */
export function ThemeSwitch({
  value,
  onValueChange,
  storageKey = "theme",
  className,
}: {
  value?: Theme
  onValueChange?: (value: Theme) => void
  storageKey?: string
  className?: string
}) {
  const [inner, setInner] = React.useState<Theme>("system")
  const current = value ?? inner

  React.useEffect(() => setInner((localStorage.getItem(storageKey) as Theme | null) ?? "system"), [storageKey])

  React.useEffect(() => {
    if (value || current !== "system") return
    const device = matchMedia(night)
    const follow = () => document.documentElement.classList.toggle("dark", device.matches)
    device.addEventListener("change", follow)
    return () => device.removeEventListener("change", follow)
  }, [value, current])

  function pick(next: Theme) {
    setInner(next)
    onValueChange?.(next)
    if (value) return
    if (next === "system") localStorage.removeItem(storageKey)
    else localStorage.setItem(storageKey, next)
    document.documentElement.classList.toggle("dark", next === "system" ? matchMedia(night).matches : next === "dark")
  }

  return (
    <ToggleGroup type="single" aria-label="Theme" data-slot="theme-switch" value={current} onValueChange={(next) => next && pick(next as Theme)} className={cn("rounded-full before:rounded-full", className)}>
      {choices.map(({ value, label, icon }) => (
        <ToggleGroupItem key={value} value={value} aria-label={label} title={label} className="size-8 rounded-full px-0">
          {icon}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
