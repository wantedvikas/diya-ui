import { Kbd } from "@/components/ui/kbd"

export default function Demo() {
  return (
    <div className="flex items-center gap-2 text-sm">
      Press <Kbd>Ctrl</Kbd> <Kbd>K</Kbd> to search, <Kbd>Esc</Kbd> to close
    </div>
  )
}
