import { ReadMore } from "@/components/ui/read-more"

export default function Demo() {
  return (
    <div className="grid w-full max-w-md gap-3 rounded-2xl bg-card p-6 raised-4">
      <p className="font-semibold">About the lamp</p>
      <ReadMore>
        Each lamp is turned by hand from one piece of brass, so no two are quite the same. The bowl holds oil for about six hours. Wipe it with a dry cloth after use, and now and then with a little lemon and salt to bring the shine back. The stand comes off for travel. We pack every lamp in a cotton bag, and the bag is yours to keep.
      </ReadMore>
    </div>
  )
}
