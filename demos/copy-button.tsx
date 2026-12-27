import { CopyButton } from "@/components/ui/copy-button"

export default function Demo() {
  return (
    <div className="flex items-center gap-5">
      <CopyButton value="Hello from Diya UI" />
      <CopyButton value="DIYA-2026">Copy code</CopyButton>
      <CopyButton value="https://example.com" variant="primary">
        Copy link
      </CopyButton>
    </div>
  )
}
