import { Carousel } from "@/components/ui/carousel"

const slides = [
  { src: "/images/hills.svg", title: "Hills at sunrise" },
  { src: "/images/sea.svg", title: "Calm sea" },
  { src: "/images/dunes.svg", title: "Sand dunes" },
  { src: "/images/night.svg", title: "Hills at night" },
]

export default function Demo() {
  return (
    <Carousel aria-label="Places" className="max-w-md">
      {slides.map(({ src, title }) => (
        <figure key={src} className="relative">
          <img src={src} alt={title} className="aspect-16/10 w-full object-cover" />
          <figcaption className="absolute bottom-3 left-3 rounded-md bg-background px-3 py-1.5 text-sm font-medium raised-1">{title}</figcaption>
        </figure>
      ))}
    </Carousel>
  )
}
