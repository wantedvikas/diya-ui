import { Stepper } from "@/components/ui/stepper"

const steps = [
  { title: "Order placed", description: "Monday, 9:12" },
  { title: "Packed", description: "Monday, 16:40" },
  { title: "On the way", description: "Arrives tomorrow" },
  { title: "Delivered" },
]

export default function Demo() {
  return <Stepper orientation="vertical" steps={steps} current={2} className="w-fit" />
}
