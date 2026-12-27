import { AudioPlayer } from "@/components/ui/audio-player"

const peaks = [0.70, 0.53, 0.47, 0.43, 0.48, 0.52, 0.47, 0.47, 0.50, 0.58, 0.90, 0.77, 0.59, 0.66, 0.64, 0.62, 0.61, 0.70, 0.71, 0.68, 0.84, 0.96, 0.80, 0.70, 0.64, 0.59, 0.65, 0.74, 0.65, 0.58, 0.59, 1.00, 0.75, 0.60, 0.52, 0.58, 0.55, 0.51, 0.45, 0.44, 0.47, 0.67, 0.55, 0.29, 0.17, 0.09, 0.05, 0.03, 0.01, 0.01, 0.00, 0.00, 0.00, 0.00]

export default function Demo() {
  return <AudioPlayer title="Lamps at dusk" artist="Diya UI demo" src="/images/diya.mp3" cover="/images/dunes.svg" peaks={peaks} />
}
