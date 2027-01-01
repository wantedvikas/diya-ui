"use client"

import { useState } from "react"

import { CommentThread, type Comment } from "@/components/ui/comment-thread"

const start: Comment[] = [
  {
    id: "1", author: "Asha Rao", time: "2 h ago", text: "The new boxes are 2 cm too short for the tall lamp.",
    replies: [
      { id: "2", author: "Kabir Shah", time: "1 h ago", text: "I asked the supplier. They can send the larger size on Friday." },
      { id: "3", author: "Meera Iyer", time: "20 min ago", text: "Good. I will hold the three open orders until then." },
    ],
  },
]
const add = (list: Comment[], id: string, reply: Comment): Comment[] =>
  list.map((c) => (c.id === id ? { ...c, replies: [...(c.replies ?? []), reply] } : { ...c, replies: c.replies && add(c.replies, id, reply) }))

export default function Demo() {
  const [comments, setComments] = useState(start)
  return (
    <div className="w-full max-w-md rounded-2xl bg-card p-6 raised-4">
      <CommentThread comments={comments} onReply={(id, text) => setComments(add(comments, id, { id: crypto.randomUUID(), author: "You", time: "now", text }))} />
    </div>
  )
}
