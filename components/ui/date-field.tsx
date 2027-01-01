"use client"

import * as React from "react"

import { Segment, Segments } from "@/components/ui/segment-parts"

type Parts = { d?: number; m?: number; y?: number }
const fields = {
  d: { label: "Day", placeholder: "DD", min: 1, max: 31, digits: 2 },
  m: { label: "Month", placeholder: "MM", min: 1, max: 12, digits: 2 },
  y: { label: "Year", placeholder: "YYYY", min: 1900, max: 2100, digits: 4 },
}

const split = (text: string): Parts => {
  const [y, m, d] = text.split("-").map(Number)
  return text ? { y, m, d } : {}
}
/** Empty while a part is missing, or for a day that does not exist, such as 31 February. */
function join({ d, m, y }: Parts) {
  if (!d || !m || !y || d > new Date(y, m, 0).getDate()) return ""
  return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`
}

export function DateField({
  value,
  defaultValue = "",
  onValueChange,
  order = "dmy",
  name,
  disabled,
  "aria-label": label = "Date",
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  order?: "dmy" | "mdy" | "ymd"
  name?: string
  disabled?: boolean
}) {
  const [parts, setParts] = React.useState(() => split(value ?? defaultValue))
  if (value && value !== join(parts)) setParts(split(value))
  const whole = Boolean(parts.d && parts.m && parts.y)

  return (
    <Segments data-slot="date-field" aria-label={label} aria-invalid={(whole && !join(parts)) || undefined} {...props}>
      {([...order] as ("d" | "m" | "y")[]).map((key, i) => {
        const { label, ...field } = fields[key]
        return (
          <React.Fragment key={key}>
            {i > 0 && <span aria-hidden className="text-muted-foreground">/</span>}
            <Segment
              aria-label={label}
              disabled={disabled}
              value={parts[key]}
              onValueChange={(next) => {
                const now = { ...parts, [key]: next }
                setParts(now)
                if (join(now) !== join(parts)) onValueChange?.(join(now))
              }}
              {...field}
            />
          </React.Fragment>
        )
      })}
      {name && <input type="hidden" name={name} value={join(parts)} />}
    </Segments>
  )
}
