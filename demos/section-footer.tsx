import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { SectionFooter } from "@/components/ui/section-footer"

export default function Demo() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Shop name</CardTitle>
      </CardHeader>
      <CardContent>
        <Input defaultValue="Kesar Store" aria-label="Shop name" />
      </CardContent>
      <SectionFooter>
        <span className="text-muted-foreground">Shown on every bill.</span>
        <Button variant="ghost">Cancel</Button>
        <Button variant="primary">Save</Button>
      </SectionFooter>
    </Card>
  )
}
