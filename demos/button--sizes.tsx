import { Button } from "@/components/ui/button"

export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
    </div>
  )
}
