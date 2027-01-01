"use client"

import * as React from "react"
import { type VariantProps } from "class-variance-authority"
import { Angry, Check, Frown, Laugh, MessageSquare, Smile } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Textarea } from "@/components/ui/textarea"

const moods = [{ name: "Bad", icon: Angry }, { name: "Not great", icon: Frown }, { name: "Good", icon: Smile }, { name: "Great", icon: Laugh }]

export function FeedbackWidget({
  onSend,
  label = "Feedback",
  question = "How was it?",
  variant,
  size,
  className,
  ...props
}: Omit<React.ComponentProps<typeof PopoverTrigger>, "children"> & VariantProps<typeof buttonVariants> & { onSend: (feedback: { mood: number; text: string }) => void | Promise<void>; label?: string; question?: string }) {
  const [mood, setMood] = React.useState<number>()
  const [text, setText] = React.useState("")
  const [state, setState] = React.useState<"idle" | "busy" | "sent" | "failed">("idle")
  const name = React.useId()

  async function send(e: React.FormEvent) {
    e.preventDefault()
    if (mood === undefined) return
    setState("busy")
    try {
      await onSend({ mood, text: text.trim() })
      setState("sent")
      setMood(undefined)
      setText("")
    } catch {
      setState("failed") // the text stays, so nothing has to be typed twice
    }
  }

  return (
    <Popover onOpenChange={(open) => open && state === "sent" && setState("idle")}>
      <PopoverTrigger data-slot="feedback-widget" className={cn(buttonVariants({ variant, size }), className)} {...props}><MessageSquare /> {label}</PopoverTrigger>
      <PopoverContent className="w-80 max-w-[calc(100vw-2rem)] p-5">
        {state === "sent" ? (
          <p role="status" className="grid animate-fade-in justify-items-center gap-3 py-7 font-medium">
            <span className="grid size-11 place-items-center rounded-full bg-lit text-lit-foreground raised-2 [--hi:rgba(255,255,255,0.35)]"><Check className="size-5" /></span>
            Thank you
          </p>
        ) : (
          <form onSubmit={send} className="grid gap-4">
            <fieldset className="min-w-0">
              <legend className="mb-3 font-semibold">{question}</legend>
              <div className="grid grid-cols-4 gap-2.5">
                {moods.map(({ name: title, icon: Icon }, i) => (
                  <label key={title} className="group/mood grid h-13 cursor-pointer place-items-center rounded-xl bg-card text-muted-foreground transition-[box-shadow,translate] duration-100 raised-2 has-checked:translate-y-px has-checked:bg-well has-checked:text-lit has-checked:carved has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring">
                    <input type="radio" name={name} className="sr-only" checked={mood === i + 1} onChange={() => setMood(i + 1)} />
                    <span className="sr-only">{title}</span>
                    <Icon aria-hidden className="size-6.5" strokeWidth={1.75} />
                  </label>
                ))}
              </div>
            </fieldset>
            {mood !== undefined && (
              <div className="grid animate-fade-in gap-3.5">
                <Textarea aria-label="Tell us more" placeholder="Tell us more, if you like" rows={3} value={text} onChange={(e) => setText(e.target.value)} />
                {state === "failed" && <p role="alert" className="text-[13px] text-destructive">That did not work. Please try again.</p>}
                <Button type="submit" variant="primary" disabled={state === "busy"} className="w-full">{state === "busy" ? "Sending" : "Send"}</Button>
              </div>
            )}
          </form>
        )}
      </PopoverContent>
    </Popover>
  )
}
