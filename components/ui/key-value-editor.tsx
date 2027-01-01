"use client"

import * as React from "react"
import { Eye, EyeOff, Plus, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type Pair = { key: string; value: string }

/** Reads lines such as NAME=value or NAME: value. */
function parse(text: string): Pair[] {
  return text.split(/\r?\n/).flatMap((line) => {
    const match = /^\s*(?:export\s+)?([^\s#=:][^=:]*?)\s*[=:]\s*(.*?)\s*$/.exec(line)
    return match ? [{ key: match[1], value: match[2].replace(/^(["'])(.*)\1$/, "$2") }] : []
  })
}

export function KeyValueEditor({
  value,
  defaultValue = [],
  onValueChange,
  secret = false,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  value?: Pair[]
  defaultValue?: Pair[]
  onValueChange?: (value: Pair[]) => void
  secret?: boolean
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const [shown, setShown] = React.useState(!secret)
  const box = React.useRef<HTMLDivElement>(null)
  const pairs = value ?? inner

  function change(next: Pair[]) {
    setInner(next)
    onValueChange?.(next)
  }
  const edit = (i: number, part: Partial<Pair>) => change(pairs.map((p, n) => (n === i ? { ...p, ...part } : p)))
  const twice = (i: number) => Boolean(pairs[i].key) && pairs.some((p, n) => n !== i && p.key === pairs[i].key)

  return (
    <div ref={box} data-slot="key-value-editor" className={cn("grid w-full gap-3", className)} {...props}>
      {pairs.map((pair, i) => (
        <div key={i} role="group" aria-label={pair.key || `Pair ${i + 1}`} className="flex items-center gap-2">
          <Input
            aria-label="Name"
            placeholder="NAME"
            spellCheck={false}
            aria-invalid={twice(i) || undefined}
            value={pair.key}
            onChange={(e) => edit(i, { key: e.target.value })}
            onPaste={(e) => {
              // A whole .env file can be pasted into one box.
              const many = parse(e.clipboardData.getData("text"))
              if (!many.length) return
              e.preventDefault()
              change([...pairs.slice(0, i), ...many, ...pairs.slice(i + 1)])
            }}
            className="flex-1 px-2.5 font-mono sm:flex-2 md:text-[13px]"
          />
          <Input
            aria-label="Value"
            placeholder="value"
            spellCheck={false}
            autoComplete="off"
            type={shown ? "text" : "password"}
            value={pair.value}
            onChange={(e) => edit(i, { value: e.target.value })}
            className="flex-1 px-2.5 font-mono sm:flex-3 md:text-[13px]"
          />
          <Button size="icon-sm" variant="ghost" aria-label={`Remove ${pair.key || "this pair"}`} onClick={() => change(pairs.filter((_, n) => n !== i))}>
            <X />
          </Button>
        </div>
      ))}
      {pairs.some((_, i) => twice(i)) && <p role="alert" className="text-[13px] text-destructive">Two pairs have the same name.</p>}
      <div className="flex gap-3">
        <Button
          size="sm"
          onClick={() => {
            change([...pairs, { key: "", value: "" }])
            requestAnimationFrame(() => [...(box.current?.querySelectorAll<HTMLInputElement>("[aria-label=Name]") ?? [])].at(-1)?.focus())
          }}
        >
          <Plus /> Add
        </Button>
        {secret && (
          <Button size="sm" variant="ghost" onClick={() => setShown(!shown)}>
            {shown ? <EyeOff /> : <Eye />} {shown ? "Hide values" : "Show values"}
          </Button>
        )}
      </div>
    </div>
  )
}
