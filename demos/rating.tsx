import { Rating } from "@/components/ui/rating"

export default function Demo() {
  return (
    <div className="grid justify-items-center gap-7">
      <Rating defaultValue={4} aria-label="Your rating" />
      <div className="flex items-center gap-3 text-sm">
        <Rating readOnly value={4.6} aria-label="Average rating" />
        <span className="font-medium">4.6</span>
      </div>
    </div>
  )
}
