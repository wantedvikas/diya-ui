"use client"

import { useState } from "react"

import { EmojiPicker } from "@/components/ui/emoji-picker"

export default function Demo() {
  const [text, setText] = useState("Shop opens today ")
  return (
    <div className="grid w-full max-w-80 gap-4">
      <p aria-live="polite" className="min-h-10 rounded-lg bg-card px-4 py-2.5 text-sm break-words raised-1">{text}</p>
      <div className="rounded-2xl bg-popover p-3 floating">
        <EmojiPicker onPick={(emoji) => setText(text + emoji)} />
      </div>
    </div>
  )
}
