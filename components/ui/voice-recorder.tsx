"use client"

import * as React from "react"
import { Mic, Pause, Play, Square, Trash2 } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const BARS = 36
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`

export function VoiceRecorder({
  onRecord,
  maxSeconds = 120,
  className,
  ...props
}: React.ComponentProps<"div"> & { onRecord?: (audio: Blob) => void; maxSeconds?: number }) {
  const [state, setState] = React.useState<"idle" | "asking" | "recording" | "done">("idle")
  const [levels, setLevels] = React.useState<number[]>([])
  const [time, setTime] = React.useState(0)
  const [url, setUrl] = React.useState("")
  const [playing, setPlaying] = React.useState(false)
  const [error, setError] = React.useState("")
  const audio = React.useRef<HTMLAudioElement>(null)
  const stop = React.useRef<() => void>(undefined)
  const gone = React.useRef(false)

  // Lets go of the microphone when the component leaves the page.
  React.useEffect(() => {
    gone.current = false
    return () => {
      gone.current = true
      stop.current?.()
    }
  }, [])
  React.useEffect(() => () => URL.revokeObjectURL(url), [url])

  async function record() {
    setError("")
    setState("asking")
    let stream: MediaStream
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    } catch {
      setState("idle")
      return setError("The browser has no access to a microphone.")
    }
    if (gone.current) return stream.getTracks().forEach((t) => t.stop())
    // After the microphone, or iPhones play everything through the earpiece.
    const context = new AudioContext()
    const meter = context.createAnalyser()
    context.createMediaStreamSource(stream).connect(meter)
    const wave = new Float32Array(meter.fftSize)
    const recorder = new MediaRecorder(stream)
    const parts: Blob[] = []
    const start = performance.now()

    const timer = setInterval(() => {
      meter.getFloatTimeDomainData(wave)
      const loud = Math.sqrt(wave.reduce((sum, n) => sum + n * n, 0) / wave.length)
      setLevels((old) => [...old, Math.min(1, loud * 5)])
      const seconds = (performance.now() - start) / 1000
      setTime(seconds)
      if (seconds >= maxSeconds) stop.current?.()
    }, 100)

    recorder.ondataavailable = (e) => parts.push(e.data)
    recorder.onstop = () => {
      clearInterval(timer)
      stream.getTracks().forEach((t) => t.stop())
      context.close()
      if (gone.current) return
      const blob = new Blob(parts, { type: recorder.mimeType })
      setUrl(URL.createObjectURL(blob))
      setState("done")
      onRecord?.(blob)
    }
    stop.current = () => recorder.state !== "inactive" && recorder.stop()
    setLevels([])
    setTime(0)
    recorder.start()
    setState("recording")
  }

  // While recording the newest levels, afterwards the whole note squeezed into the same bars.
  const bars = Array.from({ length: BARS }, (_, i) =>
    state === "done" ? Math.max(0, ...levels.slice(Math.floor((i / BARS) * levels.length), Math.floor(((i + 1) / BARS) * levels.length) || 1)) : levels[levels.length - BARS + i] ?? 0
  )

  return (
    <div data-slot="voice-recorder" className={cn("grid w-full gap-2.5", className)} {...props}>
      <div className="flex items-center gap-3.5 rounded-2xl bg-card p-3 raised-4">
        {state === "idle" || state === "asking" ? (
          <Button size="icon" variant="primary" aria-label="Record" disabled={state === "asking"} onClick={record} className="rounded-full"><Mic /></Button>
        ) : state === "recording" ? (
          <Button size="icon" aria-label="Stop" onClick={() => stop.current?.()} className="rounded-full text-lit"><Square className="size-3.5! fill-current" /></Button>
        ) : (
          <Button size="icon" variant="primary" aria-label={playing ? "Pause" : "Play"} onClick={() => (playing ? audio.current?.pause() : audio.current?.play().catch(() => {}))} className="rounded-full">
            {playing ? <Pause className="fill-current" /> : <Play className="translate-x-px fill-current" />}
          </Button>
        )}
        <div aria-hidden className="flex h-9 min-w-0 flex-1 items-center gap-[3px]">
          {bars.map((level, i) => (
            <span key={i} className={cn("min-w-px flex-1 rounded-full transition-[height] duration-100", level > 0 ? "bg-lit" : "bg-muted-foreground/35")} style={{ height: `${Math.max(10, level * 100)}%` }} />
          ))}
        </div>
        <span role="timer" className="w-10 text-right text-sm text-muted-foreground tabular-nums">{clock(time)}</span>
        {state === "done" && (
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label="Delete the recording"
            onClick={() => {
              setState("idle")
              setLevels([])
              setTime(0)
              setUrl("")
            }}
          >
            <Trash2 />
          </Button>
        )}
      </div>
      {url && <audio ref={audio} src={url} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />}
      <p role="alert" className="px-1 text-[13px] text-destructive empty:hidden">{error}</p>
    </div>
  )
}
