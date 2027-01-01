import { Citation } from "@/components/ui/citation"

export default function Demo() {
  return (
    <p className="w-full max-w-md text-[15px] leading-7">
      A diya is a small lamp, mostly made of clay, with a cotton wick in oil or ghee.
      <Citation index={1} title="Diya (lamp)" url="https://en.wikipedia.org/wiki/Diya_(lamp)" quote="Sample quote: a small cup-shaped lamp made of baked clay." /> People light rows of them on Diwali.
      <Citation index={2} title="Diwali" url="https://en.wikipedia.org/wiki/Diwali" />
    </p>
  )
}
