import { LayoutGrid, List, Map } from "lucide-react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export default function Demo() {
  return (
    <div className="grid justify-items-center gap-7">
      <ToggleGroup type="single" defaultValue="grid" aria-label="View">
        <ToggleGroupItem value="grid">
          <LayoutGrid /> Grid
        </ToggleGroupItem>
        <ToggleGroupItem value="list">
          <List /> List
        </ToggleGroupItem>
        <ToggleGroupItem value="map">
          <Map /> Map
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="single" defaultValue="week" aria-label="Range">
        <ToggleGroupItem value="day">Day</ToggleGroupItem>
        <ToggleGroupItem value="week">Week</ToggleGroupItem>
        <ToggleGroupItem value="month">Month</ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}
