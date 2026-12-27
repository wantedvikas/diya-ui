import { Marquee } from "@/components/ui/marquee"

const shops = ["Kesar", "Neem & Co", "Tiffin Club", "Monsoon", "Banyan", "Copper Pot"]

export default function Demo() {
  return (
    <div className="grid w-full max-w-xl gap-4">
      <Marquee>
        {shops.map((shop) => <span key={shop} className="text-lg font-semibold">{shop}</span>)}
      </Marquee>
      <Marquee reverse duration={32}>
        {shops.map((shop) => <span key={shop} className="rounded-lg bg-card px-4 py-1.5 text-sm font-medium raised-2">{shop}</span>)}
      </Marquee>
    </div>
  )
}
