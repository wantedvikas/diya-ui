import * as React from "react"
import { File, FileArchive, FileAudio, FileImage, FileSpreadsheet, FileText, FileVideo, RotateCcw, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const kinds: [typeof File, RegExp][] = [
  [FileImage, /\.(png|jpe?g|gif|webp|avif|svg|heic)$/i],
  [FileVideo, /\.(mp4|mov|webm|mkv)$/i],
  [FileAudio, /\.(mp3|wav|m4a|ogg)$/i],
  [FileSpreadsheet, /\.(csv|xlsx?|ods)$/i],
  [FileArchive, /\.(zip|rar|7z|gz)$/i],
  [FileText, /\.(pdf|docx?|txt|md)$/i],
]
const units = ["B", "KB", "MB", "GB"]
function write(bytes: number) {
  const step = bytes ? Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024))) : 0
  return `${Number((bytes / 1024 ** step).toFixed(1))} ${units[step]}`
}

export function Attachment({
  name,
  size,
  progress,
  error,
  onRetry,
  onRemove,
  href,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  name: string
  size?: number
  progress?: number
  error?: string
  onRetry?: () => void
  onRemove?: () => void
  href?: string
}) {
  const Icon = kinds.find(([, test]) => test.test(name))?.[0] ?? File
  const loading = !error && progress !== undefined && progress < 100
  return (
    <div data-slot="attachment" className={cn("flex w-full items-center gap-3.5 rounded-xl bg-card p-3 raised-2", className)} {...props}>
      <span className={cn("grid size-10 shrink-0 place-items-center rounded-lg bg-well text-muted-foreground carved", error && "text-destructive")}>
        <Icon aria-hidden className="size-5" />
      </span>
      <div className="grid min-w-0 flex-1 gap-0.5 text-sm">
        {href ? <a href={href} download className="truncate rounded font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring">{name}</a> : <span className="truncate font-medium">{name}</span>}
        {loading ? (
          <span role="progressbar" aria-label={`Uploading ${name}`} aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} className="mt-1.5 mb-1 block h-2 overflow-hidden rounded-full bg-well carved">
            <span className="block h-full rounded-full bg-lit transition-[width] duration-300" style={{ width: `${progress}%` }} />
          </span>
        ) : (
          <span role={error ? "alert" : undefined} className={cn("truncate text-[13px] text-muted-foreground", error && "text-destructive")}>{error ?? (size !== undefined && write(size))}</span>
        )}
      </div>
      {loading && <span className="text-[13px] text-muted-foreground tabular-nums">{Math.round(progress)}%</span>}
      {error && onRetry && <Button size="icon-sm" variant="ghost" aria-label={`Try ${name} again`} onClick={onRetry}><RotateCcw /></Button>}
      {onRemove && <Button size="icon-sm" variant="ghost" aria-label={`Remove ${name}`} onClick={onRemove}><X /></Button>}
    </div>
  )
}
