"use client"

import * as React from "react"
import { Plus, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export type RuleField = { name: string; type: "text" | "number" | "choice"; options?: string[] }
export type Rule = { field: string; is: string; value: string }
export type RuleSet = { match: "all" | "any"; rules: Rule[] }

const tests: Record<RuleField["type"], Record<string, (have: string, want: string) => boolean>> = {
  text: {
    contains: (a, b) => a.toLowerCase().includes(b.toLowerCase()),
    "does not contain": (a, b) => !a.toLowerCase().includes(b.toLowerCase()),
    is: (a, b) => a.toLowerCase() === b.toLowerCase(),
  },
  number: { "is above": (a, b) => Number(a) > Number(b), "is below": (a, b) => Number(a) < Number(b), is: (a, b) => Number(a) === Number(b) },
  choice: { is: (a, b) => a === b, "is not": (a, b) => a !== b },
}

/** True when an object meets the rules. Rules without a value are skipped. */
export function passes({ match, rules }: RuleSet, item: Record<string, string | number>, fields: RuleField[]) {
  const active = rules.filter((r) => r.value !== "")
  const test = (r: Rule) => {
    const type = fields.find((f) => f.name === r.field)?.type
    return Boolean(type && tests[type][r.is]?.(String(item[r.field] ?? ""), r.value))
  }
  return match === "all" ? active.every(test) : !active.length || active.some(test)
}

function Pick({ label, options, value, onChange, className }: { label: string; options: string[]; value: string; onChange: (v: string) => void; className?: string }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={label} className={className}><SelectValue placeholder="Pick" /></SelectTrigger>
      <SelectContent>{options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
    </Select>
  )
}

export function RuleBuilder({
  fields,
  value,
  defaultValue = { match: "all", rules: [] },
  onValueChange,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  fields: RuleField[]
  value?: RuleSet
  defaultValue?: RuleSet
  onValueChange?: (value: RuleSet) => void
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const current = value ?? inner

  function change(part: Partial<RuleSet>) {
    const next = { ...current, ...part }
    setInner(next)
    onValueChange?.(next)
  }
  const fresh = (name: string): Rule => ({ field: name, is: Object.keys(tests[fields.find((f) => f.name === name)!.type])[0], value: "" })
  const edit = (i: number, rule: Rule) => change({ rules: current.rules.map((r, n) => (n === i ? rule : r)) })

  return (
    <div data-slot="rule-builder" className={cn("grid w-full gap-4", className)} {...props}>
      <div className="flex flex-wrap items-center gap-3 text-sm">
        Match
        <ToggleGroup type="single" aria-label="Match" value={current.match} onValueChange={(match) => match && change({ match: match as RuleSet["match"] })}>
          <ToggleGroupItem value="all">All</ToggleGroupItem>
          <ToggleGroupItem value="any">Any</ToggleGroupItem>
        </ToggleGroup>
        of these
      </div>
      {current.rules.map((rule, i) => {
        const field = fields.find((f) => f.name === rule.field) ?? fields[0]
        return (
          <div key={i} role="group" aria-label={`Rule ${i + 1}`} className="grid animate-fade-in grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-2.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)_auto]">
            <Pick label="Field" options={fields.map((f) => f.name)} value={rule.field} onChange={(name) => edit(i, fresh(name))} />
            <Pick label="Test" options={Object.keys(tests[field.type])} value={rule.is} onChange={(is) => edit(i, { ...rule, is })} />
            <div className="max-sm:col-span-2 max-sm:row-start-2">
              {field.type === "choice" ? (
                <Pick label="Value" options={field.options ?? []} value={rule.value} onChange={(value) => edit(i, { ...rule, value })} />
              ) : (
                <Input aria-label="Value" placeholder="Value" inputMode={field.type === "number" ? "decimal" : undefined} value={rule.value} onChange={(e) => edit(i, { ...rule, value: e.target.value })} />
              )}
            </div>
            <Button size="icon-sm" variant="ghost" aria-label={`Remove rule ${i + 1}`} onClick={() => change({ rules: current.rules.filter((_, n) => n !== i) })}>
              <X />
            </Button>
          </div>
        )
      })}
      <Button size="sm" className="w-fit" onClick={() => change({ rules: [...current.rules, fresh(fields[0].name)] })}>
        <Plus /> Add a rule
      </Button>
    </div>
  )
}
