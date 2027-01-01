import { BottomSheet, BottomSheetContent, BottomSheetTrigger } from "@/components/ui/bottom-sheet"
import { Button } from "@/components/ui/button"

const shops = ["Dadar", "Bandra", "Andheri", "Thane", "Vashi", "Powai", "Borivali", "Chembur", "Kurla", "Colaba"]

export default function Demo() {
  return (
    <BottomSheet>
      <BottomSheetTrigger asChild><Button>Shops near you</Button></BottomSheetTrigger>
      <BottomSheetContent title="Shops near you">
        <ul className="grid text-sm">
          {shops.map((shop, i) => (
            <li key={shop} className="flex justify-between border-b py-3.5 font-medium">{shop} <span className="font-normal text-muted-foreground tabular-nums">{(1.2 + i * 2.1).toFixed(1)} km</span></li>
          ))}
        </ul>
      </BottomSheetContent>
    </BottomSheet>
  )
}
