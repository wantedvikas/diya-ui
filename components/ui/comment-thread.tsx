"use client"

import * as React from "react"
import { CornerDownRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

export type Comment = { id: string; author: string; time: string; text: string; avatar?: string; replies?: Comment[] }

const link = "cursor-pointer rounded text-[13px] font-medium text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

function Item({ comment, onReply }: { comment: Comment; onReply?: (id: string, text: string) => void }) {
  const [open, setOpen] = React.useState(true)
  const [draft, setDraft] = React.useState<string>()
  const replies = comment.replies ?? []
  return (
    <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3.5">
      <div className="flex flex-col items-center gap-2">
        <Avatar size="sm" name={comment.author} src={comment.avatar} />
        {open && replies.length > 0 && <span aria-hidden className="w-px flex-1 bg-border" />}
      </div>
      <div className="grid gap-1.5 text-sm">
        <p className="flex min-h-8 flex-wrap items-center gap-x-2.5">
          <span className="font-semibold">{comment.author}</span>
          <span className="text-[13px] text-muted-foreground">{comment.time}</span>
        </p>
        <p className="-mt-1 whitespace-pre-line">{comment.text}</p>
        <div className="flex gap-4 pt-0.5">
          {onReply && <button type="button" className={link} onClick={() => setDraft("")}>Reply</button>}
          {replies.length > 0 && (
            <button type="button" aria-expanded={open} className={link} onClick={() => setOpen(!open)}>
              {open ? "Hide" : "Show"} {replies.length} {replies.length === 1 ? "reply" : "replies"}
            </button>
          )}
        </div>
        {draft !== undefined && (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (!draft.trim()) return
              onReply?.(comment.id, draft.trim())
              setDraft(undefined)
              setOpen(true)
            }}
            className="grid animate-pop-in gap-2.5 pt-2"
          >
            <Textarea autoFocus aria-label={`Reply to ${comment.author}`} placeholder={`Reply to ${comment.author}`} value={draft} onChange={(e) => setDraft(e.target.value)} className="min-h-18" />
            <div className="flex justify-end gap-2.5">
              <Button size="sm" variant="ghost" onClick={() => setDraft(undefined)}>Cancel</Button>
              <Button size="sm" variant="primary" type="submit" disabled={!draft.trim()}><CornerDownRight /> Reply</Button>
            </div>
          </form>
        )}
        {open && replies.length > 0 && (
          <ul className="grid animate-fade-in gap-5 pt-4">
            {replies.map((reply) => <Item key={reply.id} comment={reply} onReply={onReply} />)}
          </ul>
        )}
      </div>
    </li>
  )
}

export function CommentThread({ comments, onReply, className, ...props }: React.ComponentProps<"ul"> & { comments: Comment[]; onReply?: (id: string, text: string) => void }) {
  return (
    <ul data-slot="comment-thread" className={cn("grid w-full gap-6", className)} {...props}>
      {comments.map((comment) => <Item key={comment.id} comment={comment} onReply={onReply} />)}
    </ul>
  )
}
