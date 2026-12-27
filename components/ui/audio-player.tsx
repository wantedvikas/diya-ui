"use client"

import * as React from "react"
import { Pause, Play, Volume2, VolumeX } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`

/** peaks: loudness from 0 to 1 along the track. Without it the wave is a plain bar. */
export function AudioPlayer({
  title,
  artist,
  cover,
  peaks,
  className,
  ...props
}: Omit<React.ComponentProps<"audio">, "title"> & { title: string; artist?: string; cover?: string; peaks?: number[] }) {
  const audio = React.useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = React.useState(false)
  const [muted, setMuted] = React.useState(Boolean(props.muted))
  const [time, setTime] = React.useState(0)
  const [length, setLength] = React.useState(0)

  // The length can already be known before React attaches its listeners.
  React.useEffect(() => setLength(audio.current?.duration || 0), [])

  // timeupdate only comes about four times a second, too slow for a smooth wave.
  React.useEffect(() => {
    if (!playing) return
    let frame = requestAnimationFrame(function tick() {
      setTime(audio.current?.currentTime ?? 0)
      frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [playing])

  function toggle() {
    const a = audio.current
    if (!a) return
    if (a.paused) a.play().catch(() => {})
    else a.pause()
  }

  const part = length ? time / length : 0
  const wave = (
    <span className="absolute inset-0 flex items-center gap-px sm:gap-[3px]">
      {peaks?.map((peak, i) => <span key={i} className="min-w-px flex-1 rounded-full bg-current" style={{ height: `${Math.max(8, peak * 100)}%` }} />) ?? <span className="h-1.5 flex-1 rounded-full bg-current" />}
    </span>
  )
  return (
    <div data-slot="audio-player" className={cn("flex w-full max-w-md items-center gap-4 rounded-2xl bg-card p-3.5 raised-4", className)}>
      <audio
        ref={audio}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        onLoadedMetadata={(e) => setLength(e.currentTarget.duration)}
        {...props}
      />
      {cover && <img src={cover} alt="" className="size-18 shrink-0 rounded-xl object-cover" />}
      <div className="grid min-w-0 flex-1 gap-2">
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1 text-sm leading-snug">
            <p className="truncate font-medium">{title}</p>
            {artist && <p className="truncate text-[13px] text-muted-foreground">{artist}</p>}
          </div>
          <Button size="icon-sm" variant="ghost" aria-label={muted ? "Unmute" : "Mute"} onClick={() => audio.current && (audio.current.muted = !muted)}>
            {muted ? <VolumeX /> : <Volume2 />}
          </Button>
          <Button size="icon" variant="primary" aria-label={playing ? "Pause" : "Play"} onClick={toggle} className="rounded-full">
            {playing ? <Pause className="fill-current" /> : <Play className="translate-x-px fill-current" />}
          </Button>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative h-7 min-w-0 flex-1 rounded-sm has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-4 has-[input:focus-visible]:outline-ring">
            <span aria-hidden className="text-muted-foreground/40">{wave}</span>
            <span aria-hidden className="absolute inset-0 text-lit" style={{ clipPath: `inset(0 ${100 - part * 100}% 0 0)` }}>{wave}</span>
            <input
              type="range"
              aria-label="Seek"
              aria-valuetext={`${clock(time)} of ${clock(length)}`}
              min={0}
              max={length || 1}
              step={0.1}
              value={time}
              onChange={(e) => {
                if (audio.current) audio.current.currentTime = e.target.valueAsNumber
                setTime(e.target.valueAsNumber)
              }}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
          </div>
          <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{clock(time)} / {clock(length)}</span>
        </div>
      </div>
    </div>
  )
}
