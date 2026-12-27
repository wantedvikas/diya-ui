"use client"

import * as React from "react"
import { Bold, Italic, Link, List, ListOrdered, Quote, Redo2, Strikethrough, Underline, Undo2 } from "lucide-react"

import { cn } from "@/lib/utils"

const tools = [
  [
    { cmd: "bold", label: "Bold", icon: Bold },
    { cmd: "italic", label: "Italic", icon: Italic },
    { cmd: "underline", label: "Underline", icon: Underline },
    { cmd: "strikeThrough", label: "Strikethrough", icon: Strikethrough },
  ],
  [
    { cmd: "insertUnorderedList", label: "Bullet list", icon: List },
    { cmd: "insertOrderedList", label: "Numbered list", icon: ListOrdered },
    { cmd: "formatBlock", label: "Quote", icon: Quote },
    { cmd: "createLink", label: "Link", icon: Link },
  ],
  [
    { cmd: "undo", label: "Undo", icon: Undo2 },
    { cmd: "redo", label: "Redo", icon: Redo2 },
  ],
]
const states = ["bold", "italic", "underline", "strikeThrough", "insertUnorderedList", "insertOrderedList"]

// shortcut: document.execCommand is old but works in every browser; move to Tiptap or Lexical
// when you need tables, mentions or people editing together.
export function TextEditor({
  defaultValue = "",
  onValueChange,
  className,
  "aria-label": label = "Text",
}: {
  defaultValue?: string
  onValueChange?: (html: string) => void
  className?: string
  "aria-label"?: string
}) {
  const area = React.useRef<HTMLDivElement>(null)
  const [on, setOn] = React.useState<string[]>([])
  // React must not write the HTML again after the first render, or the caret would jump.
  const [html] = React.useState({ __html: defaultValue })

  React.useEffect(() => {
    const read = () => {
      if (!area.current?.contains(document.getSelection()?.anchorNode ?? null)) return
      setOn([...states.filter((s) => document.queryCommandState(s)), document.queryCommandValue("formatBlock")])
    }
    document.addEventListener("selectionchange", read)
    return () => document.removeEventListener("selectionchange", read)
  }, [])

  function run(cmd: string) {
    area.current?.focus()
    let value: string | undefined
    if (cmd === "formatBlock") value = on.includes("blockquote") ? "p" : "blockquote"
    if (cmd === "createLink") {
      value = window.prompt("Link address", "https://") ?? undefined
      if (!value || !/^(https?:|mailto:)/i.test(value)) return
    }
    document.execCommand(cmd, false, value)
  }

  return (
    <div data-slot="text-editor" className={cn("w-full rounded-2xl bg-card raised-4", className)}>
      <div role="toolbar" aria-label="Formatting" className="flex flex-wrap gap-1 p-2">
        {tools.map((group, i) => (
          <div key={i} className="flex gap-1 not-first:border-l not-first:pl-1">
            {group.map(({ cmd, label, icon: Icon }) => {
              const pressed = on.includes(cmd) || (cmd === "formatBlock" && on.includes("blockquote"))
              return (
                <button
                  key={cmd}
                  type="button"
                  aria-label={label}
                  title={label}
                  aria-pressed={pressed}
                  onMouseDown={(e) => e.preventDefault()} // keep the text selected
                  onClick={() => run(cmd)}
                  className="grid size-8 cursor-pointer place-items-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-pressed:bg-well aria-pressed:text-foreground aria-pressed:carved"
                >
                  <Icon className="size-4" />
                </button>
              )
            })}
          </div>
        ))}
      </div>
      <div
        ref={area}
        role="textbox"
        aria-multiline
        aria-label={label}
        contentEditable
        suppressContentEditableWarning
        dangerouslySetInnerHTML={html}
        onInput={(e) => onValueChange?.(e.currentTarget.innerHTML)}
        onPaste={(e) => {
          e.preventDefault()
          document.execCommand("insertText", false, e.clipboardData.getData("text/plain"))
        }}
        className="m-2 mt-0 min-h-36 rounded-xl bg-well carved px-4 py-3 text-sm leading-relaxed focus-visible:outline-2 focus-visible:outline-ring [&_a]:text-primary [&_a]:underline [&_blockquote]:my-2 [&_blockquote]:rounded-md [&_blockquote]:bg-secondary [&_blockquote]:px-3 [&_blockquote]:py-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5"
      />
    </div>
  )
}
