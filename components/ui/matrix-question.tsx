"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export function MatrixQuestion({
  rows,
  columns,
  value,
  defaultValue = {},
  onValueChange,
  "aria-label": label,
  className,
  ...props
}: Omit<React.ComponentProps<"table">, "defaultValue"> & {
  rows: string[]
  columns: string[]
  value?: Record<string, string>
  defaultValue?: Record<string, string>
  onValueChange?: (value: Record<string, string>) => void
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const name = React.useId()
  const current = value ?? inner
  return (
    <div className="w-full overflow-x-auto rounded-2xl bg-card raised-4">
      <table data-slot="matrix-question" aria-label={label} className={cn("w-full text-sm", className)} {...props}>
        <thead>
          <tr>
            <td className="w-2/5" />
            {columns.map((column) => (
              <th key={column} scope="col" className="px-1 pt-4 pb-3 text-center align-bottom text-xs font-medium text-muted-foreground">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row} className="border-t">
              <th scope="row" className="py-3 pr-2 pl-5 text-left font-medium">{row}</th>
              {columns.map((column) => (
                <td key={column} className="p-1 text-center">
                  <label className="inline-grid size-11 cursor-pointer place-items-center rounded-lg has-focus-visible:outline-2 has-focus-visible:outline-ring">
                    <input
                      type="radio"
                      name={`${name}-${row}`}
                      aria-label={`${row}: ${column}`}
                      checked={current[row] === column}
                      onChange={() => {
                        const next = { ...current, [row]: column }
                        setInner(next)
                        onValueChange?.(next)
                      }}
                      className="peer sr-only"
                    />
                    <span className="grid size-5.5 place-items-center rounded-full bg-well carved *:scale-0 peer-checked:*:scale-100">
                      <span className="size-2.5 rounded-full bg-lit transition-[scale] duration-200 ease-spring" />
                    </span>
                  </label>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
