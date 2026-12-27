import { ImagePicker } from "@/components/ui/image-picker"

const images = [
  { src: "/images/hills.svg", alt: "Hills at sunrise" },
  { src: "/images/sea.svg", alt: "Calm sea" },
  { src: "/images/dunes.svg", alt: "Sand dunes" },
  { src: "/images/forest.svg", alt: "Forest" },
  { src: "/images/night.svg", alt: "Hills at night" },
]

export default function Demo() {
  return <ImagePicker images={images} defaultValue="/images/hills.svg" aria-label="Cover image" className="w-full max-w-sm grid-cols-3 sm:grid-cols-3" />
}
