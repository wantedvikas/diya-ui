import { Slider } from "@/components/ui/slider"

export default function Demo() {
  return (
    <div className="grid w-full max-w-sm gap-8">
      <Slider defaultValue={[40]} aria-label="Volume" />
      <Slider defaultValue={[20, 70]} aria-label="Price range" />
      <Slider defaultValue={[60]} disabled aria-label="Disabled example" />
    </div>
  )
}
