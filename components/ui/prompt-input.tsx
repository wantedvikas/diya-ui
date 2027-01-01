"use client"

import * as React from "react"
import { ArrowUp, Paperclip, Square, X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export function PromptInput({
  onSubmit,
  busy = false,
  onStop,
  accept,
  placeholder = "Ask anything",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"form">, "onSubmit"> & {
  onSubmit: (text: string, files: File[]) => void
  busy?: boolean
  onStop?: () => void
  accept?: string
  placeholder?: string
}) {
  const [text, setText] = React.useState("")
  const [files, setFiles] = React.useState<File[]>([])
  const picker = React.useRef<HTMLInputElement>(null)
  const empty = !text.trim() && !files.length

  function send() {
    if (busy || empty) return
    onSubmit(text.trim(), files)
    setText("")
    setFiles([])
  }

  return (
    <form
      data-slot="prompt-input"
      onSubmit={(e) => {
        e.preventDefault()
        send()
      }}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.querySelector("textarea")?.focus()}
      className={cn("grid w-full gap-2 rounded-2xl bg-card p-2.5 raised-4 has-[textarea:focus-visible]:outline-2 has-[textarea:focus-visible]:outline-ring", className)}
      {...props}
    >
      {files.length > 0 && (
        <ul aria-label="Files" className="flex flex-wrap gap-2 px-1 pt-1">
          {files.map((file, i) => (
            <li key={`${file.name}-${i}`} className="flex h-8 max-w-52 animate-spring-in items-center gap-1 rounded-md bg-well pr-1 pl-2.5 text-[13px] carved">
              <span className="truncate">{file.name}</span>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                onClick={() => setFiles(files.filter((_, n) => n !== i))}
                className="grid size-6 shrink-0 cursor-pointer place-items-center rounded text-muted-foreground hover:text-destructive focus-visible:outline-2 focus-visible:outline-ring"
              >
                <X className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <textarea
        rows={1}
        aria-label={placeholder}
        placeholder={placeholder}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onPaste={(e) => {
          if (!e.clipboardData.files.length) return
          e.preventDefault()
          setFiles([...files, ...e.clipboardData.files])
        }}
        onKeyDown={(e) => {
          if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return
          e.preventDefault()
          send()
        }}
        className="field-sizing-content max-h-52 min-h-11 w-full resize-none bg-transparent px-2.5 py-2 text-base outline-none placeholder:text-muted-foreground md:text-sm"
      />
      <div className="flex items-center gap-1.5">
        <Button size="icon-sm" variant="ghost" aria-label="Add files" onClick={() => picker.current?.click()}>
          <Paperclip />
        </Button>
        <input
          ref={picker}
          type="file"
          hidden
          multiple
          accept={accept}
          onChange={(e) => {
            setFiles([...files, ...(e.target.files ?? [])])
            e.target.value = ""
          }}
        />
        {children}
        {busy ? (
          <Button size="icon-sm" variant="primary" aria-label="Stop" onClick={onStop} className="ml-auto rounded-full">
            <Square className="size-3! fill-current" />
          </Button>
        ) : (
          <Button type="submit" size="icon-sm" variant="primary" aria-label="Send" disabled={empty} className="ml-auto rounded-full">
            <ArrowUp />
          </Button>
        )}
      </div>
    </form>
  )
}
