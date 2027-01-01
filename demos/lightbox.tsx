import { Lightbox } from "@/components/ui/lightbox"

const images = [
  { src: "/images/hills.svg", alt: "Hills at sunrise" },
  { src: "/images/sea.svg", alt: "Calm sea" },
  { src: "/images/dunes.svg", alt: "Sand dunes" },
  { src: "/images/forest.svg", alt: "Forest" },
  { src: "/images/night.svg", alt: "Hills at night" },
]

export default function Demo() {
  return <Lightbox images={images} className="max-w-sm" />
}
