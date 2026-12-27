import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

export default function Demo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Storage</CardTitle>
        <CardDescription>7.2 GB of 10 GB used</CardDescription>
        <CardAction>
          <Button size="sm">Upgrade</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Progress value={72} />
      </CardContent>
    </Card>
  )
}
