"use client"

import * as React from "react"
import { File as FileIcon, Upload, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const units = ["B", "KB", "MB", "GB"]
function size(bytes: number) {
  const step = bytes ? Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024))) : 0
  return `${Number((bytes / 1024 ** step).toFixed(1))} ${units[step]}`
}

/** Same rules as the accept attribute, which the browser does not apply to dropped files. */
function matches(file: File, accept?: string) {
  if (!accept) return true
  return accept.split(",").some((rule) => {
    const r = rule.trim().toLowerCase()
    if (r.startsWith(".")) return file.name.toLowerCase().endsWith(r)
    if (r.endsWith("/*")) return file.type.startsWith(r.slice(0, -1))
    return file.type === r
  })
}

export function FileUpload({
  accept,
  maxSize = Infinity,
  multiple = true,
  disabled,
  onFilesChange,
  hint,
  className,
}: {
  accept?: string
  maxSize?: number
  multiple?: boolean
  disabled?: boolean
  onFilesChange?: (files: File[]) => void
  hint?: React.ReactNode
  className?: string
}) {
  const input = React.useRef<HTMLInputElement>(null)
  const [files, setFiles] = React.useState<File[]>([])
  const [over, setOver] = React.useState(false)
  const [errors, setErrors] = React.useState<string[]>([])

  function change(next: File[]) {
    setFiles(next)
    onFilesChange?.(next)
  }

  function add(list: FileList) {
    const problems: string[] = []
    const good = [...list].filter((file) => {
      if (!matches(file, accept)) problems.push(`${file.name}: this type is not allowed`)
      else if (file.size > maxSize) problems.push(`${file.name}: larger than ${size(maxSize)}`)
      else return true
    })
    setErrors(problems)
    if (good.length) change(multiple ? [...files, ...good] : good.slice(0, 1))
  }

  return (
    <div data-slot="file-upload" className={cn("grid w-full gap-4", className)}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => input.current?.click()}
        onDragOver={(e) => {
          e.preventDefault()
          setOver(true)
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setOver(false)
          if (!disabled) add(e.dataTransfer.files)
        }}
        className={cn(
          "grid cursor-pointer justify-items-center gap-3 rounded-xl px-6 py-8 bg-well text-sm carved focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
          over && "outline-2 outline-lit"
        )}
      >
        <Upload className="size-5 text-muted-foreground" />
        <span>
          <span className="font-semibold text-primary">Browse</span> or drop {multiple ? "files" : "a file"} here
        </span>
        {hint && <span className="text-[13px] text-muted-foreground">{hint}</span>}
      </button>
      <input
        ref={input}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        onChange={(e) => {
          if (e.target.files) add(e.target.files)
          e.target.value = "" // so the same file can be picked again
        }}
      />
      <div role="alert" className="grid gap-1 text-[13px] text-destructive empty:hidden">
        {errors.map((error) => (
          <p key={error}>{error}</p>
        ))}
      </div>
      {files.length > 0 && (
        <ul className="grid gap-3">
          {files.map((file, i) => (
            <li key={`${file.name}-${i}`} className="flex animate-pop-in items-center gap-3 rounded-lg bg-card px-3.5 py-2.5 raised-1">
              <FileIcon className="size-5 shrink-0 text-muted-foreground" />
              <span className="grid min-w-0 flex-1 text-sm">
                <span className="truncate font-medium">{file.name}</span>
                <span className="text-xs text-muted-foreground">{size(file.size)}</span>
              </span>
              <Button size="icon-sm" variant="ghost" aria-label={`Remove ${file.name}`} onClick={() => change(files.filter((_, n) => n !== i))}>
                <X />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
