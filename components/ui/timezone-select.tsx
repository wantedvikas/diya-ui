"use client"

import * as React from "react"

import { Combobox, type Option } from "@/components/ui/combobox"

function offset(zone: string) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: zone, timeZoneName: "longOffset" }).formatToParts(new Date())
  return parts.find((p) => p.type === "timeZoneName")!.value.replace("GMT", "") || "+00:00"
}
const label = (zone: string) => zone.replaceAll("_", " ").replace("/", " / ")

export function TimezoneSelect({
  value,
  defaultValue = "Asia/Kolkata",
  onValueChange,
  ...props
}: Omit<React.ComponentProps<typeof Combobox>, "options">) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner
  const [zones, setZones] = React.useState<Option[]>([])

  // The browser knows the zones and the offsets of today, a server may know others.
  React.useEffect(() => {
    const names = new Set([...Intl.supportedValuesOf("timeZone"), current])
    const list = [...names].map((value) => ({ value, offset: offset(value) }))
    const minutes = (o: string) => parseInt(o) * 60 + Math.sign(parseInt(o) || 1) * Number(o.slice(4))
    list.sort((a, b) => minutes(a.offset) - minutes(b.offset) || a.value.localeCompare(b.value))
    setZones(list.map(({ value, offset }) => ({ value, label: `${label(value)} (${offset})` })))
  }, [current])

  return (
    <Combobox
      data-slot="timezone-select"
      aria-label="Time zone"
      searchPlaceholder="Search a city"
      options={zones.length ? zones : [{ value: current, label: label(current) }]}
      value={current}
      onValueChange={(next) => {
        setInner(next)
        onValueChange?.(next)
      }}
      {...props}
    />
  )
}
