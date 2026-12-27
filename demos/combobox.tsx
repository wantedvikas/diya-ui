import { Combobox } from "@/components/ui/combobox"

const cities = ["Ahmedabad", "Bengaluru", "Chennai", "Delhi", "Hyderabad", "Kolkata", "Mumbai", "Pune"].map((label) => ({ value: label.toLowerCase(), label }))

export default function Demo() {
  return (
    <div className="w-full max-w-60">
      <Combobox options={cities} defaultValue="pune" placeholder="Pick a city" searchPlaceholder="Search cities" aria-label="City" />
    </div>
  )
}
