"use client"

import { useState } from "react"

import { ReactionBar, type Reaction } from "@/components/ui/reaction-bar"

export default function Demo() {
  const [reactions, setReactions] = useState<Reaction[]>([
    { emoji: "🎉", label: "Party", count: 8, mine: true },
    { emoji: "👍", label: "Thumbs up", count: 3 },
  ])

  function toggle(emoji: string) {
    const old = reactions.find((r) => r.emoji === emoji)
    if (!old) return setReactions([...reactions, { emoji, label: emoji, count: 1, mine: true }])
    const next = { ...old, mine: !old.mine, count: old.count + (old.mine ? -1 : 1) }
    setReactions(reactions.map((r) => (r === old ? next : r)).filter((r) => r.count > 0))
  }

  return (
    <div className="grid w-full max-w-sm gap-4 rounded-2xl bg-card p-5 text-sm raised-4">
      <p>The new shop in Pune opens on Monday. Thank you, everyone!</p>
      <ReactionBar reactions={reactions} onToggle={toggle} />
    </div>
  )
}
