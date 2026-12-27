import { CreditCard } from "@/components/ui/credit-card"

export default function Demo() {
  return (
    <div className="flex w-full flex-wrap justify-center gap-8">
      <CreditCard brand="Diya Bank" name="Asha Rao" expires="08/30" last4="4242" />
      <CreditCard variant="primary" brand="Diya Bank" name="Kabir Sen" expires="11/29" last4="1881" />
    </div>
  )
}
