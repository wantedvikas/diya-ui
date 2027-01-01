"use client"

import { FeedbackWidget } from "@/components/ui/feedback-widget"

export default function Demo() {
  // Send it to your own server here.
  return <FeedbackWidget question="How was your visit?" onSend={() => new Promise((done) => setTimeout(done, 700))} />
}
