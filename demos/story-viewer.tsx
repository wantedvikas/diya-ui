import { StoryViewer } from "@/components/ui/story-viewer"

export default function Demo() {
  return (
    <StoryViewer
      aria-label="Our trip"
      stories={[
        { src: "/images/hills.svg", alt: "Hills at sunrise", title: "Day 1, up at five" },
        { src: "/images/forest.svg", alt: "A forest", title: "Day 2, in the shade" },
        { src: "/images/sea.svg", alt: "A calm sea", title: "Day 3, at the sea" },
        { src: "/images/night.svg", alt: "Hills at night", title: "Home by night" },
      ]}
    />
  )
}
