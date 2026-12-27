import { Button } from "@/components/ui/button"
import { PricingCard } from "@/components/ui/pricing-card"

export default function Demo() {
  return (
    <div className="grid w-full max-w-xl gap-6 sm:grid-cols-2">
      <PricingCard name="Stall" price="₹0" period="a month" description="To try it out" features={["1 shop", "50 orders a month", "Email help"]}>
        <Button>Start free</Button>
      </PricingCard>
      <PricingCard featured name="Shop" price="₹499" period="a month" description="For a busy counter" features={["3 shops", "Orders without a limit", "Help on the phone"]}>
        <Button>Choose Shop</Button>
      </PricingCard>
    </div>
  )
}
