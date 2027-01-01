"use client"

import { useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import { cropImage, ImageCropper, type Area } from "@/components/ui/image-cropper"

const src = "/images/hills.svg"

export default function Demo() {
  const area = useRef<Area>(undefined)
  const [result, setResult] = useState("")
  return (
    <div className="flex w-full max-w-md flex-wrap items-center justify-center gap-8">
      <ImageCropper src={src} alt="Hills at sunrise" round onCropChange={(a) => (area.current = a)} className="w-56" />
      <div className="grid justify-items-center gap-4">
        <span className="size-20 overflow-hidden rounded-full bg-well carved">{result && <img src={result} alt="Result" />}</span>
        <Button
          size="sm"
          onClick={async () => {
            if (!area.current) return
            const file = await cropImage(src, area.current, 160)
            URL.revokeObjectURL(result)
            setResult(URL.createObjectURL(file))
          }}
        >
          Use this part
        </Button>
      </div>
    </div>
  )
}
