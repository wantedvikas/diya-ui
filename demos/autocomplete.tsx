import { Autocomplete } from "@/components/ui/autocomplete"
import { Field } from "@/components/ui/field"

const cities = ["Mumbai", "Navi Mumbai", "Pune", "Nagpur", "Nashik", "Delhi", "New Delhi", "Bengaluru", "Hyderabad", "Chennai", "Kolkata", "Jaipur", "Lucknow"]

export default function Demo() {
  return (
    <div className="w-full max-w-xs">
      <Field label="City" hint="Try mum or del. A town that is not listed works too.">
        <Autocomplete suggestions={cities} placeholder="Where do you live?" />
      </Field>
    </div>
  )
}
