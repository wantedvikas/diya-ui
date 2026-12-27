import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function Demo() {
  return (
    <Select defaultValue="chai">
      <SelectTrigger className="w-56" aria-label="Drink">
        <SelectValue placeholder="Pick a drink" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Hot</SelectLabel>
          <SelectItem value="chai">Masala chai</SelectItem>
          <SelectItem value="coffee">Filter coffee</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Cold</SelectLabel>
          <SelectItem value="lassi">Lassi</SelectItem>
          <SelectItem value="nimbu">Nimbu pani</SelectItem>
          <SelectItem value="cola" disabled>
            Cola, sold out
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
