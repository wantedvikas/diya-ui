"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Avatar } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"

export type Person = { id: string; name: string; detail?: string; avatar?: string }

export function MentionInput({
  people,
  value,
  defaultValue = "",
  onValueChange,
  className,
  ...props
}: Omit<React.ComponentProps<"textarea">, "value" | "defaultValue"> & {
  people: Person[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string, ids: string[]) => void
}) {
  const id = React.useId()
  const [inner, setInner] = React.useState(defaultValue)
  const [query, setQuery] = React.useState<{ text: string; from: number }>()
  const [at, setAt] = React.useState(0)
  const current = value ?? inner
  const found = query ? people.filter((p) => p.name.toLowerCase().split(" ").some((w) => w.startsWith(query.text)) || p.name.toLowerCase().startsWith(query.text)).slice(0, 5) : []
  const show = found.length > 0

  function change(next: string) {
    setInner(next)
    onValueChange?.(next, people.filter((p) => next.includes(`@${p.name}`)).map((p) => p.id))
  }

  /** Is the caret right behind an @ and some letters? */
  function look(box: HTMLTextAreaElement) {
    const before = box.value.slice(0, box.selectionStart)
    const match = /(?:^|\s)@([^@\n]{0,24})$/.exec(before)
    setQuery(match ? { text: match[1].toLowerCase(), from: before.length - match[1].length - 1 } : undefined)
    setAt(0)
  }

  const box = React.useRef<HTMLTextAreaElement>(null)
  function pick(person: Person) {
    const area = box.current
    if (!area || !query) return
    const head = `${current.slice(0, query.from)}@${person.name} `
    change(head + current.slice(area.selectionStart).trimStart())
    setQuery(undefined)
    requestAnimationFrame(() => {
      area.focus()
      area.setSelectionRange(head.length, head.length)
    })
  }

  return (
    <div data-slot="mention-input" className={cn("relative w-full", className)}>
      <Textarea
        ref={box}
        role="combobox"
        aria-expanded={show}
        aria-controls={id}
        aria-autocomplete="list"
        aria-activedescendant={show ? `${id}-${at}` : undefined}
        value={current}
        onChange={(e) => {
          change(e.target.value)
          look(e.target)
        }}
        onClick={(e) => look(e.currentTarget)}
        onBlur={() => setQuery(undefined)}
        onKeyDown={(e) => {
          if (!show || e.nativeEvent.isComposing) return
          const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
          if (step) setAt((at + step + found.length) % found.length)
          else if (e.key === "Enter" || e.key === "Tab") pick(found[at])
          else if (e.key === "Escape") setQuery(undefined)
          else return
          e.preventDefault()
        }}
        {...props}
      />
      {show && (
        <ul id={id} role="listbox" aria-label="People" className="absolute inset-x-0 top-full z-20 mt-2 animate-pop-in rounded-lg bg-popover p-1.5 floating">
          {found.map((person, i) => (
            <li
              key={person.id}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === at}
              onPointerDown={(e) => {
                e.preventDefault()
                pick(person)
              }}
              onPointerEnter={() => setAt(i)}
              className={cn("flex cursor-pointer items-center gap-3 rounded-md px-2 py-1.5 text-sm", i === at && "bg-accent")}
            >
              <Avatar size="sm" name={person.name} src={person.avatar} />
              <span className="font-medium">{person.name}</span>
              <span className="ml-auto truncate text-[13px] text-muted-foreground">{person.detail}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
