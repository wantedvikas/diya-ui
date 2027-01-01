"use client"

import * as React from "react"
import { RefreshCw } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/ui/copy-button"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"

// Without signs that look alike, such as l, I and 1.
const sets = { Capitals: "ABCDEFGHJKLMNPQRSTUVWXYZ", Digits: "23456789", Symbols: "!@#$%&*?-_+=" }
const small = "abcdefghijkmnpqrstuvwxyz"
type Kind = keyof typeof sets

/** An even pick from the secure random numbers of the browser. */
function random(below: number) {
  const limit = Math.floor(2 ** 32 / below) * below
  const box = new Uint32Array(1)
  do crypto.getRandomValues(box)
  while (box[0] >= limit)
  return box[0] % below
}

function make(length: number, kinds: Kind[]) {
  const groups = [small, ...kinds.map((k) => sets[k])]
  const all = groups.join("")
  // One sign of each kind, the rest from all of them, then shuffled.
  const signs = Array.from({ length }, (_, i) => (i < groups.length ? groups[i][random(groups[i].length)] : all[random(all.length)]))
  for (let i = signs.length - 1; i > 0; i--) {
    const j = random(i + 1)
    ;[signs[i], signs[j]] = [signs[j], signs[i]]
  }
  return signs.join("")
}

export function PasswordGenerator({
  defaultLength = 16,
  onValueChange,
  className,
  ...props
}: React.ComponentProps<"div"> & { defaultLength?: number; onValueChange?: (password: string) => void }) {
  const [length, setLength] = React.useState(defaultLength)
  const [kinds, setKinds] = React.useState<Kind[]>(["Capitals", "Digits", "Symbols"])
  const [password, setPassword] = React.useState("")
  const tell = React.useRef(onValueChange)
  React.useEffect(() => {
    tell.current = onValueChange
  })

  const renew = React.useCallback(() => {
    const next = make(length, kinds)
    setPassword(next)
    tell.current?.(next)
  }, [length, kinds])
  // In an effect, because a password made on the server would be in the page for everyone.
  React.useEffect(renew, [renew])

  return (
    <div data-slot="password-generator" className={cn("grid w-full gap-5", className)} {...props}>
      <div className="flex items-center gap-2 rounded-xl bg-well p-2 pl-4 carved">
        <output aria-label="Password" className="min-h-6 min-w-0 flex-1 font-mono text-[15px] leading-6 break-all">
          {[...password].map((sign, i) => <span key={i} className={cn(/\d/.test(sign) ? "text-chart-2" : !/[a-z]/i.test(sign) && "text-lit")}>{sign}</span>)}
        </output>
        <Button size="icon-sm" aria-label="Make another" onClick={renew}><RefreshCw /></Button>
        <CopyButton size="icon-sm" value={password} />
      </div>
      <div className="flex items-center gap-4 text-sm">
        <span className="w-22 shrink-0">Length <b className="tabular-nums">{length}</b></span>
        <Slider aria-label="Length" min={8} max={40} value={[length]} onValueChange={([n]) => setLength(n)} />
      </div>
      <div className="flex flex-wrap justify-between gap-x-5 gap-y-3">
        {(Object.keys(sets) as Kind[]).map((kind) => (
          <label key={kind} className="flex cursor-pointer items-center gap-2.5 text-sm">
            <Switch size="sm" checked={kinds.includes(kind)} onCheckedChange={(on) => setKinds(on ? [...kinds, kind] : kinds.filter((k) => k !== kind))} />
            {kind}
          </label>
        ))}
      </div>
    </div>
  )
}
