import { CompareSlider } from "@/components/ui/compare-slider"

export default function Demo() {
  return (
    <CompareSlider
      className="max-w-lg"
      beforeLabel="Before"
      afterLabel="After"
      before={<img src="/images/hills.svg" alt="The hills without colour" className="grayscale" />}
      after={<img src="/images/hills.svg" alt="The hills in colour" />}
    />
  )
}
