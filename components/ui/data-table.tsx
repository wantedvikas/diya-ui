"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/ui/checkbox"
import { Pagination } from "@/components/ui/pagination"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type Row = { id: string }
export type Column<T> = {
  key: keyof T & string
  label: string
  align?: "left" | "right"
  sortable?: boolean
  format?: (value: T[keyof T], row: T) => React.ReactNode
}

const order = (a: unknown, b: unknown) =>
  typeof a === "number" && typeof b === "number" ? a - b : String(a ?? "").localeCompare(String(b ?? ""), undefined, { numeric: true })

export function DataTable<T extends Row>({
  columns,
  rows,
  pageSize = 10,
  selected,
  onSelectedChange,
  empty = "Nothing here",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  columns: Column<T>[]
  rows: T[]
  pageSize?: number
  selected?: string[]
  onSelectedChange?: (ids: string[]) => void
  empty?: React.ReactNode
}) {
  const [sort, setSort] = React.useState<{ key: keyof T; down: boolean }>()
  const [wanted, setPage] = React.useState(1)

  const sorted = React.useMemo(
    () => (sort ? [...rows].sort((a, b) => order(a[sort.key], b[sort.key]) * (sort.down ? -1 : 1)) : rows),
    [rows, sort]
  )
  const pages = Math.max(1, Math.ceil(rows.length / pageSize))
  const page = Math.min(wanted, pages) // fewer rows after a filter can mean fewer pages
  const shown = sorted.slice((page - 1) * pageSize, page * pageSize)
  const on = shown.filter((r) => selected?.includes(r.id)).length
  const picks = selected && onSelectedChange

  return (
    <div data-slot="data-table" className={cn("grid w-full grid-cols-[minmax(0,1fr)] gap-4", className)} {...props}>
      <Table>
        <TableHeader>
          <TableRow>
            {picks && (
              <TableHead className="w-0 pr-0">
                <Checkbox
                  aria-label="Select this page"
                  disabled={!shown.length}
                  checked={on === 0 ? false : on === shown.length || "indeterminate"}
                  onCheckedChange={(all) => {
                    const rest = selected.filter((id) => !shown.some((r) => r.id === id))
                    onSelectedChange(all === true ? [...rest, ...shown.map((r) => r.id)] : rest)
                  }}
                />
              </TableHead>
            )}
            {columns.map(({ key, label, align, sortable = true }) => (
              <TableHead
                key={key}
                className={cn(align === "right" && "text-right")}
                sort={sort?.key === key && (sort.down ? "desc" : "asc")}
                // First up, then down, then back to the order it came in.
                onSort={sortable ? () => setSort(sort?.key !== key ? { key, down: false } : sort.down ? undefined : { key, down: true }) : undefined}
              >
                {label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {shown.map((row) => (
            <TableRow key={row.id} data-state={selected?.includes(row.id) ? "selected" : undefined}>
              {picks && (
                <TableCell className="w-0 pr-0">
                  <Checkbox
                    aria-label={`Select ${String(row[columns[0].key])}`}
                    checked={selected.includes(row.id)}
                    onCheckedChange={(add) => onSelectedChange(add ? [...selected, row.id] : selected.filter((id) => id !== row.id))}
                  />
                </TableCell>
              )}
              {columns.map(({ key, align, format }) => (
                <TableCell key={key} className={cn(align === "right" && "text-right tabular-nums")}>{format ? format(row[key], row) : String(row[key] ?? "")}</TableCell>
              ))}
            </TableRow>
          ))}
          {!shown.length && (
            <TableRow>
              <TableCell colSpan={columns.length + (picks ? 1 : 0)} className="py-12 text-center text-muted-foreground">{empty}</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <div className="flex min-h-10 flex-wrap items-center justify-between gap-3 px-1 text-[13px] text-muted-foreground tabular-nums">
        <span aria-live="polite">{picks && selected.length ? `${selected.length} of ${rows.length} selected` : `${rows.length} rows`}</span>
        {pages > 1 && <Pagination page={page} count={pages} onPageChange={setPage} />}
      </div>
    </div>
  )
}
