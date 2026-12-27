"use client"

import * as React from "react"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"

export function TagsInput({
  value,
  defaultValue = [],
  onValueChange,
  max = Infinity,
  className,
  placeholder,
  disabled,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "max"> & {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  max?: number
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const input = React.useRef<HTMLInputElement>(null)
  const tags = value ?? inner

  function change(next: string[]) {
    setInner(next)
    onValueChange?.(next)
  }

  function add(text: string) {
    const fresh = text.split(",").map((t) => t.trim()).filter(Boolean)
    const next = [...new Set([...tags, ...fresh])].slice(0, max)
    if (next.length !== tags.length) change(next)
    if (input.current) input.current.value = ""
  }

  return (
    <div
      data-slot="tags-input"
      onClick={() => input.current?.focus()}
      className={cn(
        "flex min-h-10 w-full cursor-text flex-wrap items-center gap-2 rounded-lg bg-well px-2 py-1.5 carved has-[input:disabled]:opacity-50 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-ring",
        className
      )}
    >
      {tags.map((tag) => (
        <span key={tag} className="inline-flex animate-spring-in h-7 items-center gap-1 rounded-md bg-card pr-1 pl-2.5 text-[13px] font-medium raised-1">
          {tag}
          <button
            type="button"
            aria-label={`Remove ${tag}`}
            disabled={disabled}
            onClick={() => change(tags.filter((t) => t !== tag))}
            className="grid size-5 cursor-pointer place-items-center rounded text-muted-foreground hover:text-destructive focus-visible:outline-2 focus-visible:outline-ring"
          >
            <X className="size-3.5" />
          </button>
        </span>
      ))}
      <input
        ref={input}
        disabled={disabled || tags.length >= max}
        placeholder={tags.length ? undefined : placeholder}
        onKeyDown={(e) => {
          // Enter also confirms a word in Hindi, Japanese and other input methods.
          if (e.nativeEvent.isComposing) return
          if (e.key === "Enter" || e.key === ",") {
            e.preventDefault()
            add(e.currentTarget.value)
          }
          if (e.key === "Backspace" && !e.currentTarget.value && tags.length) change(tags.slice(0, -1))
        }}
        onPaste={(e) => {
          const text = e.clipboardData.getData("text")
          if (!text.includes(",")) return
          e.preventDefault()
          add(e.currentTarget.value + text)
        }}
        onBlur={(e) => add(e.currentTarget.value)}
        className="h-7 min-w-24 flex-1 bg-transparent px-1 text-base outline-none placeholder:text-muted-foreground md:text-sm"
        {...props}
      />
    </div>
  )
}
