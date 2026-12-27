"use client"

import * as React from "react"
import { Maximize, Pause, Play, Volume2, VolumeX } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`

export function VideoPlayer({ className, ...props }: React.ComponentProps<"video">) {
  const video = React.useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = React.useState(false)
  const [muted, setMuted] = React.useState(Boolean(props.muted))
  const [time, setTime] = React.useState(0)
  const [length, setLength] = React.useState(0)

  // The length can already be known before React attaches its listeners.
  React.useEffect(() => setLength(video.current?.duration || 0), [])

  function toggle() {
    const v = video.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  return (
    <div data-slot="video-player" className={cn("w-full rounded-2xl bg-card p-2 raised-4", className)}>
      <div className="relative overflow-hidden rounded-xl">
        <video
          ref={video}
          playsInline
          preload="metadata"
          onClick={toggle}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setLength(e.currentTarget.duration)}
          className="block aspect-video w-full cursor-pointer bg-secondary object-cover"
          {...props}
        />
        {!playing && (
          <Button size="icon" variant="primary" aria-label="Play" onClick={toggle} className="absolute inset-0 m-auto size-12 rounded-full">
            <Play className="translate-x-0.5 fill-current" />
          </Button>
        )}
      </div>
      <div className="flex items-center gap-3 px-1.5 pt-3 pb-1.5">
        <Button size="icon-sm" aria-label={playing ? "Pause" : "Play"} onClick={toggle}>
          {playing ? <Pause /> : <Play />}
        </Button>
        <Slider
          aria-label="Seek"
          value={[time]}
          max={length || 1}
          step={0.1}
          onValueChange={([t]) => {
            if (video.current) video.current.currentTime = t
            setTime(t)
          }}
        />
        <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
          {clock(time)} / {clock(length)}
        </span>
        <Button size="icon-sm" aria-label={muted ? "Unmute" : "Mute"} onClick={() => video.current && (video.current.muted = !muted)}>
          {muted ? <VolumeX /> : <Volume2 />}
        </Button>
        <Button size="icon-sm" aria-label="Full screen" onClick={() => video.current?.requestFullscreen?.()}>
          <Maximize />
        </Button>
      </div>
    </div>
  )
}
