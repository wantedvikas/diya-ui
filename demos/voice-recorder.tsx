import { VoiceRecorder } from "@/components/ui/voice-recorder"

export default function Demo() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <VoiceRecorder />
      <p className="text-center text-[13px] text-muted-foreground">The recording stays in this tab.</p>
    </div>
  )
}
