"use client"

import * as React from "react"
import { SmilePlus } from "lucide-react"

import { cn } from "@/lib/utils"
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export type Reaction = { emoji: string; label: string; count: number; mine?: boolean }

const common = [
  { emoji: "👍", label: "Thumbs up" },
  { emoji: "❤️", label: "Heart" },
  { emoji: "😂", label: "Laughing" },
  { emoji: "🎉", label: "Party" },
  { emoji: "😮", label: "Surprised" },
  { emoji: "🙏", label: "Thank you" },
]
const key =
  "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-card px-3 text-[13px] font-medium tabular-nums transition-[box-shadow,translate] duration-100 raised-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:pressed-1"

export function ReactionBar({
  reactions,
  onToggle,
  choices = common,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "onToggle"> & {
  reactions: Reaction[]
  onToggle?: (emoji: string) => void
  choices?: { emoji: string; label: string }[]
}) {
  return (
    <div role="group" aria-label="Reactions" data-slot="reaction-bar" className={cn("flex flex-wrap items-center gap-2", className)} {...props}>
      {reactions.map(({ emoji, label, count, mine = false }) => (
        <button
          key={emoji}
          type="button"
          aria-pressed={mine}
          aria-label={`${label}, ${count}`}
          onClick={() => onToggle?.(emoji)}
          className={cn(key, "animate-spring-in aria-pressed:bg-well aria-pressed:text-lit aria-pressed:pressed-1")}
        >
          <span aria-hidden className="text-base leading-none">{emoji}</span>
          {count}
        </button>
      ))}
      <Popover>
        <PopoverTrigger aria-label="Add a reaction" className={cn(key, "px-2 text-muted-foreground")}>
          <SmilePlus className="size-4" />
        </PopoverTrigger>
        <PopoverContent align="start" className="flex w-auto gap-1 rounded-full p-1.5">
          {choices.map(({ emoji, label }) => (
            <PopoverClose
              key={emoji}
              aria-label={label}
              onClick={() => onToggle?.(emoji)}
              className="grid size-9 cursor-pointer place-items-center rounded-full text-xl transition-[scale] duration-150 hover:scale-120 focus-visible:outline-2 focus-visible:outline-ring"
            >
              {emoji}
            </PopoverClose>
          ))}
        </PopoverContent>
      </Popover>
    </div>
  )
}
