"use client"

import * as React from "react"
import { Check, ImagePlus } from "lucide-react"

import { cn } from "@/lib/utils"

export type PickerImage = { src: string; alt: string }

export function ImagePicker({
  images,
  value,
  defaultValue = "",
  onValueChange,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  images: PickerImage[]
  value?: string
  defaultValue?: string
  onValueChange?: (src: string, file?: File) => void
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const [own, setOwn] = React.useState<PickerImage>()
  const name = React.useId()
  const current = value ?? inner

  React.useEffect(() => () => { if (own) URL.revokeObjectURL(own.src) }, [own])

  function pick(src: string, file?: File) {
    setInner(src)
    onValueChange?.(src, file)
  }

  return (
    <div role="radiogroup" data-slot="image-picker" className={cn("grid grid-cols-3 gap-4 sm:grid-cols-4", className)} {...props}>
      {[...images, ...(own ? [own] : [])].map(({ src, alt }) => (
        <label
          key={src}
          className={cn(
            "relative aspect-square cursor-pointer rounded-lg p-1.5 transition-[box-shadow,translate] duration-100 has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-ring",
            src === current ? "pressed-2 bg-lit" : "bg-card raised-2"
          )}
        >
          <input type="radio" name={name} checked={src === current} onChange={() => pick(src)} className="sr-only" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className="size-full rounded-[calc(var(--radius)-5px)] object-cover" />
          {src === current && (
            <span className="absolute right-2.5 bottom-2.5 grid size-6 animate-spring-in place-items-center rounded-full bg-lit text-lit-foreground">
              <Check className="size-3.5" strokeWidth={3} />
            </span>
          )}
        </label>
      ))}
      <label className="grid aspect-square cursor-pointer place-items-center rounded-lg bg-well text-muted-foreground carved hover:text-foreground has-focus-visible:outline-2 has-focus-visible:outline-ring">
        <input
          type="file"
          accept="image/*"
          aria-label="Add your own image"
          className="sr-only"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (!file) return
            const src = URL.createObjectURL(file)
            setOwn({ src, alt: file.name })
            pick(src, file)
          }}
        />
        <ImagePlus className="size-6" />
      </label>
    </div>
  )
}
