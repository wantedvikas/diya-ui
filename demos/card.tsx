import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function Demo() {
  return (
    <div className="grid w-full max-w-2xl gap-7 sm:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Raised card</CardTitle>
          <CardDescription>Stands out from the wall.</CardDescription>
        </CardHeader>
        <CardContent>Use it for things people act on: a plan, a product, a setting.</CardContent>
        <CardFooter>
          <Button variant="primary">Choose</Button>
          <Button variant="ghost">Details</Button>
        </CardFooter>
      </Card>
      <Card variant="carved">
        <CardHeader>
          <CardTitle>Carved card</CardTitle>
          <CardDescription>Cut into the wall.</CardDescription>
        </CardHeader>
        <CardContent>Use it for a quiet area: a preview, a list, notes nobody has to press.</CardContent>
      </Card>
    </div>
  )
}
