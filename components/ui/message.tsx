import * as React from "react"

import { cn } from "@/lib/utils"

export function MessageList({ className, ...props }: React.ComponentProps<"div">) {
  return <div role="log" data-slot="message-list" className={cn("grid gap-5", className)} {...props} />
}

export function Message({
  from = "them",
  author,
  time,
  avatar,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  from?: "me" | "them"
  author?: React.ReactNode
  time?: React.ReactNode
  avatar?: React.ReactNode
}) {
  const me = from === "me"
  return (
    <div data-slot="message" className={cn("flex items-end gap-3", me && "flex-row-reverse", className)} {...props}>
      {avatar}
      <div className={cn("grid max-w-[78%] animate-pop-in gap-1.5", me && "justify-items-end")}>
        {(author || time) && (
          <span className="flex gap-2 px-1 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{author}</span>
            {time}
          </span>
        )}
        <div className={cn("w-fit rounded-xl px-3.5 py-2 text-sm", me ? "rounded-br-sm bg-primary text-primary-foreground raised-2 [--hi:rgba(255,255,255,0.2)]" : "rounded-bl-sm bg-card raised-2")}>
          {children}
        </div>
      </div>
    </div>
  )
}

export function MessageTyping({ className, label = "Typing", ...props }: React.ComponentProps<"div"> & { label?: string }) {
  return (
    <div role="status" aria-label={label} className={cn("flex w-fit gap-1.5 rounded-xl rounded-bl-sm px-4 bg-card py-3.5 raised-2", className)} {...props}>
      {[0, 150, 300].map((delay) => (
        <span key={delay} className="size-1.5 animate-bounce rounded-full bg-muted-foreground motion-reduce:animate-none" style={{ animationDelay: `${delay}ms` }} />
      ))}
    </div>
  )
}
