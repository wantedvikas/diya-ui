"use client" // format is a function, and only client components can take one

import { BulletChart } from "@/components/ui/bullet-chart"

// Sample numbers.
export default function Demo() {
  return (
    <div className="grid w-full max-w-md gap-7">
      <BulletChart label="Sales" value={342} target={300} max={400} bands={[160, 260]} format={(n) => `₹${n}k`} />
      <BulletChart label="Orders" value={610} target={800} max={1000} bands={[400, 650]} />
      <BulletChart label="Came back" value={38} target={35} max={60} bands={[20, 30]} format={(n) => `${n}%`} />
    </div>
  )
}
