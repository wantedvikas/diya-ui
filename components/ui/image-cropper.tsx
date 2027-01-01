"use client"

import * as React from "react"
import { ZoomIn, ZoomOut } from "lucide-react"

import { cn } from "@/lib/utils"
import { Slider } from "@/components/ui/slider"

/** In pixels of the original picture. */
export type Area = { x: number; y: number; width: number; height: number }
const clamp = (n: number, low: number, high: number) => Math.min(high, Math.max(low, n))

/** Cuts the area out. The picture has to come from your own site or allow CORS. */
export async function cropImage(src: string, area: Area, width = 512, type = "image/jpeg") {
  const image = new Image()
  image.crossOrigin = "anonymous"
  image.src = src
  await image.decode()
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = Math.round((width * area.height) / area.width)
  canvas.getContext("2d")!.drawImage(image, area.x, area.y, area.width, area.height, 0, 0, canvas.width, canvas.height)
  return new Promise<Blob>((ok, no) => canvas.toBlob((blob) => (blob ? ok(blob) : no(new Error("Could not make the picture"))), type, 0.9))
}

export function ImageCropper({
  src,
  alt,
  aspect = 1,
  round = false,
  maxZoom = 4,
  onCropChange,
  className,
  ...props
}: React.ComponentProps<"div"> & { src: string; alt: string; aspect?: number; round?: boolean; maxZoom?: number; onCropChange?: (area: Area) => void }) {
  const [size, setSize] = React.useState<{ w: number; h: number }>()
  const [{ x, y, zoom }, set] = React.useState({ x: 0.5, y: 0.5, zoom: 1 }) // middle of the frame, as a part of the picture
  const frame = React.useRef<HTMLDivElement>(null)
  const img = React.useRef<HTMLImageElement>(null)

  // Part of the picture that is inside the frame, from 0 to 1 each way.
  const shape = size ? size.w / size.h : aspect
  const width = Math.min(1, aspect / shape) / zoom
  const height = Math.min(1, shape / aspect) / zoom

  function move(next: { x?: number; y?: number; zoom?: number }) {
    const z = clamp(next.zoom ?? zoom, 1, maxZoom)
    const w = (width * zoom) / z
    const h = (height * zoom) / z
    const at = { zoom: z, x: clamp(next.x ?? x, w / 2, 1 - w / 2), y: clamp(next.y ?? y, h / 2, 1 - h / 2) }
    set(at)
    if (size) onCropChange?.({ x: (at.x - w / 2) * size.w, y: (at.y - h / 2) * size.h, width: w * size.w, height: h * size.h })
  }

  function read() {
    if (img.current?.naturalWidth) setSize({ w: img.current.naturalWidth, h: img.current.naturalHeight })
  }
  // The picture can be there before React listens for it.
  React.useEffect(read, [src])
  // Tell the parent about the first area too.
  React.useEffect(() => {
    if (size) move({})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size])

  // React listens to the wheel passively, which cannot stop the page from scrolling.
  const latest = React.useRef(move)
  const now = React.useRef(zoom)
  React.useEffect(() => {
    latest.current = move
    now.current = zoom
  })
  React.useEffect(() => {
    const el = frame.current
    const wheel = (e: WheelEvent) => {
      if (!e.ctrlKey && document.activeElement !== el) return
      e.preventDefault()
      latest.current({ zoom: now.current * Math.exp(-e.deltaY / 300) })
    }
    el?.addEventListener("wheel", wheel, { passive: false })
    return () => el?.removeEventListener("wheel", wheel)
  }, [])

  return (
    <div data-slot="image-cropper" className={cn("grid w-full max-w-sm gap-5", className)} {...props}>
      <div
        ref={frame}
        tabIndex={0}
        role="group"
        aria-label={`${alt}. Move it with the arrow keys, zoom with plus and minus.`}
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
          const box = e.currentTarget.getBoundingClientRect()
          move({ x: x - (e.movementX / box.width) * width, y: y - (e.movementY / box.height) * height })
        }}
        onKeyDown={(e) => {
          const next = {
            ArrowLeft: { x: x - width * 0.05 }, ArrowRight: { x: x + width * 0.05 },
            ArrowUp: { y: y - height * 0.05 }, ArrowDown: { y: y + height * 0.05 },
            "+": { zoom: zoom + 0.1 }, "=": { zoom: zoom + 0.1 }, "-": { zoom: zoom - 0.1 },
          }[e.key]
          if (!next) return
          e.preventDefault()
          move(next)
        }}
        style={{ aspectRatio: aspect }}
        className={cn("relative w-full cursor-grab touch-none overflow-hidden bg-well focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring active:cursor-grabbing", round ? "rounded-full" : "rounded-2xl")}
      >
        <img
          ref={img}
          src={src}
          alt=""
          draggable={false}
          onLoad={read}
          className="absolute max-w-none select-none"
          style={{ width: `${100 / width}%`, height: `${100 / height}%`, left: `${(0.5 - x / width) * 100}%`, top: `${(0.5 - y / height) * 100}%` }}
        />
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] carved" />
        <span aria-hidden className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-0 transition-opacity *:border-[0.5px] *:border-white/60 [div:active>&]:opacity-100">
          {Array.from({ length: 9 }, (_, i) => <span key={i} />)}
        </span>
      </div>
      <div className="flex items-center gap-3.5 text-muted-foreground">
        <ZoomOut aria-hidden className="size-4 shrink-0" />
        <Slider aria-label="Zoom" min={1} max={maxZoom} step={0.01} value={[zoom]} onValueChange={([zoom]) => move({ zoom })} />
        <ZoomIn aria-hidden className="size-4 shrink-0" />
      </div>
    </div>
  )
}
