import { ScrollArea } from "@/components/ui/scroll-area"

const cities = ["Ahmedabad", "Bengaluru", "Bhopal", "Chennai", "Delhi", "Goa", "Hyderabad", "Indore", "Jaipur", "Kochi", "Kolkata", "Lucknow", "Mumbai", "Nagpur", "Nashik", "Pune", "Surat", "Vadodara"]

export default function Demo() {
  return (
    <ScrollArea aria-label="Cities" className="h-72 w-full max-w-64 rounded-2xl bg-card raised-4">
      <ul className="py-3 pr-8 pl-5 text-sm">
        {cities.map((city) => <li key={city} className="border-b py-2.5 last:border-0">{city}</li>)}
      </ul>
    </ScrollArea>
  )
}
