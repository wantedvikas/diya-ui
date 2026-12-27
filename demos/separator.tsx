import { Separator } from "@/components/ui/separator"

export default function Demo() {
  return (
    <div className="grid w-full max-w-sm gap-7 text-sm">
      <Separator />
      <Separator>or</Separator>
      <div className="flex h-6 items-center justify-center gap-5">
        Docs <Separator orientation="vertical" /> Blog <Separator orientation="vertical" /> Help
      </div>
    </div>
  )
}
