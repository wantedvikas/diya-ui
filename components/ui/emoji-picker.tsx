"use client"

import * as React from "react"
import { Search } from "lucide-react"

import { cn } from "@/lib/utils"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"

type Group = { name: string; emojis: [emoji: string, words: string][] }
const set = (name: string, text: string): Group => ({ name, emojis: text.split(", ").map((e) => [e.slice(0, e.indexOf(" ")), e.slice(e.indexOf(" ") + 1)]) })

const common = [
  set("Faces", "😀 grin happy, 😄 smile happy, 😁 beaming, 😂 tears of joy laugh, 🤣 rolling laugh, 😊 blush, 😇 angel, 🙂 slight smile, 😉 wink, 😍 heart eyes love, 😘 kiss, 😋 yum tasty, 😎 cool sunglasses, 🤩 star eyes wow, 🥳 party face, 🤔 thinking, 😐 neutral, 🙄 eye roll, 😴 sleep, 😮 surprised, 😢 cry sad, 😭 sob sad, 😡 angry, 🤯 mind blown, 😱 scream, 🤗 hug, 🤫 quiet, 😅 sweat smile"),
  set("Hands and hearts", "👍 thumbs up yes, 👎 thumbs down no, 👏 clap, 🙏 thank you namaste please, 👋 wave hello, 🤝 handshake deal, ✌️ victory peace, 🤞 fingers crossed luck, 👌 ok, 💪 strong muscle, 👉 point right, ✍️ write, ❤️ red heart love, 🧡 orange heart, 💛 yellow heart, 💚 green heart, 💙 blue heart, 💔 broken heart, 💯 hundred, 🔥 fire"),
  set("Food", "☕ coffee chai tea, 🍵 tea, 🥭 mango, 🍎 apple, 🍌 banana, 🍇 grapes, 🍉 watermelon, 🥥 coconut, 🌶️ chilli, 🍚 rice, 🍛 curry, 🫓 roti bread, 🥗 salad, 🍕 pizza, 🍔 burger, 🍟 fries, 🍦 ice cream, 🍰 cake, 🍫 chocolate, 🥛 milk"),
  set("Things", "🪔 diya lamp, 🎉 party, 🎁 gift, 🎈 balloon, 📦 box parcel, 📱 phone, 💻 laptop, ⌚ watch, 📷 camera, 🎧 headphones, 🎵 music, 📚 books, ✏️ pencil, 📌 pin, 📎 clip, 🔒 lock, 🔑 key, 💡 idea bulb, 💰 money, 🛒 cart shopping"),
  set("Places and weather", "🏠 home, 🏢 office, 🏪 shop store, 🏥 hospital, 🚗 car, 🛺 auto rickshaw, 🚌 bus, 🚆 train, ✈️ plane flight, 🚲 cycle, 🛵 scooter, 🌅 sunrise, 🌙 moon night, ⭐ star, ☀️ sun, ☁️ cloud, 🌧️ rain, ⚡ lightning, 🌊 wave sea, 🌱 plant"),
]
const COLUMNS = 8

export function EmojiPicker({
  onPick,
  groups = common,
  className,
  ...props
}: React.ComponentProps<"div"> & { onPick: (emoji: string) => void; groups?: Group[] }) {
  const [search, setSearch] = React.useState("")
  const list = React.useRef<HTMLDivElement>(null)
  const typed = search.trim().toLowerCase()
  const shown = groups
    .map((g) => ({ ...g, emojis: g.emojis.filter(([, words]) => words.includes(typed)) }))
    .filter((g) => g.emojis.length)
  const first = shown[0]?.emojis[0][0]

  function onKeyDown(e: React.KeyboardEvent) {
    const all = [...list.current!.querySelectorAll("button")]
    const at = all.indexOf(e.target as HTMLButtonElement)
    const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: COLUMNS, ArrowUp: -COLUMNS }[e.key]
    if (at < 0 || !step) return
    e.preventDefault()
    all[Math.min(all.length - 1, Math.max(0, at + step))].focus()
  }

  return (
    <div data-slot="emoji-picker" className={cn("grid w-full max-w-80 gap-2", className)} {...props}>
      <InputGroup>
        <Search />
        <InputGroupInput
          type="search"
          aria-label="Search emoji"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault()
              list.current?.querySelector("button")?.focus()
            }
            if (e.key === "Enter" && first) {
              e.preventDefault()
              onPick(first)
            }
          }}
        />
      </InputGroup>
      <div ref={list} onKeyDown={onKeyDown} className="h-60 overflow-y-auto overscroll-contain p-1 [scrollbar-width:thin]">
        {shown.map((group) => (
          <div key={group.name} role="group" aria-label={group.name} className="pb-2">
            <p className="px-1.5 py-1.5 text-xs text-muted-foreground">{group.name}</p>
            <div className="grid" style={{ gridTemplateColumns: `repeat(${COLUMNS}, minmax(0, 1fr))` }}>
              {group.emojis.map(([emoji, words]) => (
                <button
                  key={emoji}
                  type="button"
                  aria-label={words}
                  tabIndex={emoji === first ? 0 : -1}
                  onClick={() => onPick(emoji)}
                  className="grid aspect-square cursor-pointer place-items-center rounded-md text-xl hover:bg-accent focus-visible:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        ))}
        {!shown.length && <p className="py-10 text-center text-sm text-muted-foreground">Nothing found</p>}
      </div>
    </div>
  )
}
